import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import { students, interventions as mockInterventions, Intervention } from "@/data/mockData";
import { RiskBadge } from "@/components/RiskBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { CheckCircle2, Clock, PlusCircle } from "lucide-react";

const interventionTypes = ["Remedial Class", "Extra Tutoring", "Revision Assignment", "Parent Follow-up", "Peer Support", "Counselling"];

export default function InterventionLog() {
  const [allInterventions, setAllInterventions] = useState<Intervention[]>(mockInterventions);
  const [studentId, setStudentId] = useState(students[0].id);
  const [type, setType] = useState(interventionTypes[0]);
  const [date, setDate] = useState("2025-11-10");
  const [followUpDate, setFollowUpDate] = useState("");
  const [note, setNote] = useState("");

  const sortedStudents = [...students].sort((a, b) => a.pulseScore - b.pulseScore);
  const selectedStudentData = students.find(s => s.id === studentId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim()) {
      toast.error("Please describe what action was taken.");
      return;
    }
    const newIntv: Intervention = {
      id: `i${Date.now()}`,
      studentId,
      date,
      type,
      note,
      teacher: "Mrs. Ekanem",
      followUpDate: followUpDate || undefined,
    };
    setAllInterventions(prev => [newIntv, ...prev]);
    setNote("");
    setFollowUpDate("");
    toast.success("Intervention saved", { description: `${type} logged for ${selectedStudentData?.name}` });
  };

  return (
    <AppLayout>
      <div className="space-y-6 max-w-4xl">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Interventions</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Record and track support actions for students</p>
        </div>

        {/* New intervention form */}
        <div className="bg-card border rounded-xl p-6">
          <h3 className="font-semibold text-foreground mb-1 flex items-center gap-2">
            <PlusCircle className="w-4 h-4 text-primary" /> Record an Intervention
          </h3>
          <p className="text-xs text-muted-foreground mb-4">Document a support action you've taken for a student</p>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label>Student</Label>
                <select
                  value={studentId}
                  onChange={e => setStudentId(e.target.value)}
                  className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                >
                  {sortedStudents.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.name} (Pulse: {s.pulseScore})
                    </option>
                  ))}
                </select>
                {selectedStudentData && (
                  <div className="mt-2">
                    <RiskBadge risk={selectedStudentData.riskLevel} />
                  </div>
                )}
              </div>
              <div>
                <Label>Type of Support</Label>
                <select value={type} onChange={e => setType(e.target.value)}
                  className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm">
                  {interventionTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <Label>Date</Label>
                <Input type="date" value={date} onChange={e => setDate(e.target.value)} />
              </div>
              <div>
                <Label>Follow-up Date <span className="text-muted-foreground font-normal">(optional)</span></Label>
                <Input type="date" value={followUpDate} onChange={e => setFollowUpDate(e.target.value)} />
              </div>
            </div>
            <div>
              <Label>What was done?</Label>
              <Textarea value={note} onChange={e => setNote(e.target.value)} placeholder="e.g. Enrolled student in after-school remedial classes for Mathematics..." rows={3} />
            </div>
            <Button type="submit">Save Intervention</Button>
          </form>
        </div>

        {/* History */}
        <div className="bg-card border rounded-xl p-6">
          <h3 className="font-semibold text-foreground mb-1">Past Interventions</h3>
          <p className="text-xs text-muted-foreground mb-4">{allInterventions.length} intervention{allInterventions.length !== 1 ? "s" : ""} recorded this term</p>
          {allInterventions.length === 0 ? (
            <div className="text-center py-8 border rounded-lg bg-muted/20">
              <p className="text-sm text-muted-foreground">No interventions have been logged yet.</p>
              <p className="text-xs text-muted-foreground mt-1">Use the form above to record your first support action.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {allInterventions.map(intv => {
                const student = students.find(s => s.id === intv.studentId);
                return (
                  <div key={intv.id} className="border rounded-lg p-4">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="font-medium text-foreground text-sm">{student?.name}</span>
                      <RiskBadge risk={student?.riskLevel || "Monitor"} />
                      <span className="text-xs font-semibold bg-primary/10 text-primary px-2 py-0.5 rounded">{intv.type}</span>
                      <span className="text-xs text-muted-foreground">{intv.date}</span>
                    </div>
                    <p className="text-sm text-foreground/80">{intv.note}</p>
                    {intv.outcome && (
                      <div className="flex items-start gap-2 mt-2 bg-pulse-green/5 rounded px-3 py-2">
                        <CheckCircle2 className="w-4 h-4 text-pulse-green shrink-0 mt-0.5" />
                        <p className="text-sm text-foreground/80"><span className="font-medium">Result:</span> {intv.outcome}</p>
                      </div>
                    )}
                    {intv.followUpDate && !intv.outcome && (
                      <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                        <Clock className="w-3.5 h-3.5" /> Follow-up on {intv.followUpDate}
                      </div>
                    )}
                    <p className="text-xs text-muted-foreground mt-2">Logged by {intv.teacher}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
