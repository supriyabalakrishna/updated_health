import { useQuery } from "@tanstack/react-query"
import axios from "axios"

import { Heart, Activity, Pill, TrendingUp } from "lucide-react"
import { motion } from "framer-motion"

import StatCard from "../components/dashboard/StatCard"
import VitalsChart from "../components/dashboard/VitalsChart"
import HealthRecommendations from "../components/dashboard/HealthRecommendations"
import MedicationOverview from "../components/dashboard/MedicationOverview"

const API = "http://localhost:5000/api"

export default function Dashboard() {

  const { data: vitals = [], isLoading: loadingVitals } = useQuery({
    queryKey: ["vitals"],
    queryFn: async () => {
      const res = await axios.get(`${API}/vitals`)
      return res.data
    }
  })

  const { data: medications = [], isLoading: loadingMeds } = useQuery({
    queryKey: ["medications"],
    queryFn: async () => {
      const res = await axios.get(`${API}/medications`)
      return res.data
    }
  })

  const isLoading = loadingVitals || loadingMeds

  const latestBS = vitals.find(v => v.type === "blood_sugar")
  const latestBP = vitals.find(v => v.type === "blood_pressure")

  const takenCount = medications.filter(m => m.status === "taken").length

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-teal-200 border-t-teal-600 rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-8">

      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-500 mt-1">Your health overview</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <StatCard
          title="Blood Sugar"
          value={latestBS ? `${latestBS.blood_sugar_value} mg/dL` : "—"}
          subtitle={latestBS?.blood_sugar_timing || "No data"}
          icon={Heart}
          color="teal"
        />

        <StatCard
          title="Blood Pressure"
          value={latestBP ? `${latestBP.systolic}/${latestBP.diastolic}` : "—"}
          subtitle={latestBP?.heart_rate ? `${latestBP.heart_rate} bpm` : "No data"}
          icon={Activity}
          color="blue"
        />

        <StatCard
          title="Medications"
          value={medications.length}
          subtitle={`${takenCount} taken`}
          icon={Pill}
          color="rose"
        />

        <StatCard
          title="Records"
          value={vitals.length}
          subtitle="Total vitals logged"
          icon={TrendingUp}
          color="amber"
        />

      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <div className="bg-white rounded-2xl border p-6">
          <h2 className="text-lg font-semibold mb-4">Blood Sugar Trend</h2>
          <VitalsChart vitals={vitals} type="blood_sugar" />
        </div>

        <div className="bg-white rounded-2xl border p-6">
          <h2 className="text-lg font-semibold mb-4">Blood Pressure Trend</h2>
          <VitalsChart vitals={vitals} type="blood_pressure" />
        </div>

      </div>

      {/* Bottom */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <div className="bg-white rounded-2xl border p-6">
          <h2 className="text-lg font-semibold mb-4">Health Recommendations</h2>
          <HealthRecommendations vitals={vitals} />
        </div>

        <div className="bg-white rounded-2xl border p-6">
          <h2 className="text-lg font-semibold mb-4">Medications</h2>
          <MedicationOverview medications={medications} />
        </div>

      </div>

    </div>
  )
}