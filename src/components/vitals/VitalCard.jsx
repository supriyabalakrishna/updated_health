import { motion } from "framer-motion";
import { Heart, Activity, Trash2 } from "lucide-react";
import { format } from "date-fns";

export default function VitalCard({ vital, onDelete, index }) {
  const isBS = vital.type === "blood_sugar";

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.03 * index }}
      className="bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-md hover:shadow-slate-100/50 transition-all duration-300 group"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isBS ? "bg-teal-50" : "bg-indigo-50"}`}>
            {isBS ? (
              <Heart className="w-5 h-5 text-teal-600" />
            ) : (
              <Activity className="w-5 h-5 text-indigo-600" />
            )}
          </div>
          <div>
            <p className="font-semibold text-slate-800">
              {isBS
                ? `${vital.blood_sugar_value} mg/dL`
                : `${vital.systolic}/${vital.diastolic} mmHg`}
            </p>
            <p className="text-xs text-slate-400 mt-0.5">
              {isBS
                ? vital.blood_sugar_timing?.replace("_", " ")
                : vital.heart_rate
                ? `${vital.heart_rate} bpm`
                : "Blood Pressure"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">
            {format(new Date(vital.recorded_at), "MMM d, h:mm a")}
          </span>
          <button
            onClick={() => onDelete(vital.id)}
            className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-rose-50 transition-all"
          >
            <Trash2 className="w-3.5 h-3.5 text-rose-400" />
          </button>
        </div>
      </div>
      {vital.notes && (
        <p className="text-sm text-slate-500 mt-3 pl-13">{vital.notes}</p>
      )}
    </motion.div>
  );
}