import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { format } from "date-fns";
import { motion } from "framer-motion";

export default function VitalsChart({ vitals, type }) {
  const isBloodSugar = type === "blood_sugar";
  const filtered = vitals
    .filter((v) => v.type === type)
    .sort((a, b) => new Date(a.recorded_at) - new Date(b.recorded_at))
    .slice(-14);

  const data = filtered.map((v) => ({
    date: format(new Date(v.recorded_at), "MMM d"),
    value: isBloodSugar ? v.blood_sugar_value : v.systolic,
    secondary: isBloodSugar ? null : v.diastolic,
  }));

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-slate-400 text-sm">
        No {isBloodSugar ? "blood sugar" : "blood pressure"} data yet
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
      className="h-64"
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id={`grad-${type}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={isBloodSugar ? "#14b8a6" : "#6366f1"} stopOpacity={0.15} />
              <stop offset="95%" stopColor={isBloodSugar ? "#14b8a6" : "#6366f1"} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="date" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              borderRadius: "12px",
              border: "1px solid #e2e8f0",
              boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
            }}
          />
          <Area
            type="monotone"
            dataKey="value"
            name={isBloodSugar ? "Blood Sugar" : "Systolic"}
            stroke={isBloodSugar ? "#14b8a6" : "#6366f1"}
            strokeWidth={2.5}
            fill={`url(#grad-${type})`}
          />
          {!isBloodSugar && (
            <Area
              type="monotone"
              dataKey="secondary"
              name="Diastolic"
              stroke="#a78bfa"
              strokeWidth={2}
              fill="none"
            />
          )}
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
}