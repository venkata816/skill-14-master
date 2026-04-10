import axios from 'axios';

const API_BASE = 'http://localhost:8080/api';

export const registerUser = (data) => axios.post(`${API_BASE}/auth/register`, data);
export const loginUser = (data) => axios.post(`${API_BASE}/auth/login`, data);
export const getUserById = (id) => axios.get(`${API_BASE}/users/${id}`);
