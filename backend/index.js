const dotenv = require("dotenv")

dotenv.config()

const db = require("./config/db.js")
const express = require("express")
const cors = require("cors")
const path = require("path")
const RegitrationRouter = require("./routes/registrationroutes/Registrationroutes.js") 
const JobapplicationRouter = require("./routes/jobapplicationroutes/Jobapplicationroutes.js")

const app = express()

app.use(express.json())
app.use(cors())
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/",RegitrationRouter)
app.use("/",JobapplicationRouter)

db.then(() => {
    console.log("Database connected successfully");
    app.listen(4000,() => {
        console.log("Server running on 4000 successfully");
    })
})