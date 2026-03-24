import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import { PulseScore } from "@/components/PulseScore";
import { RiskBadge } from "@/components/RiskBadge";
import { TrendIndicator } from "@/components/TrendIndicator";
import {
  students,
  getStudentTrendData,
  getWeakTopics,
  getAISummary,
  getSupportTips,
  schoolInfo,
} from "@/data/mockData";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer,
  BarChart, Bar, Cell,
} from "recharts";
import { Heart, BookOpen, Lightbulb } from "lucide-react";

export default function ParentDashboard() {
  // Demo: show Joshua Ekanem (declining, at-risk student)
  const [selectedStudent] = useState(students.find(s => s.id === "s1")!);
  const trendData = getStudentTrendData(selectedStudent.id);
  const weakTopics = getWeakTopics(selectedStudent.id);

  return (
    <AppLayout>
      <div className="space-y-6 max-w-4xl mx-auto">
        {/* Warm greeting */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Good day! 👋
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Here's how {selectedStudent.name.split(" ")[0]} is doing this term at {schoolInfo.name}.
          </p>
        </div>

        {/* Child snapshot card — the most important thing */}
        <div className="bg-card border rounded-xl p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <PulseScore score={selectedStudent.pulseScore} size="xl" showLabel />
            <div className="flex-1 text-center sm:text-left">
              <h2 className="text-xl font-bold text-foreground">{selectedStudent.name}</h2>
              <p className="text-sm text-muted-foreground mt-0.5">
                {schoolInfo.className} · {schoolInfo.term} · {schoolInfo.session}
              </p>
              <div className="flex items-center justify-center sm:justify-start gap-3 mt-3">
                <RiskBadge risk={selectedStudent.riskLevel} />
                <TrendIndicator trend={selectedStudent.trend} />
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Term Average: <span className="font-semibold text-foreground">{selectedStudent.averageScore}%</span>
              </p>
            </div>
          </div>
        </div>

        {/* What This Means — plain-language AI summary */}
        <div className="bg-primary/5 border border-primary/15 rounded-xl p-5">
          <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-primary" />
            What This Means
          </h3>
          <p className="text-sm text-foreground/80 leading-relaxed">{getAISummary(selectedStudent)}</p>
        </div>

        {/* Performance trend */}
        <div className="bg-card border rounded-xl p-5">
          <h3 className="font-semibold text-foreground mb-1 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-primary" />
            How Scores Are Moving
          </h3>
          <p className="text-xs text-muted-foreground mb-4">Each point shows a Continuous Assessment result (as a percentage)</p>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                <Tooltip
                  labelFormatter={(_, payload) => payload?.[0]?.payload?.fullName || ""}
                  formatter={(v: number) => [`${v}%`, "Score"]}
                />
                <Line type="monotone" dataKey="score" stroke="hsl(213, 80%, 50%)" strokeWidth={2.5} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Topic strengths and weaknesses */}
        <div className="bg-card border rounded-xl p-5">
          <h3 className="font-semibold text-foreground mb-1">Topic Strengths &amp; Weaknesses</h3>
          <p className="text-xs text-muted-foreground mb-4">Topics are ranked from weakest to strongest</p>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weakTopics} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
                <YAxis dataKey="topic" type="category" width={130} tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v: number) => `${v}%`} />
                <Bar dataKey="avgScore" radius={[0, 6, 6, 0]} barSize={18}>
                  {weakTopics.map((t, i) => (
                    <Cell key={i} fill={t.avgScore < 50 ? "hsl(0, 72%, 51%)" : t.avgScore < 65 ? "hsl(45, 90%, 50%)" : "hsl(142, 60%, 45%)"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Support Tips */}
        <div className="bg-card border rounded-xl p-5">
          <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <Heart className="w-4 h-4 text-pulse-red" />
            What You Can Do to Help
          </h3>
          <ul className="space-y-3">
            {getSupportTips(selectedStudent).map((tip, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-foreground/80">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-primary shrink-0" />
                {tip}
              </li>
            ))}
          </ul>
        </div>

        {/* Footer reassurance */}
        <div className="text-center py-4">
          <p className="text-xs text-muted-foreground">
            This report is generated by ClassPulse based on your child's Continuous Assessment records at {schoolInfo.name}.
            <br />For questions, please contact the class teacher: {schoolInfo.classTeacher}.
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
