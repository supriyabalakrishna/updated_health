const mongoose = require("mongoose")

const VitalSchema = new mongoose.Schema({
type:String,
blood_sugar_value:Number,
blood_sugar_timing:String,
systolic:Number,
diastolic:Number,
heart_rate:Number,
notes:String,
recorded_at:Date
})

module.exports = mongoose.model("Vital",VitalSchema)