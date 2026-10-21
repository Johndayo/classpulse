import { Link, useParams } from "react-router-dom";
import AppLayout from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useClass, useSession } from "@/hooks/useClasses";
import { ArrowLeft, UserPlus, ClipboardPlus, BarChart3 } from "lucide-react";

export default function ClassDetail() {
  const { id } = useParams();
  const { session, ready } = useSession();
  const { data: cls, isLoading, error } = useClass(id, !!session);

  return (
    <AppLayout>
      <div className="space-y-6 max-w-3xl">
        <Link to="/teacher/dashboard" className="text-sm text-muted-foreground hover:text-foreground inline-flex items-center gap-1"><ArrowLeft className="w-4 h-4" /> Back to Overview</Link>
        {!ready || isLoading ? <Skeleton className="h-40" /> : !session ? (
          <p className="text-muted-foreground">Please <Link to="/" className="text-primary underline">sign in</Link> to see this class.</p>
        ) : error || !cls ? (
          <p className="text-muted-foreground">We couldn't find this class.</p>
        ) : (
          <>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
              <div>
                <h1 className="text-2xl font-bold text-foreground">{cls.name}</h1>
                <p className="text-sm text-muted-foreground">{[cls.session, cls.term].filter(Boolean).join(" · ")}{cls.session || cls.term ? " · " : ""}{cls.class_students.length} students</p>
              </div>
              <div className="flex gap-2 flex-wrap">
                <Button variant="outline" size="sm" asChild className="gap-1.5"><Link to={`/teacher/classes/${cls.id}/add`}><UserPlus className="w-4 h-4" /> Add Students</Link></Button>
                <Button size="sm" asChild className="gap-1.5"><Link to="/teacher/add-assessment"><ClipboardPlus className="w-4 h-4" /> Enter Assessment Scores</Link></Button>
              </div>
            </div>

            <Card>
              <CardContent className="p-6 text-center">
                <BarChart3 className="w-8 h-8 mx-auto text-primary/60" />
                <p className="font-medium mt-2">No learning insights yet</p>
                <p className="text-sm text-muted-foreground max-w-md mx-auto">Pulse Scores, trends and weak topics will appear here once you record the first assessment for this class.</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-base">Class Roster</CardTitle></CardHeader>
              <CardContent>
                {cls.class_students.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No students yet. Use "Add Students" to build your roster.</p>
                ) : (
                  <ol className="divide-y">
                    {cls.class_students.map((s, i) => (
                      <li key={s.id} className="py-2.5 flex gap-3 text-sm"><span className="w-6 text-muted-foreground tabular-nums">{i + 1}.</span>{s.full_name}</li>
                    ))}
                  </ol>
                )}
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </AppLayout>
  );
}
