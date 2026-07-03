import axios from "axios"

const API_URL = "https://localhost:7168/api/products"

const productService = {

    getAll: () => {
        return axios.get(API_URL)
    },

    getById: (id) => {
        return axios.get(`${API_URL}/${id}`)
    },

    add: (product, token) => {
        return axios.post(
            API_URL,
            product,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        )
    },

    update: (id, product, token) => {
        return axios.put(
            `${API_URL}/${id}`,
            product,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        )
    },

    delete: (id, token) => {
        return axios.delete(
            `${API_URL}/${id}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        )
    }

}

export default productService