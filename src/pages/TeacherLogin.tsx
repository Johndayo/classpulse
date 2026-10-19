import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { isAuthWeakPasswordError } from "@supabase/supabase-js";
import { ShieldAlert, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import logo from "@/assets/classpulse-logo.png";

type Mode = "signin" | "signup";

const SAFER_PASSWORD_TIPS = [
  "Use at least 12 characters — a short phrase works well, e.g. three or four unrelated words.",
  "Don't reuse a password from another website or app.",
  "Avoid names, birthdays, school names and common words like \"password\" or \"1234\".",
];

export default function TeacherLogin() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [leaked, setLeaked] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const switchMode = (m: Mode) => {
    setMode(m);
    setError(null);
    setLeaked(false);
    setNotice(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setLeaked(false);
    setNotice(null);

    if (mode === "signup") {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/teacher/dashboard` },
      });
      setLoading(false);
      if (error) {
        if (isAuthWeakPasswordError(error) && error.reasons.includes("pwned")) {
          setLeaked(true);
        } else if (isAuthWeakPasswordError(error)) {
          setError("That password is too weak. Please choose a longer one with a mix of words, numbers or symbols.");
        } else {
          setError(error.message);
        }
        return;
      }
      if (data.session) navigate("/teacher/dashboard");
      else setNotice(`Almost done — we've sent a confirmation link to ${email}. Open it to activate your account.`);
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      setError(error.message === "Invalid login credentials" ? "Email or password is incorrect." : error.message);
      return;
    }
    navigate("/teacher/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="bg-card border rounded-xl shadow-sm p-8">
          <div className="flex flex-col items-center mb-8">
            <img src={logo} alt="ClassPulse" className="h-10 sm:h-12 mb-6" />
            <p className="text-muted-foreground text-sm">Track learning. Act early.</p>
          </div>

          <div className="grid grid-cols-2 gap-1 bg-muted rounded-lg p-1 mb-6">
            {(["signin", "signup"] as Mode[]).map(m => (
              <button
                key={m}
                type="button"
                onClick={() => switchMode(m)}
                className={`text-sm py-2 rounded-md transition-colors ${mode === m ? "bg-card shadow-sm font-medium text-foreground" : "text-muted-foreground"}`}
              >
                {m === "signin" ? "Sign in" : "Create account"}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email">School email</Label>
              <Input id="email" type="email" required autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="teacher@school.edu.ng" />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                required
                minLength={mode === "signup" ? 8 : undefined}
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
                value={password}
                onChange={e => { setPassword(e.target.value); setLeaked(false); }}
              />
              {mode === "signup" && !leaked && (
                <p className="text-xs text-muted-foreground mt-1.5">At least 8 characters. We check new passwords against known data leaks.</p>
              )}
            </div>

            {leaked && (
              <div role="alert" className="border border-destructive/30 bg-destructive/5 rounded-lg p-4">
                <p className="text-sm font-medium text-foreground flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-destructive" /> This password has appeared in a data leak
                </p>
                <p className="text-xs text-muted-foreground mt-1.5">
                  It was found in a public list of stolen passwords, so it isn't safe to use. Please choose a different one:
                </p>
                <ul className="mt-2 space-y-1">
                  {SAFER_PASSWORD_TIPS.map(t => (
                    <li key={t} className="text-xs text-foreground/80 flex gap-2"><span className="text-primary">•</span>{t}</li>
                  ))}
                </ul>
              </div>
            )}
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            {notice && <p className="text-sm text-primary">{notice}</p>}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              {mode === "signin" ? "Sign in" : "Create account"}
            </Button>
          </form>

          <div className="mt-6 flex flex-col items-center gap-2 text-sm">
            <button onClick={() => navigate("/teacher/dashboard")} className="text-muted-foreground hover:text-foreground">
              Explore the demo without an account →
            </button>
            <button onClick={() => navigate("/parent/login")} className="text-primary hover:underline">
              I'm a parent →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
