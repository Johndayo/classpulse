import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";
import { createOpenAI } from "npm:@ai-sdk/openai@2";
import { streamText } from "npm:ai@5";
import { z } from "npm:zod@3";
import { createLovableAiGatewayRunIdFetch, getLovableAiGatewayRunId } from "../_shared/run-id.ts";

const GATEWAY = "https://ai.gateway.lovable.dev/v1";
const MODEL = "openai/gpt-6-astra";

const Body = z.object({
  imageBase64: z.string().min(100).max(14_000_000),
  mimeType: z.enum(["image/jpeg", "image/png", "image/webp"]),
});

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  // Only signed-in teachers may use register reading
  const auth = req.headers.get("Authorization") ?? "";
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
    global: { headers: { Authorization: auth } },
  });
  const token = auth.replace(/^Bearer\s+/i, "");
  const { data: claims, error: authErr } = await sb.auth.getClaims(token);
  if (authErr || !claims?.claims?.sub) return json({ error: "Please sign in to read a register photo." }, 401);

  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return json({ error: "That image couldn't be sent. Try a JPG or PNG under 10 MB." }, 400);
  const { imageBase64, mimeType } = parsed.data;

  const apiKey = Deno.env.get("LOVABLE_API_KEY");
  if (!apiKey) return json({ error: "Register reading is not configured." }, 500);

  const runIdFetch = createLovableAiGatewayRunIdFetch(getLovableAiGatewayRunId(req));
  const provider = createOpenAI({
    baseURL: GATEWAY,
    apiKey,
    headers: { "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
    fetch: runIdFetch.fetch,
  });

  const system = [
    "You read photos of paper class registers from Nigerian secondary schools.",
    "Extract every student name in the order it appears. Do not invent names.",
    "Write each name on its own line with normal capitalisation, e.g. 'Amina Okafor'. Drop row numbers, ticks and marks.",
    "If a name is partly unreadable, still include it with '?' for unclear letters, prefixed with 'UNCLEAR: '.",
    "If the image is not a register or contains no names, reply exactly: NO_NAMES",
    "Output only the lines, nothing else.",
  ].join("\n");

  try {
    const result = streamText({
      model: provider.responses(MODEL),
      system,
      messages: [{
        role: "user",
        content: [
          { type: "text", text: "Extract the student names from this register." },
          { type: "image", image: imageBase64, mediaType: mimeType },
        ],
      }],
      abortSignal: req.signal,
      providerOptions: {
        openai: {
          forceReasoning: true,
          reasoningEffort: "low",
          reasoningSummary: "auto",
          store: false,
          include: ["reasoning.encrypted_content"],
        },
      },
    });
    const text = (await result.text).trim();
    if (!text || /^NO_NAMES$/i.test(text)) return json({ names: [] });
    const names = text.split("\n")
      .map((l) => l.replace(/^\s*[-*•]?\s*\d*[.)]?\s*/, "").trim())
      .filter(Boolean)
      .slice(0, 200)
      .map((l) => {
        const unclear = /^UNCLEAR:\s*/i.test(l);
        return { name: l.replace(/^UNCLEAR:\s*/i, "").slice(0, 100), unclear };
      });
    return json({ names });
  } catch (e) {
    const status = (e as { statusCode?: number })?.statusCode ?? 500;
    if (req.signal.aborted) return json({ error: "Request cancelled" }, 499);
    if (status === 402) return json({ error: "AI credits have run out. You can still enter names manually." }, 402);
    if (status === 429) return json({ error: "Too many requests right now. Please try again in a minute." }, 429);
    console.error("extract-register-names failed", e);
    return json({ error: "We couldn't read this register. Try a clearer photo or enter names manually." }, status >= 400 && status < 600 ? status : 500);
  }
});
