import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import { students, interventions as mockInterventions } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const interventionTypes = ["Remedial Class", "Extra Tutoring", "Parent Follow-up", "Topic Review", "Counselling", "Peer Support"];

export default function InterventionLog() {
  const [allInterventions, setAllInterventions] = useState(mockInterventions);
  const [studentId, setStudentId] = useState(students[0].id);
  const [type, setType] = useState(interventionTypes[0]);
  const [date, setDate] = useState("2025-11-10");
  const [note, setNote] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newIntv = {
      id: `i${Date.now()}`,
      studentId,
      date,
      type,
      note,
      teacher: "Mrs. Adeyemi",
    };
    setAllInterventions(prev => [newIntv, ...prev]);
    setNote("");
    toast.success("Intervention logged successfully!");
  };

  return (
    <AppLayout>
      <div className="space-y-6 max-w-4xl">
        <h1 className="text-2xl font-bold text-foreground">Intervention Log</h1>

        <div className="bg-card border rounded-lg p-6">
          <h3 className="font-semibold text-foreground mb-4">Log New Intervention</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label>Student</Label>
                <select value={studentId} onChange={e => setStudentId(e.target.value)}
                  className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm">
                  {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>
              <div>
                <Label>Intervention Type</Label>
                <select value={type} onChange={e => setType(e.target.value)}
                  className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm">
                  {interventionTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <Label>Date</Label>
                <Input type="date" value={date} onChange={e => setDate(e.target.value)} />
              </div>
            </div>
            <div>
              <Label>Notes</Label>
              <Textarea value={note} onChange={e => setNote(e.target.value)} placeholder="Describe the intervention action taken..." rows={3} />
            </div>
            <Button type="submit">Save Intervention</Button>
          </form>
        </div>

        <div className="bg-card border rounded-lg p-6">
          <h3 className="font-semibold text-foreground mb-4">Intervention History</h3>
          <div className="space-y-3">
            {allInterventions.map(intv => {
              const student = students.find(s => s.id === intv.studentId);
              return (
                <div key={intv.id} className="border rounded-lg p-4">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="font-medium text-foreground text-sm">{student?.name}</span>
                    <span className="text-xs font-semibold bg-primary/10 text-primary px-2 py-0.5 rounded">{intv.type}</span>
                    <span className="text-xs text-muted-foreground">{intv.date}</span>
                  </div>
                  <p className="text-sm text-foreground/80">{intv.note}</p>
                  <p className="text-xs text-muted-foreground mt-1">— {intv.teacher}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
