import axios from "axios"

const API_URL = "https://localhost:7168/api/auth"

const authService = {

    login: (loginData) => {
        return axios.post(
            `${API_URL}/login`,
            loginData
        )
    },

    register: (registerData) => {
        return axios.post(
            `${API_URL}/register`,
            registerData
        )
    }

}

export default authService