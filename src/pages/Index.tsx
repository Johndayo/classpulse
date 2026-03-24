import { useNavigate } from "react-router-dom";
import logo from "@/assets/classpulse-logo.png";

const Index = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <img src={logo} alt="ClassPulse" <img src={logo} alt="ClassPulse" className="h-16 sm:h-20 mx-auto mb-6" /> />
        <p className="text-muted-foreground mb-6">Track learning. Act early.</p>
        <div className="flex gap-4 justify-center">
          <button onClick={() => navigate("/")} className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90">
            Teacher Login
          </button>
          <button onClick={() => navigate("/parent/login")} className="px-4 py-2 border border-border text-foreground rounded-lg text-sm font-medium hover:bg-muted">
            Parent Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Index;
