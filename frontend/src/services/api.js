import axios from "axios";

const api = axios.create({
  baseURL: "https://bptec.onrender.com/api",
  withCredentials: true,
});

export default api;
