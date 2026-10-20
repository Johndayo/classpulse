import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import { PulseScore } from "@/components/PulseScore";
import { RiskBadge } from "@/components/RiskBadge";
import { TrendIndicator } from "@/components/TrendIndicator";
import { NotificationBell } from "@/components/NotificationBell";
import {
  students,
  getStudentTrendData,
  getWeakTopics,
  getParentNotifications,
  getStudentTermComparison,
  getLatestTermChange,
  schoolInfo,
} from "@/data/mockData";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer,
  BarChart, Bar, Cell,
} from "recharts";
import { useStudentInsight } from "@/hooks/useStudentInsight";
import { Heart, BookOpen, Lightbulb, CalendarRange } from "lucide-react";

export default function ParentDashboard() {
  const [selectedStudent] = useState(students.find(s => s.id === "s1")!);
  const trendData = getStudentTrendData(selectedStudent.id);
  const weakTopics = getWeakTopics(selectedStudent.id);
  const notifications = getParentNotifications(selectedStudent.id);
  const termComparisons = getStudentTermComparison(selectedStudent.id);
  const latestTermChange = getLatestTermChange(termComparisons);
  const comparisonChartData = termComparisons.map((term) => ({
    ...term,
    periodLabel: `${term.term.replace(" Term", "")} · ${term.session.replace(/^20/, "").replace("/20", "/")}`,
  }));
  const firstName = selectedStudent.name.split(" ")[0];
  const insight = useStudentInsight(selectedStudent, "parent");

  return (
    <AppLayout>
      <div className="space-y-6 max-w-4xl mx-auto">
        {/* Greeting with notification bell */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Welcome, {selectedStudent.parentName.replace(/^(Mr\.|Mrs\.|Dr\.|Pastor|Chief)\s*/i, "").split(" ")[0]}! 👋
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Here's a summary of how {firstName} is doing this term.
            </p>
          </div>
          <NotificationBell notifications={notifications} />
        </div>

        {/* Child card */}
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

        {/* Plain-language summary */}
        <div className="bg-primary/5 border border-primary/15 rounded-xl p-5">
          <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-primary" />
            In Simple Terms {insight.loading ? <span className="text-xs font-normal text-muted-foreground">· Writing with AI…</span> : insight.isAI ? <span className="text-xs font-normal text-primary">· AI-written</span> : null}
          </h3>
          <p className="text-sm text-foreground/80 leading-relaxed">{insight.summary}</p>
        </div>

        {/* Score trend */}
        <div className="bg-card border rounded-xl p-5">
          <h3 className="font-semibold text-foreground mb-1 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-primary" />
            How {firstName}'s Scores Are Moving
          </h3>
          <p className="text-xs text-muted-foreground mb-4">Each point is a test or quiz result this term</p>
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

        {/* Term comparison */}
        <div className="bg-card border rounded-xl p-5">
          <div className="flex flex-wrap items-start justify-between gap-3 mb-1">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <CalendarRange className="w-4 h-4 text-primary" />
              Results Across Terms
            </h3>
            {latestTermChange !== null && (
              <span className={`text-sm font-semibold ${latestTermChange < 0 ? "text-pulse-red" : latestTermChange > 0 ? "text-pulse-green" : "text-muted-foreground"}`}>
                {latestTermChange > 0 ? "+" : ""}{latestTermChange} points since last term
              </span>
            )}
          </div>
          <p className="text-xs text-muted-foreground mb-4">
            Term averages show how {firstName}'s learning has changed over time.
          </p>
          {termComparisons.length > 0 ? (
            <>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={comparisonChartData} margin={{ top: 8, right: 8, left: -16, bottom: 4 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="periodLabel" tick={{ fontSize: 11 }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                    <Tooltip
                      labelFormatter={(_, payload) => payload?.[0]?.payload ? `${payload[0].payload.session} · ${payload[0].payload.term}` : ""}
                      formatter={(value: number) => [`${value}%`, "Term average"]}
                    />
                    <Bar dataKey="average" name="Term average" radius={[5, 5, 0, 0]} barSize={36}>
                      {termComparisons.map((term) => (
                        <Cell key={`${term.session}-${term.term}`} fill={term.isCurrent ? "hsl(var(--primary))" : "hsl(var(--accent))"} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-accent" />Previous terms</span>
                <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-primary" />Current term</span>
                <span>Sessions: {[...new Set(termComparisons.map((term) => term.session))].join(" · ")}</span>
                <span className="text-foreground">Current term: {termComparisons.find((term) => term.isCurrent)?.average ?? "—"}%</span>
              </div>
            </>
          ) : (
            <div className="py-8 text-center border rounded-md bg-muted/20">
              <p className="text-sm font-medium text-foreground">Earlier term results are not available yet.</p>
              <p className="text-xs text-muted-foreground mt-1">This view will fill in as more term records are added.</p>
            </div>
          )}
        </div>

        {/* Weak topics */}
        <div className="bg-card border rounded-xl p-5">
          <h3 className="font-semibold text-foreground mb-1">Where {firstName} Is Strong and Where to Improve</h3>
          <p className="text-xs text-muted-foreground mb-4">Red topics need extra practice · Green topics are going well</p>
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

        {/* Support tips */}
        <div className="bg-card border rounded-xl p-5">
          <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <Heart className="w-4 h-4 text-pulse-red" />
            How You Can Support {firstName} This Week
          </h3>
          <ul className="space-y-3">
            {insight.tips.map((tip, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-foreground/80">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-primary shrink-0" />
                {tip}
              </li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <div className="text-center py-4 border-t">
          <p className="text-xs text-muted-foreground">
            This summary is based on {firstName}'s Continuous Assessment records at {schoolInfo.name}.
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Questions? Contact the class teacher: <span className="font-medium text-foreground">{schoolInfo.classTeacher}</span>
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
