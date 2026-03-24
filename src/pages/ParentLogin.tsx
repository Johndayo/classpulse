import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import logo from "@/assets/classpulse-logo.png";

export default function ParentLogin() {
  const navigate = useNavigate();
  const [code, setCode] = useState("BFC-2024-JOSHUA");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/parent/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="bg-card border rounded-xl shadow-sm p-8">
          <div className="flex flex-col items-center mb-8">
            <img src={logo} alt="ClassPulse" <img src={logo} alt="ClassPulse" className="h-10 sm:h-12 mb-6" /> />
            <p className="text-muted-foreground text-sm">Track learning. Act early.</p>
          </div>

          <h2 className="text-xl font-semibold text-foreground text-center mb-2">Parent Access</h2>
          <p className="text-sm text-muted-foreground text-center mb-6">
            Use the access code from your child's school to view their academic progress.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <Label htmlFor="code">Access Code</Label>
              <Input id="code" value={code} onChange={(e) => setCode(e.target.value)} placeholder="e.g. BFC-2024-JOSHUA" />
            </div>
            <Button type="submit" className="w-full">View My Child's Progress</Button>
          </form>

          <div className="mt-6 text-center">
            <button onClick={() => navigate("/")} className="text-sm text-primary hover:underline">
              ← I'm a teacher
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
