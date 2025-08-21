Backend

Regitration :- signup,Login
Api end points
Signup :- http://localhost:4000/signup,
          router.post("/signup",signup)
Login :- http://localhost:4000/login,
         router.post("/login",login)
 
JobApplicationForm :- Job Apply
Api end points
jobapplicationform :- http://localhost:4000/createapplication
                      router.post("/createapplication",authmiddleware,upload.single("resume"),createApplication)

getUsersApplicationById :- http://localhost:4000/getapplicationbyid
                          router.get("/getapplicationbyid",authmiddleware,getUsersApplicationById) 

.env
JWT_SECRET = "jhdbhjguehrijdnd"

Frontend
I have created Signup,login and JobApplicationForm and connected it with backend.
In Userapplications.js file I have fetched the loggedin users application
