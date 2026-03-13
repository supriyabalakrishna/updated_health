import { motion } from "framer-motion";
import { CheckCircle2, XCircle, Clock } from "lucide-react";

const statusConfig = {
  taken: { icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-50", label: "Taken" },
  missed: { icon: XCircle, color: "text-rose-500", bg: "bg-rose-50", label: "Missed" },
  upcoming: { icon: Clock, color: "text-amber-500", bg: "bg-amber-50", label: "Upcoming" },
};

export default function MedicationOverview({ medications }) {
  const recent = medications.slice(0, 5);

  if (recent.length === 0) {
    return (
      <div className="flex items-center justify-center h-32 text-slate-400 text-sm">
        No medications added yet
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {recent.map((med, i) => {
        const config = statusConfig[med.status] || statusConfig.upcoming;
        return (
          <motion.div
            key={med.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * i }}
            className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className={`w-9 h-9 rounded-xl ${config.bg} flex items-center justify-center`}>
                <config.icon className={`w-4 h-4 ${config.color}`} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-700">{med.name}</p>
                <p className="text-xs text-slate-400">{med.dosage || "No dosage set"}</p>
              </div>
            </div>
            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${config.bg} ${config.color}`}>
              {config.label}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}