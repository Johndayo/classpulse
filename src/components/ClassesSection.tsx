import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useClasses, useSession } from "@/hooks/useClasses";
import { Plus, School, Users, ArrowRight, LogIn } from "lucide-react";

export function ClassesSection() {
  const navigate = useNavigate();
  const { session, ready } = useSession();
  const { data: classes, isLoading, error } = useClasses(!!session);

  return (
    <Card>
      <CardContent className="p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Welcome to ClassPulse. Let's get your class ready.</h2>
            <p className="text-sm text-muted-foreground mt-1 max-w-xl">
              Create a class and add your students to start tracking learning and identifying where extra support may be needed.
            </p>
          </div>
          <Button onClick={() => navigate("/teacher/classes/new")} className="gap-1.5 self-start">
            <Plus className="w-4 h-4" /> Create a Class
          </Button>
        </div>

        {!ready || (session && isLoading) ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3"><Skeleton className="h-24" /><Skeleton className="h-24" /></div>
        ) : !session ? (
          <div className="rounded-lg border border-dashed p-4 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
            <p className="text-sm text-muted-foreground">You're exploring the demo. Sign in to save your own classes.</p>
            <Button variant="outline" size="sm" asChild className="gap-1.5 self-start"><Link to="/"><LogIn className="w-4 h-4" /> Sign in</Link></Button>
          </div>
        ) : error ? (
          <p className="text-sm text-destructive">We couldn't load your classes. Please refresh the page.</p>
        ) : !classes?.length ? (
          <div className="rounded-lg border border-dashed p-6 text-center">
            <School className="w-8 h-8 mx-auto text-primary/60" />
            <p className="font-medium mt-2">No classes yet</p>
            <p className="text-sm text-muted-foreground">Your first class takes about two minutes to set up.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {classes.map((c) => (
              <Link key={c.id} to={`/teacher/classes/${c.id}`} className="rounded-lg border p-4 hover:border-primary/50 hover:bg-accent/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-semibold text-foreground">{c.name}</p>
                  <ArrowRight className="w-4 h-4 text-muted-foreground shrink-0 mt-1" />
                </div>
                <p className="text-sm text-muted-foreground mt-1 flex items-center gap-1.5"><Users className="w-3.5 h-3.5" /> {c.studentCount} student{c.studentCount === 1 ? "" : "s"}</p>
                <p className="text-xs text-muted-foreground mt-1">Created {new Date(c.created_at).toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" })}</p>
              </Link>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
