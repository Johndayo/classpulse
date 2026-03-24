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

export default function ParentDashboard() {
  // Demo: show Ibrahim Fatima's data (at-risk student)
  const [selectedStudent] = useState(students.find(s => s.id === "s3")!);
  const trendData = getStudentTrendData(selectedStudent.id);
  const weakTopics = getWeakTopics(selectedStudent.id);

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">My Child's Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-1">{schoolInfo.name} · {schoolInfo.session} · {schoolInfo.term}</p>
        </div>

        {/* Student snapshot */}
        <div className="bg-card border rounded-lg p-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <PulseScore score={selectedStudent.pulseScore} size="lg" />
            <div className="flex-1">
              <h2 className="text-xl font-bold text-foreground">{selectedStudent.name}</h2>
              <p className="text-sm text-muted-foreground">{schoolInfo.className} · {selectedStudent.admissionNo}</p>
              <div className="flex items-center gap-4 mt-3">
                <RiskBadge risk={selectedStudent.riskLevel} />
                <TrendIndicator trend={selectedStudent.trend} />
                <span className="text-sm text-muted-foreground">Average: {selectedStudent.averageScore}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-card border rounded-lg p-5">
            <h3 className="font-semibold text-foreground mb-4">Performance Trend</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip labelFormatter={(_, payload) => payload?.[0]?.payload?.fullName || ""} />
                  <Line type="monotone" dataKey="score" stroke="hsl(213, 80%, 50%)" strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-card border rounded-lg p-5">
            <h3 className="font-semibold text-foreground mb-4">Topic Performance</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weakTopics} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <YAxis dataKey="topic" type="category" width={130} tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(v: number) => `${v}%`} />
                  <Bar dataKey="avgScore" radius={[0, 4, 4, 0]}>
                    {weakTopics.map((t, i) => (
                      <Cell key={i} fill={t.avgScore < 50 ? "hsl(0, 72%, 51%)" : t.avgScore < 65 ? "hsl(45, 90%, 50%)" : "hsl(213, 80%, 50%)"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* AI Summary */}
        <div className="bg-pulse-blue-light border border-primary/20 rounded-lg p-5">
          <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse-glow" />
            What This Means
          </h3>
          <p className="text-sm text-foreground/80 leading-relaxed">{getAISummary(selectedStudent)}</p>
        </div>

        {/* Support Tips */}
        <div className="bg-card border rounded-lg p-5">
          <h3 className="font-semibold text-foreground mb-3">What You Can Do</h3>
          <ul className="space-y-2">
            {getSupportTips(selectedStudent).map((tip, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AppLayout>
  );
}
