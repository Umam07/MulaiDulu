import { CheckCircle2, AlertTriangle, XCircle } from "lucide-react";

interface SkorKesesuaianProps {
  score: number; // 0-100
}

export function SkorKesesuaian({ score }: SkorKesesuaianProps) {
  let status = "Tidak Cocok";
  let color = "text-danger bg-danger/10 border-danger/20";
  let Icon = XCircle;

  if (score >= 80) {
    status = "Sangat Cocok";
    color = "text-success bg-success/10 border-success/20";
    Icon = CheckCircle2;
  } else if (score >= 50) {
    status = "Cukup Cocok";
    color = "text-warning bg-warning/10 border-warning/20";
    Icon = AlertTriangle;
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-text-muted">Skor Kesesuaian:</span>
        <span className="text-xs font-bold">{score}/100</span>
      </div>
      <div className="h-1.5 w-full bg-black/40 rounded-full overflow-hidden">
        <div 
          className={`h-full rounded-full transition-all duration-1000 ${
            score >= 80 ? "bg-success" : score >= 50 ? "bg-warning" : "bg-danger"
          }`}
          style={{ width: `${score}%` }} 
        />
      </div>
      <div className={`mt-2 inline-flex items-center gap-1.5 px-2 py-1 rounded-md border ${color} w-max`}>
        <Icon className="w-3.5 h-3.5" />
        <span className="text-xs font-semibold">{status}</span>
      </div>
    </div>
  );
}
