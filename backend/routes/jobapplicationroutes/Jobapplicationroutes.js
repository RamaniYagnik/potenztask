const express = require("express")
const { createApplication, getUsersApplicationById } = require("../../controller/jobapplicationcontroller/Jobapplicationcontroller.js")
const upload = require("../../middleware/filehandlingmiddleware/Filehandlingmiddleware.js")
const authmiddleware = require("../../middleware/authmiddleware/Authmiddleware.js")

const router = express.Router()

router.post("/createapplication",authmiddleware,upload.single("resume"),createApplication)
router.get("/getapplicationbyid",authmiddleware,getUsersApplicationById)

module.exports = router