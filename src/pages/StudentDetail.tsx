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
  getStudentRecentScores,
  getAISummary,
  getSupportTips,
  schoolInfo,
} from "@/data/mockData";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer,
  BarChart, Bar, Cell,
} from "recharts";
import { ArrowLeft, MessageSquare, Lightbulb, BookOpen, ClipboardList, CheckCircle2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function StudentDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const student = students.find(s => s.id === id);

  if (!student) {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <p className="text-lg font-semibold text-foreground mb-2">Student Not Found</p>
          <p className="text-sm text-muted-foreground mb-4">This student record doesn't exist or may have been removed.</p>
          <Button variant="outline" onClick={() => navigate("/teacher/students")}>Back to Students</Button>
        </div>
      </AppLayout>
    );
  }

  const firstName = student.name.split(" ")[0];
  const trendData = getStudentTrendData(student.id);
  const weakTopics = getWeakTopics(student.id);
  const recentScores = getStudentRecentScores(student.id);
  const studentInterventions = interventions.filter(i => i.studentId === student.id);

  return (
    <AppLayout>
      <div className="space-y-6">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        {/* Student Header */}
        <div className="bg-card border rounded-xl p-6">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <PulseScore score={student.pulseScore} size="xl" showLabel />
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-foreground">{student.name}</h1>
              <p className="text-muted-foreground text-sm mt-0.5">{student.admissionNo} · {schoolInfo.className} · {schoolInfo.term}</p>
              <div className="flex flex-wrap items-center gap-3 mt-3">
                <RiskBadge risk={student.riskLevel} />
                <TrendIndicator trend={student.trend} />
                <span className="text-sm text-muted-foreground">Term Average: <span className="font-semibold text-foreground">{student.averageScore}%</span></span>
              </div>
            </div>
            <Button variant="outline" onClick={() => navigate("/teacher/interventions")} className="gap-2 self-start">
              <MessageSquare className="w-4 h-4" /> Log Intervention
            </Button>
          </div>
        </div>

        {/* AI Insight */}
        <div className="bg-primary/5 border border-primary/15 rounded-xl p-5">
          <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-primary" />
            Quick Summary
          </h3>
          <p className="text-sm text-foreground/80 leading-relaxed">{getAISummary(student)}</p>
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-card border rounded-xl p-5">
            <h3 className="font-semibold text-foreground mb-1 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-primary" /> Score Trend
            </h3>
            <p className="text-xs text-muted-foreground mb-4">How {firstName}'s scores have moved across assessments</p>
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

          <div className="bg-card border rounded-xl p-5">
            <h3 className="font-semibold text-foreground mb-1">Topic Mastery</h3>
            <p className="text-xs text-muted-foreground mb-4">Performance by topic — weakest topics appear first</p>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weakTopics} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <YAxis dataKey="topic" type="category" width={130} tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(value: number) => `${value}%`} />
                  <Bar dataKey="avgScore" radius={[0, 6, 6, 0]} barSize={18}>
                    {weakTopics.map((t, i) => (
                      <Cell key={i} fill={t.avgScore < 50 ? "hsl(0, 72%, 51%)" : t.avgScore < 65 ? "hsl(45, 90%, 50%)" : "hsl(142, 60%, 45%)"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Scores */}
        <div className="bg-card border rounded-xl">
          <div className="p-5 border-b">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-primary" /> Assessment Results
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">All Continuous Assessment scores recorded this term</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/40">
                  <th className="text-left p-3 font-medium text-muted-foreground">Assessment</th>
                  <th className="text-left p-3 font-medium text-muted-foreground">Subject</th>
                  <th className="text-left p-3 font-medium text-muted-foreground">Topic</th>
                  <th className="text-center p-3 font-medium text-muted-foreground">Score</th>
                  <th className="text-center p-3 font-medium text-muted-foreground">%</th>
                </tr>
              </thead>
              <tbody>
                {recentScores.map((r, i) => (
                  <tr key={i} className="border-t">
                    <td className="p-3 font-medium text-foreground">{r.assessment}</td>
                    <td className="p-3 text-muted-foreground">{r.subject}</td>
                    <td className="p-3 text-muted-foreground">{r.topic}</td>
                    <td className="p-3 text-center text-foreground">{r.score}/{r.maxScore}</td>
                    <td className="p-3 text-center">
                      <span className={`font-semibold ${r.percentage < 50 ? "text-pulse-red" : r.percentage < 65 ? "text-pulse-yellow" : "text-pulse-green"}`}>
                        {r.percentage}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-card border rounded-xl p-5">
          <h3 className="font-semibold text-foreground mb-3">Recommended Next Steps</h3>
          <p className="text-xs text-muted-foreground mb-3">Based on {firstName}'s current performance and risk level</p>
          <ul className="space-y-2.5">
            {getSupportTips(student).map((tip, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-primary shrink-0" />
                {tip}
              </li>
            ))}
          </ul>
        </div>

        {/* Intervention History */}
        <div className="bg-card border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-foreground">Intervention History</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Support actions taken for this student</p>
            </div>
            <Button variant="outline" size="sm" onClick={() => navigate("/teacher/interventions")} className="gap-1.5">
              <MessageSquare className="w-3.5 h-3.5" /> Log New
            </Button>
          </div>
          {studentInterventions.length === 0 ? (
            <div className="text-center py-6 border rounded-lg bg-muted/20">
              <p className="text-sm text-muted-foreground">No interventions have been logged for {firstName} yet.</p>
              <p className="text-xs text-muted-foreground mt-1">Use the button above to record a support action.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {studentInterventions.map(intv => (
                <div key={intv.id} className="border rounded-lg p-4">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-xs font-semibold bg-primary/10 text-primary px-2 py-0.5 rounded">{intv.type}</span>
                    <span className="text-xs text-muted-foreground">{intv.date}</span>
                    {intv.followUpDate && !intv.outcome && (
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" /> Follow-up: {intv.followUpDate}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-foreground">{intv.note}</p>
                  {intv.outcome && (
                    <div className="flex items-start gap-2 mt-2 bg-pulse-green/5 rounded px-3 py-2">
                      <CheckCircle2 className="w-4 h-4 text-pulse-green shrink-0 mt-0.5" />
                      <p className="text-sm text-foreground/80"><span className="font-medium">Result:</span> {intv.outcome}</p>
                    </div>
                  )}
                  <p className="text-xs text-muted-foreground mt-2">Logged by {intv.teacher}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
