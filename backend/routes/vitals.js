const router = require("express").Router()
const Vital = require("../models/Vital")

/* CREATE VITAL */
router.post("/", async (req, res) => {
  try {

    const vital = new Vital(req.body)
    const savedVital = await vital.save()

    res.status(201).json(savedVital)

  } catch (error) {

    console.error(error)
    res.status(500).json({ message: "Error saving vital" })

  }
})

/* GET ALL VITALS */
router.get("/", async (req, res) => {
  try {

    const vitals = await Vital.find().sort({ recorded_at: -1 })
    res.json(vitals)

  } catch (error) {

    console.error(error)
    res.status(500).json({ message: "Error fetching vitals" })

  }
})

/* DELETE VITAL */
router.delete("/:id", async (req, res) => {
  try {

    await Vital.findByIdAndDelete(req.params.id)

    res.json({ message: "Vital deleted successfully" })

  } catch (error) {

    console.error(error)
    res.status(500).json({ message: "Error deleting vital" })

  }
})

/* UPDATE VITAL */
router.put("/:id", async (req, res) => {
  try {

    const updatedVital = await Vital.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )

    res.json(updatedVital)

  } catch (error) {

    console.error(error)
    res.status(500).json({ message: "Error updating vital" })

  }
})

module.exports = router