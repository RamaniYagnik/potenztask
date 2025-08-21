const mongoose = require("mongoose")

const URL = "mongodb+srv://ramaniyagnik06:QOR2W1OXTr27k38Q@cluster0.ddqxc.mongodb.net/jobapplicationportal?retryWrites=true&w=majority&appName=Cluster0"

mongoose.set('strictQuery',false)

module.exports = mongoose.connect(URL)