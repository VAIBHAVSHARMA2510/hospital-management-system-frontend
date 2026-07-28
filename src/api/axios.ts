import axios from "axios";

const api = axios.create({
  baseURL: "http://10.153.244.54:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;