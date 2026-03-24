import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { students, schoolInfo } from "@/data/mockData";
import { toast } from "sonner";

const subjects = ["Mathematics", "English Language", "Biology", "Physics", "Chemistry"];
const topicsBySubject: Record<string, string[]> = {
  Mathematics: ["Algebraic Expressions", "Word Problems", "Geometry", "Quadratic Equations", "Trigonometry"],
  "English Language": ["Comprehension", "Summary Writing", "Lexis and Structure", "Essay Writing", "Oral English"],
  Biology: ["Cell Structure", "Nutrition", "Transport System", "Cell Division", "Ecology"],
  Physics: ["Motion", "Forces", "Energy", "Waves"],
  Chemistry: ["Atomic Structure", "Chemical Bonding", "Acids & Bases", "Organic Chemistry"],
};

export default function AddAssessment() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState(subjects[0]);
  const [topic, setTopic] = useState(topicsBySubject[subjects[0]][0]);
  const [date, setDate] = useState("2025-11-10");
  const [maxScore, setMaxScore] = useState("20");
  const [studentScores, setStudentScores] = useState<Record<string, string>>(
    Object.fromEntries(students.map(s => [s.id, ""]))
  );

  const handleSubjectChange = (val: string) => {
    setSubject(val);
    setTopic(topicsBySubject[val]?.[0] || "");
  };

  const handleSave = () => {
    if (!title.trim()) {
      toast.error("Please give this assessment a title.");
      return;
    }
    toast.success("Assessment recorded", { description: `${title} — ${subject}: ${topic}` });
    navigate("/teacher/analytics");
  };

  return (
    <AppLayout>
      <div className="space-y-6 max-w-4xl">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Record Assessment</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Enter a new Continuous Assessment for {schoolInfo.className} · {schoolInfo.term}
          </p>
        </div>

        {/* Assessment details */}
        <div className="bg-card border rounded-xl p-6">
          <h3 className="font-semibold text-foreground mb-4">Assessment Details</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label>Title</Label>
              <Input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Quiz 3, Class Test 2, Mid-Term" />
            </div>
            <div>
              <Label>Date Given</Label>
              <Input type="date" value={date} onChange={e => setDate(e.target.value)} />
            </div>
            <div>
              <Label>Subject</Label>
              <select value={subject} onChange={e => handleSubjectChange(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm">
                {subjects.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <Label>Topic Covered</Label>
              <select value={topic} onChange={e => setTopic(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm">
                {(topicsBySubject[subject] || []).map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <Label>Maximum Score</Label>
              <Input type="number" value={maxScore} onChange={e => setMaxScore(e.target.value)} />
            </div>
            <div>
              <Label>Term</Label>
              <Input value={schoolInfo.term} disabled className="bg-muted/50" />
            </div>
          </div>
        </div>

        {/* Score entry */}
        <div className="bg-card border rounded-xl p-6">
          <h3 className="font-semibold text-foreground mb-1">Student Scores</h3>
          <p className="text-xs text-muted-foreground mb-4">Enter each student's score out of {maxScore}</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/40">
                  <th className="text-left p-3 font-medium text-muted-foreground">Student</th>
                  <th className="text-left p-3 font-medium text-muted-foreground">Adm. No.</th>
                  <th className="text-center p-3 font-medium text-muted-foreground">Score (/{maxScore})</th>
                </tr>
              </thead>
              <tbody>
                {students.map(s => (
                  <tr key={s.id} className="border-t">
                    <td className="p-3 font-medium text-foreground">{s.name}</td>
                    <td className="p-3 text-muted-foreground">{s.admissionNo}</td>
                    <td className="p-3 text-center">
                      <Input
                        type="number"
                        className="w-20 mx-auto text-center"
                        value={studentScores[s.id]}
                        onChange={e => setStudentScores(prev => ({ ...prev, [s.id]: e.target.value }))}
                        placeholder="—"
                        max={maxScore}
                        min="0"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex gap-3">
          <Button onClick={handleSave}>Save Assessment</Button>
          <Button variant="outline" onClick={() => navigate(-1)}>Cancel</Button>
        </div>
      </div>
    </AppLayout>
  );
}
