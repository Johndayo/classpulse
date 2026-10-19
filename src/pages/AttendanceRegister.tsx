import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Camera, Upload, Sparkles, Loader2, CheckCircle2, X } from "lucide-react";
import AppLayout from "@/components/AppLayout";
import { RiskBadge } from "@/components/RiskBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { students, schoolInfo } from "@/data/mockData";
import {
  AttendanceStatus, saveAttendanceDay, simulateRegisterExtraction, summarizeAttendance, useAttendanceDays,
} from "@/data/attendance";

type Stage = "idle" | "processing" | "review" | "saved";

const STEPS = ["Reading the register photo…", "Matching names to your class list…", "Detecting ticks and absences…"];
const STATUS_STYLE: Record<AttendanceStatus, string> = {
  present: "bg-pulse-green/10 text-pulse-green border-pulse-green/30",
  late: "bg-pulse-yellow/10 text-pulse-yellow border-pulse-yellow/30",
  absent: "bg-pulse-red/10 text-pulse-red border-pulse-red/30",
};
const NEXT: Record<AttendanceStatus, AttendanceStatus> = { present: "late", late: "absent", absent: "present" };

export default function AttendanceRegister() {
  const days = useAttendanceDays();
  const fileRef = useRef<HTMLInputElement>(null);
  const cameraRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [stage, setStage] = useState<Stage>("idle");
  const [step, setStep] = useState(0);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [draft, setDraft] = useState<Record<string, AttendanceStatus>>({});

  const onFile = (file?: File) => {
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    setStage("processing");
    setStep(0);
    STEPS.forEach((_, i) => setTimeout(() => setStep(i), i * 900));
    setTimeout(() => { setDraft(simulateRegisterExtraction()); setStage("review"); }, STEPS.length * 900 + 300);
  };

  const reset = () => { setPreview(null); setStage("idle"); setDraft({}); };
  const save = () => { saveAttendanceDay({ date, statuses: draft, source: "register-photo" }); setStage("saved"); };
  const counts = Object.values(draft).reduce((a, s) => ({ ...a, [s]: (a[s] ?? 0) + 1 }), {} as Record<string, number>);

  return (
    <AppLayout>
      <div className="space-y-6 max-w-4xl">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Attendance Register</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Snap or upload your paper register for {schoolInfo.className} · {schoolInfo.term}. AI reads it, you confirm it.
          </p>
        </div>

        {stage === "idle" && (
          <div className="bg-card border-2 border-dashed rounded-xl p-8 text-center">
            <Camera className="w-10 h-10 text-primary mx-auto mb-3" />
            <p className="font-semibold text-foreground">Add today's register</p>
            <p className="text-sm text-muted-foreground mt-1 mb-5">A clear, well-lit photo of the full page works best.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button onClick={() => cameraRef.current?.click()} className="gap-2"><Camera className="w-4 h-4" /> Take photo</Button>
              <Button variant="outline" onClick={() => fileRef.current?.click()} className="gap-2"><Upload className="w-4 h-4" /> Upload image</Button>
            </div>
            <input ref={cameraRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={e => onFile(e.target.files?.[0])} aria-label="Take register photo" />
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={e => onFile(e.target.files?.[0])} aria-label="Upload register image" />
          </div>
        )}

        {stage !== "idle" && preview && (
          <div className="grid md:grid-cols-[220px_1fr] gap-6">
            <div className="relative">
              <img src={preview} alt="Uploaded register" className="w-full rounded-xl border object-cover max-h-72" />
              {stage === "processing" && <div className="absolute inset-0 rounded-xl bg-primary/10 animate-pulse" />}
            </div>

            {stage === "processing" && (
              <div className="bg-card border rounded-xl p-6 flex flex-col justify-center">
                <p className="font-semibold text-foreground flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary" /> Extracting attendance details via AI...
                </p>
                <ul className="mt-4 space-y-2">
                  {STEPS.map((s, i) => (
                    <li key={s} className={`text-sm flex items-center gap-2 ${i <= step ? "text-foreground" : "text-muted-foreground/50"}`}>
                      {i < step ? <CheckCircle2 className="w-4 h-4 text-pulse-green" /> : i === step ? <Loader2 className="w-4 h-4 animate-spin text-primary" /> : <span className="w-4 h-4" />}
                      {s}
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-muted-foreground mt-4">Demo: results are simulated for now.</p>
              </div>
            )}

            {stage === "saved" && (
              <div className="bg-card border rounded-xl p-6">
                <p className="font-semibold text-foreground flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-pulse-green" /> Register saved</p>
                <p className="text-sm text-muted-foreground mt-1">Attendance for {date} now shows on each student's profile.</p>
                <Button variant="outline" className="mt-4" onClick={reset}>Add another register</Button>
              </div>
            )}

            {stage === "review" && (
              <div className="bg-card border rounded-xl p-5">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="font-semibold text-foreground">Check what AI found</p>
                    <p className="text-xs text-muted-foreground">{counts.present ?? 0} present · {counts.late ?? 0} late · {counts.absent ?? 0} absent — tap a status to correct it.</p>
                  </div>
                  <div>
                    <Label htmlFor="reg-date" className="text-xs">Register date</Label>
                    <Input id="reg-date" type="date" value={date} onChange={e => setDate(e.target.value)} className="h-9 w-40" />
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button onClick={save}>Save register</Button>
                  <Button variant="ghost" onClick={reset} className="gap-1"><X className="w-4 h-4" /> Discard</Button>
                </div>
              </div>
            )}
          </div>
        )}

        {stage === "review" && (
          <div className="bg-card border rounded-xl divide-y">
            {students.map(s => (
              <div key={s.id} className="flex items-center justify-between gap-3 p-3">
                <Link to={`/teacher/student/${s.id}`} className="text-sm font-medium text-foreground hover:text-primary truncate">{s.name}</Link>
                <button
                  onClick={() => setDraft(d => ({ ...d, [s.id]: NEXT[d[s.id]] }))}
                  className={`text-xs font-medium capitalize border rounded-full px-3 py-1 ${STATUS_STYLE[draft[s.id]]}`}
                >
                  {draft[s.id]}
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Attendance alongside Pulse Score */}
        <div className="bg-card border rounded-xl">
          <div className="p-5 border-b">
            <h3 className="font-semibold text-foreground">Attendance vs. Pulse Score</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Lowest attendance first. Missed lessons often show up in scores soon after.</p>
          </div>
          <div className="divide-y">
            {students
              .map(s => ({ s, a: summarizeAttendance(days, s.id) }))
              .sort((x, y) => x.a.rate - y.a.rate)
              .map(({ s, a }) => (
                <Link key={s.id} to={`/teacher/student/${s.id}`} className="flex items-center gap-3 p-3 hover:bg-muted/40">
                  <span className="flex-1 text-sm font-medium text-foreground truncate">{s.name}</span>
                  <span className={`text-sm font-semibold w-14 text-right ${a.rate < 80 ? "text-pulse-red" : a.rate < 90 ? "text-pulse-yellow" : "text-pulse-green"}`}>{a.rate}%</span>
                  <span className="text-sm text-muted-foreground w-16 text-right">Pulse {s.pulseScore}</span>
                  <span className="hidden sm:block w-48 text-right"><RiskBadge risk={s.riskLevel} /></span>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
