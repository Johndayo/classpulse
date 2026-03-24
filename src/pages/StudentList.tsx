import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/AppLayout";
import { students } from "@/data/mockData";
import { RiskBadge } from "@/components/RiskBadge";
import { TrendIndicator } from "@/components/TrendIndicator";
import { PulseScore } from "@/components/PulseScore";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Search } from "lucide-react";

export default function StudentList() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [riskFilter, setRiskFilter] = useState<string>("All");

  const filtered = students.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase());
    const matchRisk = riskFilter === "All" || s.riskLevel === riskFilter;
    return matchSearch && matchRisk;
  });

  const riskOptions = ["All", "On Track", "Monitor", "At Risk", "Critical Support Needed"];

  return (
    <AppLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-foreground">Student List — SS2 Science</h1>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search students..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
          </div>
          <div className="flex gap-2 flex-wrap">
            {riskOptions.map(opt => (
              <button
                key={opt}
                onClick={() => setRiskFilter(opt)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  riskFilter === opt ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground border-border hover:border-primary/50"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-card border rounded-lg overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50">
                <th className="text-left p-3 font-medium text-muted-foreground">Name</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Adm. No.</th>
                <th className="text-center p-3 font-medium text-muted-foreground">Pulse</th>
                <th className="text-center p-3 font-medium text-muted-foreground">Avg</th>
                <th className="text-center p-3 font-medium text-muted-foreground">Risk</th>
                <th className="text-center p-3 font-medium text-muted-foreground">Trend</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => (
                <tr key={s.id} className="border-t hover:bg-muted/30 cursor-pointer" onClick={() => navigate(`/teacher/student/${s.id}`)}>
                  <td className="p-3 font-medium text-foreground">{s.name}</td>
                  <td className="p-3 text-muted-foreground">{s.admissionNo}</td>
                  <td className="p-3 text-center"><PulseScore score={s.pulseScore} size="sm" /></td>
                  <td className="p-3 text-center text-foreground">{s.averageScore}%</td>
                  <td className="p-3 text-center"><RiskBadge risk={s.riskLevel} /></td>
                  <td className="p-3 text-center"><TrendIndicator trend={s.trend} /></td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="p-8 text-center text-muted-foreground">No students found.</div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
