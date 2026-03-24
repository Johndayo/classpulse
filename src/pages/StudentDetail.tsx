import { useParams, useNavigate } from "react-router-dom";
import AppLayout from "@/components/AppLayout";
import { PulseScore } from "@/components/PulseScore";
import { RiskBadge } from "@/components/RiskBadge";
import { TrendIndicator } from "@/components/TrendIndicator";
import {
  students,
  interventions,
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
import { ArrowLeft, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function StudentDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const student = students.find(s => s.id === id);

  if (!student) return <AppLayout><p className="text-muted-foreground">Student not found.</p></AppLayout>;

  const trendData = getStudentTrendData(student.id);
  const weakTopics = getWeakTopics(student.id);
  const studentInterventions = interventions.filter(i => i.studentId === student.id);

  return (
    <AppLayout>
      <div className="space-y-6">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        {/* Header */}
        <div className="bg-card border rounded-lg p-6">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <PulseScore score={student.pulseScore} size="lg" />
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-foreground">{student.name}</h1>
              <p className="text-muted-foreground text-sm">{student.admissionNo} · {schoolInfo.className} · {schoolInfo.term}</p>
              <div className="flex items-center gap-4 mt-3">
                <RiskBadge risk={student.riskLevel} />
                <TrendIndicator trend={student.trend} />
                <span className="text-sm text-muted-foreground">Avg: {student.averageScore}%</span>
              </div>
            </div>
            <Button variant="outline" onClick={() => navigate("/teacher/interventions")}>
              <MessageSquare className="w-4 h-4 mr-2" /> Log Intervention
            </Button>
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
                  <Tooltip formatter={(value: number) => `${value}%`} />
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
            AI Summary
          </h3>
          <p className="text-sm text-foreground/80 leading-relaxed">{getAISummary(student)}</p>
        </div>

        {/* Support Tips */}
        <div className="bg-card border rounded-lg p-5">
          <h3 className="font-semibold text-foreground mb-3">Support Tips</h3>
          <ul className="space-y-2">
            {getSupportTips(student).map((tip, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                {tip}
              </li>
            ))}
          </ul>
        </div>

        {/* Intervention History */}
        <div className="bg-card border rounded-lg p-5">
          <h3 className="font-semibold text-foreground mb-3">Intervention History</h3>
          {studentInterventions.length === 0 ? (
            <p className="text-sm text-muted-foreground">No interventions logged yet.</p>
          ) : (
            <div className="space-y-3">
              {studentInterventions.map(intv => (
                <div key={intv.id} className="border rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-xs font-semibold bg-primary/10 text-primary px-2 py-0.5 rounded">{intv.type}</span>
                    <span className="text-xs text-muted-foreground">{intv.date}</span>
                  </div>
                  <p className="text-sm text-foreground">{intv.note}</p>
                  <p className="text-xs text-muted-foreground mt-1">— {intv.teacher}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
