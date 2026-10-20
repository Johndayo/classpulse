import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import {
  Student, schoolInfo, interventions, getWeakTopics, getStudentRecentScores, getAISummary, getSupportTips,
} from "@/data/mockData";

export type Audience = "teacher" | "parent";

/** AI-written summary + tips for a student. Shows the rule-based text while loading or if AI is unavailable. */
export function useStudentInsight(student: Student | undefined, audience: Audience, attendanceRate?: number) {
  const q = useQuery({
    queryKey: ["student-insight", student?.id, audience, student?.pulseScore],
    enabled: !!student,
    staleTime: Infinity,
    retry: false,
    queryFn: async () => {
      const s = student!;
      const { data, error } = await supabase.functions.invoke<{ summary: string; tips: string[] }>("student-insight", {
        body: {
          audience,
          firstName: s.name.split(" ")[0],
          className: schoolInfo.className,
          term: schoolInfo.term,
          pulseScore: s.pulseScore,
          riskLevel: s.riskLevel,
          trend: s.trend,
          averageScore: s.averageScore,
          attendanceRate: attendanceRate ?? null,
          weakTopics: getWeakTopics(s.id).slice(0, 6),
          recentScores: getStudentRecentScores(s.id).slice(0, 10).map(r => ({ topic: r.topic, subject: r.subject, percentage: r.percentage, date: r.date })),
          interventions: interventions.filter(i => i.studentId === s.id).map(i => ({ type: i.type, date: i.date, outcome: i.outcome ?? null })),
        },
      });
      if (error || !data?.summary) throw error ?? new Error("No summary");
      return data;
    },
  });

  return {
    summary: q.data?.summary ?? (student ? getAISummary(student) : ""),
    tips: q.data?.tips?.length ? q.data.tips : student ? getSupportTips(student) : [],
    isAI: !!q.data,
    loading: q.isLoading,
    failed: q.isError,
  };
}
