import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // backend API
});

// Customers
export const getCustomers = () => API.get("/customers");
export const getCustomer = (id) => API.get(/customers/${id});
export const createCustomer = (data) => API.post("/customers", data);
export const updateCustomer = (id, data) => API.put(/customers/${id}, data);
export const deleteCustomer = (id) => API.delete(/customers/${id});

// Addresses
export const getAddresses = () => API.get("/addresses");
export const createAddress = (data) => API.post("/addresses", data);

export default API;