import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Session } from "@supabase/supabase-js";

export function useSession() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_e, s) => { setSession(s); setReady(true); });
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setReady(true); });
    return () => data.subscription.unsubscribe();
  }, []);
  return { session, ready };
}

export function useClasses(enabled: boolean) {
  return useQuery({
    queryKey: ["classes"],
    enabled,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("classes")
        .select("id, name, session, term, created_at, updated_at, class_students(count)")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []).map((c) => ({
        ...c,
        studentCount: (c.class_students as unknown as { count: number }[])?.[0]?.count ?? 0,
      }));
    },
  });
}

export function useClass(id: string | undefined, enabled: boolean) {
  return useQuery({
    queryKey: ["class", id],
    enabled: enabled && !!id,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("classes")
        .select("id, name, session, term, created_at, class_students(id, full_name, position)")
        .eq("id", id!)
        .maybeSingle();
      if (error) throw error;
      if (data) data.class_students.sort((a, b) => a.position - b.position);
      return data;
    },
  });
}
