import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { X } from "lucide-react";
import { motion } from "framer-motion";

export default function VitalForm({ onSubmit, onCancel }) {
  const [type, setType] = useState("blood_sugar");
  const [form, setForm] = useState({
    blood_sugar_value: "",
    blood_sugar_timing: "fasting",
    systolic: "",
    diastolic: "",
    heart_rate: "",
    notes: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      type,
      recorded_at: new Date().toISOString(),
      notes: form.notes || undefined,
    };
    if (type === "blood_sugar") {
      data.blood_sugar_value = Number(form.blood_sugar_value);
      data.blood_sugar_timing = form.blood_sugar_timing;
    } else {
      data.systolic = Number(form.systolic);
      data.diastolic = Number(form.diastolic);
      data.heart_rate = form.heart_rate ? Number(form.heart_rate) : undefined;
    }
    onSubmit(data);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-white rounded-2xl border border-slate-100 p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-slate-800">Record Vital</h2>
        <button onClick={onCancel} className="p-2 rounded-lg hover:bg-slate-100">
          <X className="w-4 h-4 text-slate-400" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <Label>Vital Type</Label>
          <Select value={type} onValueChange={setType}>
            <SelectTrigger className="mt-1.5">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="blood_sugar">Blood Sugar</SelectItem>
              <SelectItem value="blood_pressure">Blood Pressure</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {type === "blood_sugar" ? (
          <>
            <div>
              <Label>Blood Sugar (mg/dL)</Label>
              <Input
                type="number"
                value={form.blood_sugar_value}
                onChange={(e) => setForm({ ...form, blood_sugar_value: e.target.value })}
                placeholder="e.g. 110"
                className="mt-1.5"
                required
              />
            </div>
            <div>
              <Label>Timing</Label>
              <Select value={form.blood_sugar_timing} onValueChange={(v) => setForm({ ...form, blood_sugar_timing: v })}>
                <SelectTrigger className="mt-1.5">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fasting">Fasting</SelectItem>
                  <SelectItem value="before_meal">Before Meal</SelectItem>
                  <SelectItem value="after_meal">After Meal</SelectItem>
                  <SelectItem value="bedtime">Bedtime</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Systolic (mmHg)</Label>
                <Input
                  type="number"
                  value={form.systolic}
                  onChange={(e) => setForm({ ...form, systolic: e.target.value })}
                  placeholder="e.g. 120"
                  className="mt-1.5"
                  required
                />
              </div>
              <div>
                <Label>Diastolic (mmHg)</Label>
                <Input
                  type="number"
                  value={form.diastolic}
                  onChange={(e) => setForm({ ...form, diastolic: e.target.value })}
                  placeholder="e.g. 80"
                  className="mt-1.5"
                  required
                />
              </div>
            </div>
            <div>
              <Label>Heart Rate (bpm) — optional</Label>
              <Input
                type="number"
                value={form.heart_rate}
                onChange={(e) => setForm({ ...form, heart_rate: e.target.value })}
                placeholder="e.g. 72"
                className="mt-1.5"
              />
            </div>
          </>
        )}

        <div>
          <Label>Notes (optional)</Label>
          <Textarea
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            placeholder="Any additional notes..."
            className="mt-1.5"
            rows={2}
          />
        </div>

        <div className="flex gap-3 justify-end pt-2">
          <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
          <Button type="submit" className="bg-teal-600 hover:bg-teal-700">Save Vital</Button>
        </div>
      </form>
    </motion.div>
  );
}