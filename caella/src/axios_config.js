// axios_config.js
import axios from "axios";

// create a reusable axios instance with base URL
const api = axios.create({
    baseURL: "https://fakestoreapi.com"
});

export default api;