// plugins/axios.ts
import axios from 'axios'
import {useValidationStore} from "~/stores/validation";

// Function to generate random ID
function makeid(length: number) {
    let result = ''
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
    const charactersLength = characters.length
    let counter = 0
    while (counter < length) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength))
        counter += 1
    }
    return result
}

export default defineNuxtPlugin((nuxtApp) => {
    const config = useRuntimeConfig()

    const api = axios.create({
        // @ts-ignore
        baseURL: config.public.apiBaseUrl, // Use the runtime config for baseURL
    })



    // Axios Request Interceptor
    api.interceptors.request.use((config) => {
        const imei = useCookie('imei',{ maxAge: 60 * 60 * 24 * 365 }) // Access Nuxt 3 cookies
        const token = useCookie('token') // Access Nuxt 3 cookies

        if (typeof imei.value === 'undefined') {
            // @ts-ignore
            imei.value = makeid(32); // Set IMEI for 1 year
        }

        // Set the IMEI and Authorization headers from cookies

        config.headers['IMEI'] = imei.value;

        if (typeof token.value !== 'undefined' && token.value) {
            // @ts-ignore
            config.headers['Authorization'] = 'Bearer ' + token.value
        }

        // Example of clearing validation errors before request (assuming you have a validation system)
        const { clearErrors } = useValidationStore() // If using Pinia for state
        if (clearErrors) clearErrors()

        return config
    }, (error) => {
        return Promise.reject(error)
    })

    // Axios Response Error Interceptor
    api.interceptors.response.use((response) => {
        return response
    }, (error) => {
        const store = useValidationStore() // Assuming Pinia for state management
        const status = error?.response?.status

        if (status === 422) {
            store.setErrors(error.response.data.errors) // Set validation errors in the store
        }

        if (status === 500) {
            console.error('Server Error:', error.response.data)
        }

        // If auth is invalid/expired, clear auth and redirect to login
        if (status === 401 || status === 419) {
            try {
                const auth = useAuthStore()
                auth.logout()
            } catch (_) {}

            if (process.client) {
                try {
                    const router = useRouter()
                    router.push('/auth/login')
                } catch (_) {
                    // Fallback if router is not available
                    if (typeof window !== 'undefined') {
                        window.location.href = '/auth/login'
                    }
                }
            }
        }

        return Promise.reject(error)
    })

    const read = async (url: string) => {
        return await api.get(url)
    }

    const create = async (url: string, data: any, options = {}) => {
        if (Object.keys(data).length > 0) {
            return await api.post(url, data, options)
        } else {
            return 'Invalid Data'
        }
    }

    const upload = async (url: string, data: any, options = {}) => {
        if (Object.keys(data).length > 0) {
            const formData = new FormData()

            for (const item in data) {
                if (typeof data[item] === 'object' && data[item] !== null) {
                    if (data[item].webkitRelativePath !== undefined) {
                        formData.append(item, data[item])
                    } else {
                        formData.append(item, JSON.stringify(data[item]))
                    }
                } else {
                    formData.append(item, data[item])
                }
            }

            return await api.post(url, formData, options)
        } else {
            return 'Invalid Data'
        }
    }

    nuxtApp.provide('api', {
        read,
        create,
        upload,
    })
})
