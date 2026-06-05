import {notificationController} from '@app/controllers/notificationController'
import {deleteToken, readLangues, readToken} from '@app/services/localStorage.service'
import axios from 'axios'

export const fileURL = import.meta.env.VITE_REACT_APP_BASE_URL_FILE

export const httpApi = axios.create({
    headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        "Access-Control-Allow-Methods": '*',
        'Access-Control-Allow-Credentials': 'true',
    },
    baseURL: import.meta.env.VITE_REACT_APP_BASE_URL,
    timeout: 60000,
})

httpApi.interceptors.request.use((config) => {
    config.headers = {
        ...config.headers,
        'Client-Language': readLangues() || 'vi',
        Authorization: `Bearer ${readToken()}`,
    }
    return config
})

httpApi.interceptors.response.use(
    (response) => {
        const method = response.config.method;
        const res = response?.data

        if (method !== 'get' && res?.response) {
            notificationController.success({
                message: localStorage.getItem('lng') === 'vi' ? "Thành công!" : "Success"
            })
        } else if (res?.error) {
            const {status, message} = res.error
            switch (status) {
                case 401:
                case 403:
                    setTimeout(() => {
                        deleteToken()
                        window.location.replace('/auth/login')
                    }, 1000)
                    break

                case 400:
                    if (message) {
                        notificationController.error({message})
                    }
                    break

                default:
                    notificationController.error({message})
                    break
            }
        }

        response.data = response.data.object || response.data
        return response
    },
    (error) => {
        const message = error?.data?.message
        const status = error?.response?.status

        if (error.response) {
            switch (status) {
                case 0:
                    if (message === 'Network Error') {
                        window.location.href = '/server-error'
                    }
                    break
                case 401:
                case 403:
                    deleteToken()
                    window.location.replace('/auth/login')
                    break
                default:
                    console.error(`Unhandled error status: ${status}`)
                    break
            }
        }

        notificationController.error({message})
        return error
    },
)
