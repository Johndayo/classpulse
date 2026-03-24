import AppLayout from "@/components/AppLayout";
import { StatCard } from "@/components/StatCard";
import {
  students,
  getClassAverage,
  getRiskDistribution,
  getClassTrendData,
  getClassWeakTopics,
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
  const classWeakTopics = getClassWeakTopics();
  const atRisk = students.filter(s => s.riskLevel === "At Risk" || s.riskLevel === "Critical Support Needed").length;

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{schoolInfo.className} Analytics</h1>
          <p className="text-muted-foreground text-sm mt-0.5">{schoolInfo.session} · {schoolInfo.term} · Class-wide performance data</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Class Average" value={`${classAvg}%`} icon={<Target className="w-5 h-5" />} />
          <StatCard title="Students" value={students.length} icon={<Users className="w-5 h-5" />} />
          <StatCard title="Flagged" value={atRisk} icon={<AlertTriangle className="w-5 h-5" />} highlight subtitle="At Risk or Critical" />
          <StatCard title="Improving" value={students.filter(s => s.trend === "improving").length} icon={<TrendingUp className="w-5 h-5" />} />
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-card border rounded-xl p-5">
            <h3 className="font-semibold text-foreground mb-1">Risk Breakdown</h3>
            <p className="text-xs text-muted-foreground mb-4">Student distribution across risk categories</p>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={riskDist} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={45} outerRadius={85}
                    label={({ name, value }) => `${name === "Critical Support Needed" ? "Critical" : name}: ${value}`}
                    labelLine={{ strokeWidth: 1 }}>
                    {riskDist.map((entry, i) => <Cell key={i} fill={entry.color} />)}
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

        <div className="bg-card border rounded-xl p-5">
          <h3 className="font-semibold text-foreground mb-1">Topics Where Students Struggle Most</h3>
          <p className="text-xs text-muted-foreground mb-4">Class-wide average by topic — weakest first</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={classWeakTopics} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
                <YAxis dataKey="topic" type="category" width={150} tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v: number) => `${v}%`} />
                <Bar dataKey="avg" radius={[0, 6, 6, 0]} barSize={20}>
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
