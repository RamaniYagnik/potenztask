const mongoose = require("mongoose")

const jobapplicationSchema = new mongoose.Schema({
    
    fullName : { type: String, require:true },
    email : { type: String, require:true, unique:true },
    phone : { type: Number, require:true },
    position : { type: String, require:true, enum: [ "Frontend developer","Backend developer","Fullstack developer","UI/UX designer" ] },
    experience : { type: String, require:true },
    resume : { type: String, require:true },
    coverLetter : { type: String, require:true },
    userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'registrations', 
    required: true
  }

}, { timestamps: true })

const jobapplicationModel = mongoose.model('applications',jobapplicationSchema)

module.exports = jobapplicationModel