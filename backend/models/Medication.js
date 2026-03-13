const mongoose = require("mongoose")

const MedicationSchema = new mongoose.Schema({
medicine_name:String,
status:String,
time:String
})

module.exports = mongoose.model("Medication",MedicationSchema)