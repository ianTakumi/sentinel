import axios from "axios";

const axiosInstance = axios.create({
  // baseURL: "https://sentinel-wfu0.onrender.com/api",
  baseURL: "http://localhost:5000/api", // Use your actual backend URL here
  timeout: 20000,
  headers: {
    "Content-Type": "application/json",
  },
});

// const axiosInstance = axios.create({
//   baseURL: "http://localhost:5000/api",
//   timeout: 20000,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

axiosInstance.interceptors.request.use(
  (config) => {
    // Add auth token from local storage if available
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // console.error("Axios error:", error);
    return Promise.reject(error);
  }
);

export default axiosInstance;
