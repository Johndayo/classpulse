import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/AppLayout";
import { StatCard } from "@/components/StatCard";
import { RiskBadge } from "@/components/RiskBadge";
import { TrendIndicator } from "@/components/TrendIndicator";
import { PulseScore } from "@/components/PulseScore";
import {
  students,
  schoolInfo,
  getClassAverage,
  getRiskDistribution,
  getClassTrendData,
  getClassWeakTopics,
} from "@/data/mockData";
import { Users, AlertTriangle, TrendingUp, Target, ArrowRight, ClipboardPlus } from "lucide-react";
import {
  PieChart, Pie, Cell, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
  BarChart, Bar,
} from "recharts";
import { Button } from "@/components/ui/button";
import { ClassesSection } from "@/components/ClassesSection";

export default function TeacherDashboard() {
  const navigate = useNavigate();
  const classAvg = getClassAverage();
  const riskDist = getRiskDistribution();
  const trendData = getClassTrendData();
  const weakTopics = getClassWeakTopics();
  const urgentStudents = students
    .filter(s => s.riskLevel === "At Risk" || s.riskLevel === "Critical Support Needed")
    .sort((a, b) => a.pulseScore - b.pulseScore);
  const improvingCount = students.filter(s => s.trend === "improving").length;

  return (
    <AppLayout>
      <div className="space-y-6">
        <ClassesSection />
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-foreground">{schoolInfo.className} Overview</h1>
            <p className="text-muted-foreground text-sm mt-0.5">
              {schoolInfo.session} · {schoolInfo.term}
            </p>
          </div>
          <Button onClick={() => navigate("/teacher/add-assessment")} size="sm" className="gap-1.5 self-start sm:self-auto">
            <ClipboardPlus className="w-4 h-4" /> Record Assessment
          </Button>
        </div>

        {/* Key stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Class Average" value={`${classAvg}%`} icon={<Target className="w-5 h-5" />} />
          <StatCard title="Students" value={students.length} icon={<Users className="w-5 h-5" />} />
          <StatCard
            title="Flagged"
            value={urgentStudents.length}
            icon={<AlertTriangle className="w-5 h-5" />}
            subtitle={`${Math.round((urgentStudents.length / students.length) * 100)}% of class need support`}
            highlight
          />
          <StatCard title="Improving" value={improvingCount} icon={<TrendingUp className="w-5 h-5" />} subtitle="Positive trend this term" />
        </div>

        {/* Urgent: Flagged students */}
        {urgentStudents.length > 0 && (
          <div className="bg-pulse-red/5 border border-pulse-red/20 rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-pulse-red" />
                <h3 className="font-semibold text-foreground">Flagged Students</h3>
                <span className="text-xs text-muted-foreground">— act on these first</span>
              </div>
              <button onClick={() => navigate("/teacher/students")} className="text-xs text-primary hover:underline font-medium">
                See all →
              </button>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {urgentStudents.map(s => (
                <div
                  key={s.id}
                  onClick={() => navigate(`/teacher/student/${s.id}`)}
                  className="bg-card border rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow flex items-center gap-4"
                >
                  <PulseScore score={s.pulseScore} size="sm" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground text-sm truncate">{s.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <RiskBadge risk={s.riskLevel} />
                      <TrendIndicator trend={s.trend} showLabel={false} />
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground shrink-0" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-card border rounded-xl p-5">
            <h3 className="font-semibold text-foreground mb-1">Risk Breakdown</h3>
            <p className="text-xs text-muted-foreground mb-4">How students are distributed across risk levels</p>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={riskDist} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={45} outerRadius={85}
                    label={({ name, value }) => `${name === "Critical Support Needed" ? "Critical" : name}: ${value}`}
                    labelLine={{ strokeWidth: 1 }}
                  >
                    {riskDist.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-card border rounded-xl p-5">
            <h3 className="font-semibold text-foreground mb-1">Class Performance Over Time</h3>
            <p className="text-xs text-muted-foreground mb-4">Average score per assessment this term</p>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip labelFormatter={(_, payload) => payload?.[0]?.payload?.fullName || ""} />
                  <Line type="monotone" dataKey="average" stroke="hsl(213, 80%, 50%)" strokeWidth={2.5} dot={{ r: 3.5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Weakest Topics */}
        <div className="bg-card border rounded-xl p-5">
          <h3 className="font-semibold text-foreground mb-1">Topics Where Students Struggle Most</h3>
          <p className="text-xs text-muted-foreground mb-4">Class-wide average scores by topic — lowest first</p>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weakTopics.slice(0, 6)} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
                <YAxis dataKey="topic" type="category" width={140} tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v: number) => `${v}%`} />
                <Bar dataKey="avg" radius={[0, 6, 6, 0]} barSize={20}>
                  {weakTopics.slice(0, 6).map((t, i) => (
                    <Cell key={i} fill={t.avg < 50 ? "hsl(0, 72%, 51%)" : t.avg < 65 ? "hsl(45, 90%, 50%)" : "hsl(213, 80%, 50%)"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Student table */}
        <div className="bg-card border rounded-xl">
          <div className="p-5 border-b flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-foreground">Class Register</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Click any student to view their full profile</p>
            </div>
            <button onClick={() => navigate("/teacher/students")} className="text-sm text-primary hover:underline font-medium">
              Full list →
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/40">
                  <th className="text-left p-3 font-medium text-muted-foreground">Student</th>
                  <th className="text-center p-3 font-medium text-muted-foreground">Pulse Score</th>
                  <th className="text-center p-3 font-medium text-muted-foreground">Average</th>
                  <th className="text-center p-3 font-medium text-muted-foreground">Status</th>
                  <th className="text-center p-3 font-medium text-muted-foreground">Trend</th>
                </tr>
              </thead>
              <tbody>
                {students.map(s => (
                  <tr key={s.id} className="border-t hover:bg-muted/20 cursor-pointer transition-colors" onClick={() => navigate(`/teacher/student/${s.id}`)}>
                    <td className="p-3">
                      <p className="font-medium text-foreground">{s.name}</p>
                      <p className="text-xs text-muted-foreground">{s.admissionNo}</p>
                    </td>
                    <td className="p-3 text-center">
                      <PulseScore score={s.pulseScore} size="sm" />
                    </td>
                    <td className="p-3 text-center font-medium text-foreground">{s.averageScore}%</td>
                    <td className="p-3 text-center"><RiskBadge risk={s.riskLevel} /></td>
                    <td className="p-3 text-center"><TrendIndicator trend={s.trend} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
