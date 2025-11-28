import axios from "axios";
 
const API_BASE =
  import.meta.env.VITE_API_BASE || "http://localhost:5291/api/Tax";
 
export async function getAllTaxes() {
  return axios.get(`${API_BASE}/get-all`);
}
 
export async function getTaxById(id) {
  return axios.get(`${API_BASE}/get?id=${id}`);
}
 
export async function createTax(model) {
  return axios.post(`${API_BASE}/create`, model);
}
 
export async function updateTax(model) {
  return axios.put(`${API_BASE}/update`, model);
}
 
export async function deleteTax(id) {
  return axios.delete(`${API_BASE}/delete?id=${id}`);
}
 
 