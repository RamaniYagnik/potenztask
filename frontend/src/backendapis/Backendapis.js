const Backendapi = "http://localhost:4000"

const Apis = {

    singup : {
        url : `${Backendapi}/signup`
    },
    login : {
        url : `${Backendapi}/login`
    },
    jobapplicationform : {
        url : `${Backendapi}/createapplication`
    },
    getUserApplicationsById: {
        url: `${Backendapi}/getapplicationbyid`
    }

}

export default Apis