import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { Plus, Trash2 } from "lucide-react"

const API = "http://localhost:5000/api"

export default function Medications() {

  const [medicine, setMedicine] = useState("")
  const [time, setTime] = useState("")
  const [status, setStatus] = useState("taken")

  const queryClient = useQueryClient()

  const { data: medications = [] } = useQuery({
    queryKey: ["medications"],
    queryFn: async () => {
      const res = await axios.get(`${API}/medications`)
      return res.data
    }
  })

  const createMutation = useMutation({
    mutationFn: async (data) => {
      const res = await axios.post(`${API}/medications`, data)
      return res.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["medications"] })
      setMedicine("")
      setTime("")
    }
  })

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      await axios.delete(`${API}/medications/${id}`)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["medications"] })
    }
  })

  const addMedication = () => {
    if (!medicine || !time) return

    createMutation.mutate({
      medicine_name: medicine,
      time,
      status
    })
  }

  return (
    <div className="space-y-6">

      <h1 className="text-2xl font-bold">Medications</h1>

      {/* Add medication */}
      <div className="flex gap-3">

        <input
          className="border p-2 rounded w-48"
          placeholder="Medicine name"
          value={medicine}
          onChange={(e) => setMedicine(e.target.value)}
        />

        <input
          className="border p-2 rounded w-32"
          placeholder="Time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <select
          className="border p-2 rounded"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="taken">Taken</option>
          <option value="missed">Missed</option>
          <option value="upcoming">Upcoming</option>
        </select>

        <button
          onClick={addMedication}
          className="flex items-center gap-2 bg-teal-600 text-white px-4 py-2 rounded"
        >
          <Plus size={16} />
          Add
        </button>

      </div>

      {/* Table */}
      <div className="bg-white border rounded-xl overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-100 text-left">
            <tr>
              <th className="p-3">Medicine</th>
              <th className="p-3">Time</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>

            {medications.length === 0 && (
              <tr>
                <td colSpan="4" className="p-4 text-center text-slate-400">
                  No medications added yet
                </td>
              </tr>
            )}

            {medications.map((med) => (
              <tr key={med._id} className="border-t">

                <td className="p-3">{med.medicine_name}</td>

                <td className="p-3">{med.time}</td>

                <td className="p-3 capitalize">{med.status}</td>

                <td className="p-3">
                  <button
                    onClick={() => deleteMutation.mutate(med._id)}
                    className="text-red-500"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  )
}