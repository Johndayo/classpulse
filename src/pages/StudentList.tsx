import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/AppLayout";
import { students, schoolInfo } from "@/data/mockData";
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
        <div>
          <h1 className="text-2xl font-bold text-foreground">{schoolInfo.className} Students</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {schoolInfo.session} · {schoolInfo.term} · {filtered.length} of {students.length} shown
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search by name..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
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
                {opt === "Critical Support Needed" ? "Critical" : opt}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-card border rounded-xl overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/40">
                <th className="text-left p-3 font-medium text-muted-foreground">Name</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Adm. No.</th>
                <th className="text-center p-3 font-medium text-muted-foreground">Pulse Score</th>
                <th className="text-center p-3 font-medium text-muted-foreground">Average</th>
                <th className="text-center p-3 font-medium text-muted-foreground">Status</th>
                <th className="text-center p-3 font-medium text-muted-foreground">Trend</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => (
                <tr key={s.id} className="border-t hover:bg-muted/20 cursor-pointer transition-colors" onClick={() => navigate(`/teacher/student/${s.id}`)}>
                  <td className="p-3 font-medium text-foreground">{s.name}</td>
                  <td className="p-3 text-muted-foreground">{s.admissionNo}</td>
                  <td className="p-3 text-center"><PulseScore score={s.pulseScore} size="sm" /></td>
                  <td className="p-3 text-center font-medium text-foreground">{s.averageScore}%</td>
                  <td className="p-3 text-center"><RiskBadge risk={s.riskLevel} /></td>
                  <td className="p-3 text-center"><TrendIndicator trend={s.trend} /></td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-10">
              <p className="text-sm text-muted-foreground">No students match your search or filter.</p>
              <p className="text-xs text-muted-foreground mt-1">Try adjusting the filter or clearing the search.</p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
