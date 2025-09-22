import axios from "axios";

const API_BASE = "https://fakestoreapi.com";

export const fetchProductsApi = async () => {
    const response = await axios.get(`${API_BASE}/products`);
    return response.data;
};