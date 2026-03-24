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
  getRiskColor,
} from "@/data/mockData";
import { Users, AlertTriangle, TrendingUp, BarChart3 } from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function TeacherDashboard() {
  const navigate = useNavigate();
  const classAvg = getClassAverage();
  const riskDist = getRiskDistribution();
  const trendData = getClassTrendData();
  const atRiskCount = students.filter(s => s.riskLevel === "At Risk" || s.riskLevel === "Critical Support Needed").length;

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{schoolInfo.className} — Class Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {schoolInfo.name} · {schoolInfo.session} · {schoolInfo.term}
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Students" value={students.length} icon={<Users className="w-5 h-5" />} />
          <StatCard title="Class Average" value={`${classAvg}%`} icon={<BarChart3 className="w-5 h-5" />} />
          <StatCard title="At Risk / Critical" value={atRiskCount} icon={<AlertTriangle className="w-5 h-5" />} subtitle={`${Math.round((atRiskCount / students.length) * 100)}% of class`} />
          <StatCard title="Improving" value={students.filter(s => s.trend === "improving").length} icon={<TrendingUp className="w-5 h-5" />} />
        </div>

        {/* Charts row */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-card border rounded-lg p-5">
            <h3 className="font-semibold text-foreground mb-4">Risk Distribution</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={riskDist} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={({ name, value }) => `${name}: ${value}`}>
                    {riskDist.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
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

        {/* Quick student list */}
        <div className="bg-card border rounded-lg">
          <div className="p-5 border-b flex items-center justify-between">
            <h3 className="font-semibold text-foreground">Students</h3>
            <button onClick={() => navigate("/teacher/students")} className="text-sm text-primary hover:underline">View all →</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/50">
                  <th className="text-left p-3 font-medium text-muted-foreground">Student</th>
                  <th className="text-center p-3 font-medium text-muted-foreground">Pulse Score</th>
                  <th className="text-center p-3 font-medium text-muted-foreground">Average</th>
                  <th className="text-center p-3 font-medium text-muted-foreground">Risk Level</th>
                  <th className="text-center p-3 font-medium text-muted-foreground">Trend</th>
                </tr>
              </thead>
              <tbody>
                {students.slice(0, 6).map(s => (
                  <tr key={s.id} className="border-t hover:bg-muted/30 cursor-pointer" onClick={() => navigate(`/teacher/student/${s.id}`)}>
                    <td className="p-3 font-medium text-foreground">{s.name}</td>
                    <td className="p-3 text-center">
                      <PulseScore score={s.pulseScore} size="sm" />
                    </td>
                    <td className="p-3 text-center text-foreground">{s.averageScore}%</td>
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
