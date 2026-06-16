import axios from "axios"

const defaultApiUrl = `${window.location.protocol}//${window.location.hostname}:3000`

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || defaultApiUrl,
    withCredentials: true,
    timeout: 10000
})

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (!error.response) {
            error.message = `Cannot reach backend server at ${api.defaults.baseURL}`
        }

        return Promise.reject(error)
    }
)

export async function register({ username, email, password }) {

    const response = await api.post('/api/auth/register', {
        username, email, password
    })

    return response.data

}

export async function login({ email, password }) {

    const response = await api.post("/api/auth/login", {
        email, password
    })

    return response.data

}

export async function logout() {
    const response = await api.get("/api/auth/logout")

    return response.data
}

export async function getMe() {

    const response = await api.get("/api/auth/get-me")

    return response.data

}
