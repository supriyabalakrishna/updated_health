const router = require("express").Router()
const Medication = require("../models/Medication")

/* CREATE MEDICATION */
router.post("/", async (req, res) => {
  try {

    const { medicine_name, status, time } = req.body

    if (!medicine_name || !time) {
      return res.status(400).json({ message: "Medicine name and time are required" })
    }

    const medication = new Medication({
      medicine_name,
      status,
      time
    })

    const savedMedication = await medication.save()

    res.status(201).json(savedMedication)

  } catch (error) {

    console.error("Create medication error:", error)
    res.status(500).json({ message: "Error saving medication" })

  }
})


/* GET ALL MEDICATIONS */
router.get("/", async (req, res) => {
  try {

    const medications = await Medication.find().sort({ _id: -1 })

    res.status(200).json(medications)

  } catch (error) {

    console.error("Fetch medications error:", error)
    res.status(500).json({ message: "Error fetching medications" })

  }
})


/* DELETE MEDICATION */
router.delete("/:id", async (req, res) => {
  try {

    const deleted = await Medication.findByIdAndDelete(req.params.id)

    if (!deleted) {
      return res.status(404).json({ message: "Medication not found" })
    }

    res.status(200).json({ message: "Medication deleted successfully" })

  } catch (error) {

    console.error("Delete medication error:", error)
    res.status(500).json({ message: "Error deleting medication" })

  }
})


/* UPDATE MEDICATION */
router.put("/:id", async (req, res) => {
  try {

    const updatedMedication = await Medication.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )

    if (!updatedMedication) {
      return res.status(404).json({ message: "Medication not found" })
    }

    res.status(200).json(updatedMedication)

  } catch (error) {

    console.error("Update medication error:", error)
    res.status(500).json({ message: "Error updating medication" })

  }
})

module.exports = router