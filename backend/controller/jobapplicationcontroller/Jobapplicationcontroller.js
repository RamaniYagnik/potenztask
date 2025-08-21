const jobapplicationModel = require("../../model/jobapplicationmodel/Jobapplicationmodel.js");

const createApplication = async (req, res) => {

    try {

        const { fullName, email, phone, position, experience, resume, coverLetter } = req.body

        const resumePath = req.file ? req.file.path : null;

        const application = new jobapplicationModel({ fullName, email, phone, position, experience, resume: resumePath, coverLetter, userId: req.user._id })
        await application.save()

        res.json({
            data: application,
            success: true,
            message: "Your Application Submitted Successfully"
        })

    } catch (error) {

        console.log(error);
        res.json({
            success: false,
            message: error.message || "Submission Failed"
        })

    }

}

const getUsersApplicationById = async(req,res) => {
    try {
        const userId = req.user._id; 

        const applications = await jobapplicationModel.find({ userId })
        res.json({
            success: true,
            data: applications,
            message: "Application fetched successfully"
        })
    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({
            success: false,
            message: "Error fetching application: " + error.message
        })
    }
}

module.exports = { createApplication, getUsersApplicationById }