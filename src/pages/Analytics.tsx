import AppLayout from "@/components/AppLayout";
import { StatCard } from "@/components/StatCard";
import {
  students,
  getClassAverage,
  getRiskDistribution,
  getClassTrendData,
  getWeakTopics,
  getRiskColor,
  schoolInfo,
} from "@/data/mockData";
import { Users, AlertTriangle, TrendingUp, Target } from "lucide-react";
import {
  PieChart, Pie, Cell, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
  BarChart, Bar,
} from "recharts";

export default function Analytics() {
  const classAvg = getClassAverage();
  const riskDist = getRiskDistribution();
  const trendData = getClassTrendData();

  // Aggregate weak topics across all students
  const allTopics = new Map<string, { total: number; count: number; subject: string }>();
  students.forEach(s => {
    getWeakTopics(s.id).forEach(t => {
      const e = allTopics.get(t.topic) || { total: 0, count: 0, subject: t.subject };
      e.total += t.avgScore;
      e.count += 1;
      allTopics.set(t.topic, e);
    });
  });
  const classWeakTopics = Array.from(allTopics.entries())
    .map(([topic, d]) => ({ topic, avg: Math.round(d.total / d.count), subject: d.subject }))
    .sort((a, b) => a.avg - b.avg);

  const atRisk = students.filter(s => s.riskLevel === "At Risk" || s.riskLevel === "Critical Support Needed").length;

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Analytics — {schoolInfo.className}</h1>
          <p className="text-muted-foreground text-sm mt-1">{schoolInfo.session} · {schoolInfo.term}</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Class Average" value={`${classAvg}%`} icon={<Target className="w-5 h-5" />} />
          <StatCard title="Students" value={students.length} icon={<Users className="w-5 h-5" />} />
          <StatCard title="Needing Support" value={atRisk} icon={<AlertTriangle className="w-5 h-5" />} />
          <StatCard title="Improving" value={students.filter(s => s.trend === "improving").length} icon={<TrendingUp className="w-5 h-5" />} />
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-card border rounded-lg p-5">
            <h3 className="font-semibold text-foreground mb-4">Risk Distribution</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={riskDist} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90}
                    label={({ name, value }) => `${name}: ${value}`}>
                    {riskDist.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-card border rounded-lg p-5">
            <h3 className="font-semibold text-foreground mb-4">Class Average Trend</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="average" stroke="hsl(213, 80%, 50%)" strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="bg-card border rounded-lg p-5">
          <h3 className="font-semibold text-foreground mb-4">Weakest Topics Across Class</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={classWeakTopics} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
                <YAxis dataKey="topic" type="category" width={150} tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v: number) => `${v}%`} />
                <Bar dataKey="avg" radius={[0, 4, 4, 0]}>
                  {classWeakTopics.map((t, i) => (
                    <Cell key={i} fill={t.avg < 50 ? "hsl(0, 72%, 51%)" : t.avg < 65 ? "hsl(45, 90%, 50%)" : "hsl(213, 80%, 50%)"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
