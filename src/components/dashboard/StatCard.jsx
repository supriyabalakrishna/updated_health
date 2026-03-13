import { motion } from "framer-motion";

export default function StatCard({ title, value, subtitle, icon: Icon, color, delay = 0 }) {
  const colorMap = {
    teal: "from-teal-400 to-emerald-500 text-teal-600 bg-teal-50",
    blue: "from-blue-400 to-indigo-500 text-blue-600 bg-blue-50",
    rose: "from-rose-400 to-pink-500 text-rose-600 bg-rose-50",
    amber: "from-amber-400 to-orange-500 text-amber-600 bg-amber-50",
  };
  const colors = colorMap[color] || colorMap.teal;
  const [gradient, textColor, bgColor] = colors.split(" ");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="bg-white rounded-2xl p-6 border border-slate-100 hover:shadow-lg hover:shadow-slate-100/50 transition-shadow duration-300"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-400 tracking-wide">{title}</p>
          <p className="text-3xl font-bold text-slate-900 mt-2">{value}</p>
          {subtitle && (
            <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
          )}
        </div>
        <div className={`w-12 h-12 rounded-2xl ${bgColor} flex items-center justify-center`}>
          <Icon className={`w-6 h-6 ${textColor}`} />
        </div>
      </div>
    </motion.div>
  );
}