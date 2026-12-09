import axios from "axios";

const API = axios.create({
  baseURL: "https://reca-ai-backend.onrender.com",
});

export default API;
