import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import logo from "@/assets/classpulse-logo.png";

export default function TeacherLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("teacher@brightfuture.edu.ng");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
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

          <h2 className="text-xl font-semibold text-foreground text-center mb-2">Teacher Sign In</h2>
          <p className="text-sm text-muted-foreground text-center mb-6">
            Access your class dashboard and student records.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="teacher@school.edu.ng" />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" autoComplete="off" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Not needed in demo mode" />
            </div>
            <Button type="submit" className="w-full">Sign In</Button>
            <p className="text-xs text-muted-foreground text-center">Demo mode: leave the password empty and tap Sign In.</p>
          </form>

          <div className="mt-6 text-center">
            <button onClick={() => navigate("/parent/login")} className="text-sm text-primary hover:underline">
              I'm a parent →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
