import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createOpenAI } from "npm:@ai-sdk/openai@2";
import { streamText } from "npm:ai@5";
import { z } from "npm:zod@3";
import { createLovableAiGatewayRunIdFetch, getLovableAiGatewayRunId } from "../_shared/run-id.ts";

const GATEWAY = "https://ai.gateway.lovable.dev/v1";
const MODEL = "openai/gpt-6-astra";

const Body = z.object({
  audience: z.enum(["teacher", "parent"]),
  firstName: z.string().min(1).max(60),
  className: z.string().max(60),
  term: z.string().max(40),
  pulseScore: z.number().min(0).max(100),
  riskLevel: z.string().max(40),
  trend: z.string().max(20),
  averageScore: z.number().min(0).max(100),
  attendanceRate: z.number().min(0).max(100).nullable().optional(),
  weakTopics: z.array(z.object({ topic: z.string().max(80), subject: z.string().max(60), avgScore: z.number() })).max(20),
  recentScores: z.array(z.object({ topic: z.string().max(80), subject: z.string().max(60), percentage: z.number(), date: z.string().max(20) })).max(30),
  interventions: z.array(z.object({ type: z.string().max(60), date: z.string().max(20), outcome: z.string().max(300).nullable().optional() })).max(20),
});

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

function parse(text: string) {
  const summary = (text.match(/SUMMARY:\s*([\s\S]*?)(?:\n\s*TIPS:|$)/i)?.[1] ?? "").trim();
  const tipsBlock = text.split(/TIPS:/i)[1] ?? "";
  const tips = tipsBlock.split("\n").map(l => l.replace(/^\s*[-*•\d.)]+\s*/, "").trim()).filter(Boolean).slice(0, 5);
  return { summary, tips };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return json({ error: "Invalid request", details: parsed.error.flatten().fieldErrors }, 400);
  const d = parsed.data;

  const apiKey = Deno.env.get("LOVABLE_API_KEY");
  if (!apiKey) return json({ error: "AI is not configured." }, 500);

  const parent = d.audience === "parent";
  const system = [
    "You write short academic insights for a Nigerian secondary school app called ClassPulse.",
    "Use only the data given. Never invent scores, topics or events.",
    parent
      ? "Audience: a parent. Use warm, simple, supportive everyday English. No jargon, no blame. Tips must be things a parent can do at home this week."
      : "Audience: the class teacher. Be direct and practical. Tips must be concrete classroom or follow-up actions.",
    "Format exactly:\nSUMMARY: <2-3 sentences, max 60 words>\nTIPS:\n- <tip>\n- <tip>\n- <tip>",
    "Give 3 to 4 tips, each under 18 words.",
  ].join("\n");

  const runIdFetch = createLovableAiGatewayRunIdFetch(getLovableAiGatewayRunId(req));
  const provider = createOpenAI({
    baseURL: GATEWAY,
    apiKey,
    headers: { "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
    fetch: runIdFetch.fetch,
  });

  try {
    const result = streamText({
      model: provider.responses(MODEL),
      system,
      messages: [{ role: "user", content: `Student data:\n${JSON.stringify(d, null, 1)}` }],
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
    const text = await result.text;
    const out = parse(text);
    if (!out.summary) return json({ error: "The AI did not return a summary. Please try again later." }, 502);
    return json(out);
  } catch (e) {
    const status = (e as { statusCode?: number })?.statusCode ?? 500;
    if (req.signal.aborted) return json({ error: "Request cancelled" }, 499);
    if (status === 402) return json({ error: "AI credits have run out. Add credits to keep AI summaries on." }, 402);
    if (status === 429) return json({ error: "Too many AI requests right now. Please try again shortly." }, 429);
    console.error("student-insight failed", e);
    return json({ error: "Couldn't write the AI summary right now." }, status >= 400 && status < 600 ? status : 500);
  }
});
