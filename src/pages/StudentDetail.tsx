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
  schoolInfo,
} from "@/data/mockData";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";
import { ArrowLeft, MessageSquare, Lightbulb, BookOpen, ClipboardList, CheckCircle2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAttendanceDays, summarizeAttendance } from "@/data/attendance";
import { useStudentInsight } from "@/hooks/useStudentInsight";

const statusMessage = {
  "On Track": "Doing well. Keep encouraging steady effort.",
  "Monitor": "Mostly fine, but a few scores are slipping. Keep an eye on it.",
  "At Risk": "Struggling in some topics. Extra support is needed now.",
  "Critical Support Needed": "Seriously behind. Act this week — talk to the parent and plan support.",
} as const;
const trendMessage = {
  improving: "Scores are going up",
  stable: "Scores are holding steady",
  declining: "Scores are going down",
} as const;
const scoreLabel = (p: number) => (p < 50 ? "Needs help" : p < 65 ? "Fair" : "Good");
const scoreColor = (p: number) => (p < 50 ? "text-pulse-red" : p < 65 ? "text-pulse-yellow" : "text-pulse-green");
const scoreBg = (p: number) => (p < 50 ? "bg-pulse-red" : p < 65 ? "bg-pulse-yellow" : "bg-pulse-green");

export default function StudentDetail() {
  const attendanceDays = useAttendanceDays();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const student = students.find(s => s.id === id);
  const insight = useStudentInsight(student, "teacher", student ? summarizeAttendance(attendanceDays, student.id).rate : undefined);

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
  const needsHelp = weakTopics.filter(t => t.avgScore < 50);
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
              <p className="text-muted-foreground text-sm mt-0.5">{schoolInfo.className} · {schoolInfo.term}</p>
              <div className="mt-3"><RiskBadge risk={student.riskLevel} /></div>
              <p className="text-sm text-foreground/80 mt-3 max-w-xl">{statusMessage[student.riskLevel]}</p>
            </div>
            <Button onClick={() => navigate("/teacher/interventions")} className="gap-2 self-start">
              <MessageSquare className="w-4 h-4" /> Log Intervention
            </Button>
          </div>
        </div>

        {/* Three simple facts */}
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="bg-card border rounded-xl p-5">
            <p className="text-xs text-muted-foreground">Average this term</p>
            <p className={`text-3xl font-bold mt-1 ${scoreColor(student.averageScore)}`}>{student.averageScore}%</p>
            <p className="text-xs text-muted-foreground mt-1">Pass mark is 50%</p>
          </div>
          <div className="bg-card border rounded-xl p-5">
            <p className="text-xs text-muted-foreground">Direction</p>
            <div className="mt-2"><TrendIndicator trend={student.trend} /></div>
            <p className="text-xs text-muted-foreground mt-2">{trendMessage[student.trend]}</p>
          </div>
          <div className="bg-card border rounded-xl p-5">
            <p className="text-xs text-muted-foreground">Topics needing help</p>
            <p className={`text-3xl font-bold mt-1 ${needsHelp.length ? "text-pulse-red" : "text-pulse-green"}`}>{needsHelp.length}</p>
            <p className="text-xs text-muted-foreground mt-1">Scoring below 50%</p>
          </div>
        </div>

        {/* AI Insight */}
        <div className="bg-primary/5 border border-primary/15 rounded-xl p-5">
          <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-primary" /> In Simple Terms {insight.loading ? <span className="text-xs font-normal text-muted-foreground">· Writing with AI…</span> : insight.isAI ? <span className="text-xs font-normal text-primary">· AI-written</span> : null}
          </h3>
          <p className="text-sm text-foreground/80 leading-relaxed">{insight.summary}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Trend */}
          <div className="bg-card border rounded-xl p-5">
            <h3 className="font-semibold text-foreground mb-1 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-primary" /> Scores Over Time
            </h3>
            <p className="text-xs text-muted-foreground mb-4">Each dot is one test. Below the dashed line means below pass mark.</p>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 100]} ticks={[0, 50, 100]} tick={{ fontSize: 11 }} />
                  <ReferenceLine y={50} stroke="hsl(var(--muted-foreground))" strokeDasharray="4 4" />
                  <Tooltip
                    labelFormatter={(_, payload) => payload?.[0]?.payload?.fullName || ""}
                    formatter={(v: number) => [`${v}%`, "Score"]}
                  />
                  <Line type="monotone" dataKey="score" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Topics as simple list */}
          <div className="bg-card border rounded-xl p-5">
            <h3 className="font-semibold text-foreground mb-1">Topics</h3>
            <p className="text-xs text-muted-foreground mb-4">Weakest first</p>
            <ul className="space-y-3">
              {weakTopics.map(t => (
                <li key={t.topic}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-foreground">{t.topic}</span>
                    <span className={`font-semibold ${scoreColor(t.avgScore)}`}>{t.avgScore}% · {scoreLabel(t.avgScore)}</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div className={`h-full rounded-full ${scoreBg(t.avgScore)}`} style={{ width: `${t.avgScore}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Recent Scores */}
        <div className="bg-card border rounded-xl">
          <div className="p-5 border-b">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-primary" /> Test Results This Term
            </h3>
          </div>
          <ul className="divide-y">
            {recentScores.map((r, i) => (
              <li key={i} className="flex items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{r.topic}</p>
                  <p className="text-xs text-muted-foreground">{r.subject} · {r.assessment}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className={`text-sm font-bold ${scoreColor(r.percentage)}`}>{r.percentage}%</p>
                  <p className="text-xs text-muted-foreground">{scoreLabel(r.percentage)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Attendance */}
        {(() => {
          const att = summarizeAttendance(attendanceDays, student.id);
          const color = att.rate < 80 ? "text-pulse-red" : att.rate < 90 ? "text-pulse-yellow" : "text-pulse-green";
          return (
            <div className="bg-card border rounded-xl p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-foreground">Attendance</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">From class registers this term · {att.total} school days</p>
                </div>
                <Button variant="outline" size="sm" onClick={() => navigate("/teacher/attendance")}>Add register</Button>
              </div>
              <div className="flex flex-wrap items-end gap-6 mt-4">
                <div><p className={`text-3xl font-bold ${color}`}>{att.rate}%</p><p className="text-xs text-muted-foreground">present</p></div>
                <div><p className="text-xl font-semibold text-foreground">{att.absences}</p><p className="text-xs text-muted-foreground">days absent</p></div>
                <div><p className="text-xl font-semibold text-foreground">{att.lates}</p><p className="text-xs text-muted-foreground">days late</p></div>
                <div className="flex gap-1" aria-label="Last 10 school days">
                  {att.recent.map(r => (
                    <span key={r.date} title={`${r.date}: ${r.status}`} className={`w-3 h-6 rounded-sm ${r.status === "absent" ? "bg-pulse-red" : r.status === "late" ? "bg-pulse-yellow" : "bg-pulse-green"}`} />
                  ))}
                </div>
              </div>
              {att.rate < 90 && student.riskLevel !== "On Track" && (
                <p className="text-sm text-foreground/80 mt-4 bg-pulse-red/5 rounded px-3 py-2">
                  Missed lessons may be part of why {firstName}'s Pulse Score is {student.pulseScore}. Consider raising attendance with the parent.
                </p>
              )}
            </div>
          );
        })()}

        {/* Next Steps */}
        <div className="bg-card border rounded-xl p-5">
          <h3 className="font-semibold text-foreground mb-3">Recommended Next Steps</h3>
          <p className="text-xs text-muted-foreground mb-3">Based on {firstName}'s current performance and risk level</p>
          <ul className="space-y-2.5">
            {insight.tips.map((tip, i) => (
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
