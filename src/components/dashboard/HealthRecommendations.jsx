import { motion } from "framer-motion";
import { Droplets, Activity, Apple, Moon, Footprints, ShieldCheck } from "lucide-react";

function getRecommendations(vitals) {
  const recs = [];
  const recentBS = vitals.filter((v) => v.type === "blood_sugar").slice(-5);
  const recentBP = vitals.filter((v) => v.type === "blood_pressure").slice(-5);

  const avgBS = recentBS.length > 0
    ? recentBS.reduce((sum, v) => sum + (v.blood_sugar_value || 0), 0) / recentBS.length
    : null;
  const avgSystolic = recentBP.length > 0
    ? recentBP.reduce((sum, v) => sum + (v.systolic || 0), 0) / recentBP.length
    : null;

  if (avgBS && avgBS > 140) {
    recs.push({ icon: Apple, text: "Your blood sugar is elevated. Consider reducing sugar intake and choosing whole grains.", color: "text-amber-500", bg: "bg-amber-50" });
  }
  if (avgBS && avgBS < 70) {
    recs.push({ icon: Apple, text: "Your blood sugar is low. Consider having small, frequent meals.", color: "text-rose-500", bg: "bg-rose-50" });
  }
  if (avgSystolic && avgSystolic > 130) {
    recs.push({ icon: Activity, text: "Your blood pressure is high. Reduce sodium and manage stress.", color: "text-red-500", bg: "bg-red-50" });
  }

  recs.push({ icon: Droplets, text: "Stay hydrated — aim for 8 glasses of water daily.", color: "text-blue-500", bg: "bg-blue-50" });
  recs.push({ icon: Footprints, text: "Try 30 minutes of moderate activity each day.", color: "text-teal-500", bg: "bg-teal-50" });
  recs.push({ icon: Moon, text: "Aim for 7-9 hours of quality sleep each night.", color: "text-indigo-500", bg: "bg-indigo-50" });

  if (recs.length <= 3) {
    recs.push({ icon: ShieldCheck, text: "Your vitals look good! Keep up the healthy habits.", color: "text-emerald-500", bg: "bg-emerald-50" });
  }

  return recs.slice(0, 5);
}

export default function HealthRecommendations({ vitals }) {
  const recs = getRecommendations(vitals);

  return (
    <div className="space-y-3">
      {recs.map((rec, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 * i }}
          className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors"
        >
          <div className={`w-9 h-9 rounded-xl ${rec.bg} flex items-center justify-center shrink-0`}>
            <rec.icon className={`w-4 h-4 ${rec.color}`} />
          </div>
          <p className="text-sm text-slate-600 leading-relaxed pt-1">{rec.text}</p>
        </motion.div>
      ))}
    </div>
  );
}