import { useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import AppLayout from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { useClass, useSession } from "@/hooks/useClasses";
import { duplicateIndices, parsePastedNames, tidyName, validateClassName } from "@/lib/roster";
import { schoolInfo } from "@/data/mockData";
import { toast } from "sonner";
import { Camera, Upload, Keyboard, Trash2, Plus, Loader2, ArrowLeft, AlertTriangle, RefreshCw, Check } from "lucide-react";

type Step = "name" | "method" | "scan" | "reading" | "manual" | "review" | "confirm";
type Row = { id: number; name: string; unclear?: boolean };

const STEPS = ["Class name", "Add students", "Review", "Confirm"];
const stepIndex = (s: Step) => (s === "name" ? 0 : s === "review" ? 2 : s === "confirm" ? 3 : 1);
const MAX_BYTES = 10 * 1024 * 1024;
let rid = 0;
const mkRow = (name = "", unclear = false): Row => ({ id: ++rid, name, unclear });

async function toJpegBase64(file: File): Promise<string> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.85).split(",")[1];
}

export default function CreateClass() {
  const { id: existingId } = useParams();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const { session, ready } = useSession();
  const { data: existing } = useClass(existingId, !!session);

  const [step, setStep] = useState<Step>(existingId ? "method" : "name");
  const [className, setClassName] = useState("");
  const [nameError, setNameError] = useState<string | null>(null);
  const [term, setTerm] = useState(schoolInfo.term);
  const [rows, setRows] = useState<Row[]>([]);
  const [paste, setPaste] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [scanError, setScanError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const camRef = useRef<HTMLInputElement>(null);
  const upRef = useRef<HTMLInputElement>(null);

  const title = existingId ? `Add students to ${existing?.name ?? "class"}` : "Create a Class";
  const cleanNames = rows.map((r) => r.name.trim()).filter(Boolean);
  const dups = duplicateIndices(rows.map((r) => r.name));

  function pickFile(f: File | undefined) {
    setScanError(null);
    if (!f) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(f.type)) return setScanError("Please choose a JPG or PNG photo.");
    if (f.size > MAX_BYTES * 2) return setScanError("That photo is too large. Please use one under 20 MB.");
    setFile(f);
    if (preview) URL.revokeObjectURL(preview);
    setPreview(URL.createObjectURL(f));
  }

  async function extract() {
    if (!file) return;
    setStep("reading"); setScanError(null);
    try {
      const imageBase64 = await toJpegBase64(file);
      const { data, error } = await supabase.functions.invoke("extract-register-names", { body: { imageBase64, mimeType: "image/jpeg" } });
      if (error) {
        let msg = "We couldn't read this register. Try a clearer photo or enter names manually.";
        try { msg = (await (error as { context?: Response }).context?.json())?.error ?? msg; } catch { /* keep default */ }
        throw new Error(msg);
      }
      const names = (data?.names ?? []) as { name: string; unclear: boolean }[];
      if (!names.length) throw new Error("We couldn't find any student names in this photo. Try a clearer photo or enter names manually.");
      setRows((prev) => [...prev.filter((r) => r.name.trim()), ...names.map((n) => mkRow(tidyName(n.name) || n.name, n.unclear))]);
      setStep("review");
    } catch (e) {
      setScanError((e as Error).message);
      setStep("scan");
    }
  }

  function addPasted() {
    const names = parsePastedNames(paste);
    if (names.length) setRows((p) => [...p.filter((r) => r.name.trim()), ...names.map((n) => mkRow(n))]);
    setPaste("");
  }

  async function save() {
    if (saving || !cleanNames.length) return;
    setSaving(true);
    try {
      let classId = existingId;
      if (existingId) {
        const start = existing?.class_students.length ?? 0;
        const { error } = await supabase.from("class_students").insert(cleanNames.map((full_name, i) => ({ class_id: existingId, full_name, position: start + i + 1 })));
        if (error) throw error;
      } else {
        const { data, error } = await supabase.rpc("create_class_with_students", { _name: className.trim(), _session: schoolInfo.session, _term: term, _students: cleanNames });
        if (error) throw error;
        classId = data as string;
      }
      await qc.invalidateQueries({ queryKey: ["classes"] });
      await qc.invalidateQueries({ queryKey: ["class", classId] });
      toast.success(existingId ? "Students added." : "Your class is ready!");
      navigate(`/teacher/classes/${classId}`);
    } catch {
      toast.error("We couldn't save your class. Check your connection and try again.");
      setSaving(false);
    }
  }

  const reviewReady = cleanNames.length > 0 && dups.size === 0;

  return (
    <AppLayout>
      <div className="max-w-2xl space-y-6">
        <Link to="/teacher/dashboard" className="text-sm text-muted-foreground hover:text-foreground inline-flex items-center gap-1"><ArrowLeft className="w-4 h-4" /> Back to Overview</Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">{title}</h1>
          {className && !existingId && step !== "name" && <p className="text-sm text-muted-foreground">{className} · {schoolInfo.session} · {term}</p>}
        </div>

        <ol className="flex gap-2" aria-label="Progress">
          {STEPS.map((s, i) => (
            <li key={s} className="flex-1">
              <div className={`h-1.5 rounded-full ${i <= stepIndex(step) ? "bg-primary" : "bg-muted"}`} />
              <p className={`text-[11px] mt-1 ${i === stepIndex(step) ? "text-foreground font-medium" : "text-muted-foreground"}`}>{s}</p>
            </li>
          ))}
        </ol>

        {ready && !session ? (
          <Card><CardContent className="p-6 space-y-3">
            <p className="font-medium">Sign in to create a class</p>
            <p className="text-sm text-muted-foreground">Classes are saved to your teacher account, so you need to be signed in.</p>
            <Button asChild><Link to="/">Sign in or create account</Link></Button>
          </CardContent></Card>
        ) : (
          <Card><CardContent className="p-5 sm:p-6 space-y-5">
            {step === "name" && (
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); const err = validateClassName(className); setNameError(err); if (!err) setStep("method"); }}>
                <div className="space-y-1.5">
                  <Label htmlFor="cname">Class name</Label>
                  <Input id="cname" autoFocus value={className} maxLength={60} placeholder="e.g. SS2 Science, JSS1 A" onChange={(e) => { setClassName(e.target.value); setNameError(null); }} aria-invalid={!!nameError} />
                  {nameError && <p className="text-sm text-destructive">{nameError}</p>}
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5"><Label>Academic Session</Label><Input value={schoolInfo.session} disabled /></div>
                  <div className="space-y-1.5"><Label>Term</Label>
                    <Select value={term} onValueChange={setTerm}><SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>{["1st Term", "2nd Term", "3rd Term"].map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="ghost" onClick={() => navigate("/teacher/dashboard")}>Cancel</Button>
                  <Button type="submit">Continue</Button>
                </div>
              </form>
            )}

            {step === "method" && (
              <div className="space-y-4">
                <h2 className="font-semibold text-lg">How would you like to add your students?</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  <button onClick={() => setStep("scan")} className="text-left rounded-lg border p-4 hover:border-primary/60 hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <Camera className="w-6 h-6 text-primary" />
                    <p className="font-medium mt-2">Scan School Register</p>
                    <p className="text-sm text-muted-foreground mt-1">Take a photo of your paper register or upload an existing image. ClassPulse will extract the student names for you to review.</p>
                  </button>
                  <button onClick={() => { if (!rows.length) setRows([mkRow()]); setStep("manual"); }} className="text-left rounded-lg border p-4 hover:border-primary/60 hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <Keyboard className="w-6 h-6 text-primary" />
                    <p className="font-medium mt-2">Enter Students Manually</p>
                    <p className="text-sm text-muted-foreground mt-1">Type or paste your students' names if you do not have a register photo available.</p>
                  </button>
                </div>
                {!existingId && <Button variant="ghost" onClick={() => setStep("name")}>Back</Button>}
              </div>
            )}

            {step === "scan" && (
              <div className="space-y-4">
                <h2 className="font-semibold text-lg">Scan your register</h2>
                <ul className="text-sm text-muted-foreground list-disc pl-5 space-y-0.5">
                  <li>Place the register on a flat surface.</li>
                  <li>Make sure the names are visible and the page is well lit.</li>
                  <li>Capture the full page, avoiding blurry or cut-off text.</li>
                </ul>
                <input ref={camRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => { pickFile(e.target.files?.[0]); e.target.value = ""; }} />
                <input ref={upRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => { pickFile(e.target.files?.[0]); e.target.value = ""; }} />
                {preview ? (
                  <img src={preview} alt="Register preview" className="w-full max-h-96 object-contain rounded-lg border bg-muted" />
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Button size="lg" className="h-16 gap-2" onClick={() => camRef.current?.click()}><Camera className="w-5 h-5" /> Take Photo</Button>
                    <Button size="lg" variant="outline" className="h-16 gap-2" onClick={() => upRef.current?.click()}><Upload className="w-5 h-5" /> Upload Photo</Button>
                  </div>
                )}
                {scanError && (
                  <div className="rounded-lg border border-destructive/40 bg-destructive/5 p-3 text-sm flex gap-2"><AlertTriangle className="w-4 h-4 text-destructive shrink-0 mt-0.5" /><span>{scanError}</span></div>
                )}
                <div className="flex flex-wrap gap-2 justify-between">
                  <Button variant="ghost" onClick={() => setStep("method")}>Back</Button>
                  <div className="flex flex-wrap gap-2">
                    {preview && <Button variant="outline" className="gap-1.5" onClick={() => upRef.current?.click()}><RefreshCw className="w-4 h-4" /> Choose Another</Button>}
                    {scanError && <Button variant="outline" onClick={() => { if (!rows.length) setRows([mkRow()]); setStep("manual"); }}>Enter Manually</Button>}
                    <Button disabled={!file} onClick={extract}>Extract Student Names</Button>
                  </div>
                </div>
              </div>
            )}

            {step === "reading" && (
              <div className="py-10 text-center space-y-2" role="status">
                <Loader2 className="w-8 h-8 mx-auto animate-spin text-primary" />
                <p className="font-semibold">Reading your register…</p>
                <p className="text-sm text-muted-foreground max-w-sm mx-auto">ClassPulse is identifying the student names. You'll be able to review everything before saving.</p>
              </div>
            )}

            {(step === "manual" || step === "review") && (
              <div className="space-y-4">
                <div>
                  <h2 className="font-semibold text-lg">{step === "review" ? "Review your student list" : "Enter your students"}</h2>
                  <p className="text-sm text-muted-foreground">{step === "review" ? "Check the names carefully. Correct any mistakes before adding students to your class." : "Type one name per row, or paste a list below."}</p>
                </div>
                {rows.some((r) => r.unclear) && (
                  <p className="text-sm rounded-md bg-accent p-2.5">Names marked <span className="font-medium">Check</span> were hard to read. Please confirm the spelling.</p>
                )}
                <ol className="space-y-2">
                  {rows.map((r, i) => (
                    <li key={r.id} className="flex items-center gap-2">
                      <span className="w-6 text-sm text-muted-foreground tabular-nums">{i + 1}.</span>
                      <Input value={r.name} maxLength={100} aria-label={`Student ${i + 1} name`} placeholder="Student name"
                        onChange={(e) => setRows((p) => p.map((x) => x.id === r.id ? { ...x, name: e.target.value } : x))}
                        onBlur={(e) => setRows((p) => p.map((x) => x.id === r.id ? { ...x, name: tidyName(e.target.value) } : x))}
                        className={dups.has(i) ? "border-destructive" : r.unclear ? "border-primary" : ""} />
                      {dups.has(i) && <span className="text-xs text-destructive whitespace-nowrap">Repeated</span>}
                      {!dups.has(i) && r.unclear && <span className="text-xs text-primary whitespace-nowrap">Check</span>}
                      <Button variant="ghost" size="icon" aria-label={`Remove student ${i + 1}`} onClick={() => setRows((p) => p.filter((x) => x.id !== r.id))}><Trash2 className="w-4 h-4" /></Button>
                    </li>
                  ))}
                </ol>
                <Button variant="outline" size="sm" className="gap-1.5" onClick={() => setRows((p) => [...p, mkRow()])}><Plus className="w-4 h-4" /> Add Another Student</Button>
                <div className="space-y-1.5">
                  <Label htmlFor="paste">Paste several names (one per line)</Label>
                  <Textarea id="paste" rows={3} value={paste} onChange={(e) => setPaste(e.target.value)} placeholder={"Amina Okafor\nDaniel Eze"} />
                  <Button variant="secondary" size="sm" disabled={!paste.trim()} onClick={addPasted}>Add These Names</Button>
                </div>
                {dups.size > 0 && <p className="text-sm text-destructive">Some names appear twice. Remove or correct them to continue.</p>}
                <div className="flex flex-wrap gap-2 justify-between pt-2 border-t">
                  <Button variant="ghost" onClick={() => setStep("method")}>Back</Button>
                  <div className="flex flex-wrap gap-2">
                    {step === "review" && <Button variant="outline" className="gap-1.5" onClick={() => { setFile(null); setPreview(null); setStep("scan"); }}><Upload className="w-4 h-4" /> Upload Another Photo</Button>}
                    <Button disabled={!reviewReady} onClick={() => { setRows((p) => p.filter((r) => r.name.trim())); setStep("confirm"); }}>Continue to Class</Button>
                  </div>
                </div>
              </div>
            )}

            {step === "confirm" && (
              <div className="space-y-4">
                <h2 className="font-semibold text-lg">Ready to save?</h2>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-lg bg-muted p-3"><p className="text-muted-foreground">Class</p><p className="font-semibold">{existing?.name ?? className}</p></div>
                  <div className="rounded-lg bg-muted p-3"><p className="text-muted-foreground">{existingId ? "New students" : "Students"}</p><p className="font-semibold">{cleanNames.length}</p></div>
                </div>
                <ol className="text-sm divide-y border rounded-lg max-h-72 overflow-auto">
                  {cleanNames.map((n, i) => <li key={i} className="px-3 py-2 flex gap-3"><span className="w-6 text-muted-foreground">{i + 1}.</span>{n}</li>)}
                </ol>
                <div className="flex flex-wrap gap-2 justify-between">
                  <Button variant="ghost" disabled={saving} onClick={() => setStep("review")}>Back</Button>
                  <Button disabled={saving} onClick={save} className="gap-1.5">
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                    {existingId ? "Confirm & Add Students" : "Confirm & Create Class"}
                  </Button>
                </div>
              </div>
            )}
          </CardContent></Card>
        )}
      </div>
    </AppLayout>
  );
}
