import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"

import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AnimatePresence, motion } from "framer-motion"

import VitalForm from "../components/vitals/VitalForm"
import VitalCard from "../components/vitals/VitalCard"
import VitalsChart from "../components/dashboard/VitalsChart"

const API = "http://localhost:5000/api"

export default function Vitals() {

  const [showForm, setShowForm] = useState(false)
  const [filter, setFilter] = useState("all")

  const queryClient = useQueryClient()

  /* FETCH VITALS */
  const { data: vitals = [], isLoading, error } = useQuery({
    queryKey: ["vitals"],
    queryFn: async () => {
      const res = await axios.get(`${API}/vitals`)
      return res.data
    }
  })

  /* CREATE VITAL */
  const createMutation = useMutation({
    mutationFn: async (data) => {

      const payload = {
        ...data,
        recorded_at: new Date()
      }

      const res = await axios.post(`${API}/vitals`, payload)
      return res.data
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vitals"] })
      setShowForm(false)
    }
  })

  /* DELETE VITAL */
  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      await axios.delete(`${API}/vitals/${id}`)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vitals"] })
    }
  })

  /* FILTER VITALS */
  const filtered =
    filter === "all"
      ? vitals
      : vitals.filter((v) => v.type === filter)

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-teal-200 border-t-teal-600 rounded-full animate-spin" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center text-red-500">
        Failed to load vitals
      </div>
    )
  }

  return (
    <div className="space-y-8">

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >

        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Vitals
          </h1>
          <p className="text-slate-500 mt-1">
            Track and monitor your health vitals
          </p>
        </div>

        <Button
          onClick={() => setShowForm(!showForm)}
          className="bg-teal-600 hover:bg-teal-700"
        >
          <Plus className="w-4 h-4 mr-2" />
          Record Vital
        </Button>

      </motion.div>

      {/* FORM */}
      <AnimatePresence>
        {showForm && (
          <VitalForm
            onSubmit={(data) => createMutation.mutate(data)}
            onCancel={() => setShowForm(false)}
          />
        )}
      </AnimatePresence>

      {/* CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <div className="bg-white rounded-2xl border border-slate-100 p-6">
          <h2 className="text-lg font-semibold text-slate-800 mb-4">
            Blood Sugar
          </h2>
          <VitalsChart vitals={vitals} type="blood_sugar" />
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 p-6">
          <h2 className="text-lg font-semibold text-slate-800 mb-4">
            Blood Pressure
          </h2>
          <VitalsChart vitals={vitals} type="blood_pressure" />
        </div>

      </div>

      {/* FILTER */}
      <div>

        <Tabs value={filter} onValueChange={setFilter} className="mb-4">

          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="blood_sugar">Blood Sugar</TabsTrigger>
            <TabsTrigger value="blood_pressure">Blood Pressure</TabsTrigger>
          </TabsList>

        </Tabs>

        {/* LIST */}
        <div className="space-y-3">

          <AnimatePresence>

            {filtered.map((vital, i) => (
              <VitalCard
                key={vital._id}
                vital={vital}
                index={i}
                onDelete={() => deleteMutation.mutate(vital._id)}
              />
            ))}

          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-slate-400">
              <p className="text-lg">No vitals recorded yet</p>
              <p className="text-sm mt-1">
                Click "Record Vital" to get started
              </p>
            </div>
          )}

        </div>

      </div>

    </div>
  )
}