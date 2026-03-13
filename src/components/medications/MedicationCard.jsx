import { motion } from "framer-motion";
import { CheckCircle2, XCircle, Clock, Trash2, Pill } from "lucide-react";
import { Button } from "@/components/ui/button";

const statusConfig = {
  taken: { icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50", label: "Taken" },
  missed: { icon: XCircle, color: "text-rose-600", bg: "bg-rose-50", label: "Missed" },
  upcoming: { icon: Clock, color: "text-amber-600", bg: "bg-amber-50", label: "Upcoming" },
};

const frequencyLabels = {
  once_daily: "Once daily",
  twice_daily: "Twice daily",
  three_times_daily: "3x daily",
  as_needed: "As needed",
};

export default function MedicationCard({ med, onStatusChange, onDelete, index }) {
  const config = statusConfig[med.status] || statusConfig.upcoming;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.03 * index }}
      className="bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-md hover:shadow-slate-100/50 transition-all duration-300 group"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center">
            <Pill className="w-6 h-6 text-slate-400" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-800">{med.name}</h3>
            <p className="text-sm text-slate-400 mt-0.5">
              {med.dosage || "No dosage"} · {frequencyLabels[med.frequency] || med.frequency} · {med.time_of_day}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className={`text-xs font-medium px-3 py-1.5 rounded-full ${config.bg} ${config.color}`}>
            {config.label}
          </span>
          <button
            onClick={() => onDelete(med.id)}
            className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-rose-50 transition-all"
          >
            <Trash2 className="w-3.5 h-3.5 text-rose-400" />
          </button>
        </div>
      </div>

      {med.notes && (
        <p className="text-sm text-slate-500 mt-3 ml-16">{med.notes}</p>
      )}

      {/* Quick status buttons */}
      <div className="flex gap-2 mt-4 ml-16">
        {med.status !== "taken" && (
          <Button
            size="sm"
            variant="outline"
            className="text-emerald-600 border-emerald-200 hover:bg-emerald-50 text-xs h-8"
            onClick={() => onStatusChange(med.id, "taken")}
          >
            <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Mark Taken
          </Button>
        )}
        {med.status !== "missed" && (
          <Button
            size="sm"
            variant="outline"
            className="text-rose-600 border-rose-200 hover:bg-rose-50 text-xs h-8"
            onClick={() => onStatusChange(med.id, "missed")}
          >
            <XCircle className="w-3.5 h-3.5 mr-1" /> Missed
          </Button>
        )}
        {med.status !== "upcoming" && (
          <Button
            size="sm"
            variant="outline"
            className="text-amber-600 border-amber-200 hover:bg-amber-50 text-xs h-8"
            onClick={() => onStatusChange(med.id, "upcoming")}
          >
            <Clock className="w-3.5 h-3.5 mr-1" /> Reset
          </Button>
        )}
      </div>
    </motion.div>
  );
}