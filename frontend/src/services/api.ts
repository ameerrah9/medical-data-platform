import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const medicalDataService = {
  // Patient endpoints
  getPatients() {
    return apiClient.get('/patients');
  },
  getPatient(id: string) {
    return apiClient.get(`/patients/${id}`);
  },

  // Invoice/Bill endpoints
  getInvoices() {
    return apiClient.get('/invoices');
  },
  getInvoice(id: string) {
    return apiClient.get(`/invoices/${id}`);
  },

  // Medical records endpoints
  getMedicalRecords() {
    return apiClient.get('/medical-records');
  },
  getMedicalRecord(id: string) {
    return apiClient.get(`/medical-records/${id}`);
  },

  // Claims endpoints
  getClaims() {
    return apiClient.get('/claims');
  },
  getClaim(id: string) {
    return apiClient.get(`/claims/${id}`);
  },
};

export default apiClient;
