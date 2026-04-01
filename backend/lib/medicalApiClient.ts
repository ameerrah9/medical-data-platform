import axios, { AxiosInstance } from 'axios';

interface MedicalAPIConfig {
  apiKey?: string;
  baseURL: string;
  timeout?: number;
}

class MedicalAPIClient {
  private client: AxiosInstance;

  constructor(config: MedicalAPIConfig) {
    this.client = axios.create({
      baseURL: config.baseURL,
      timeout: config.timeout || 10000,
      headers: {
        'Content-Type': 'application/json',
        ...(config.apiKey && { Authorization: `Bearer ${config.apiKey}` }),
      },
    });
  }

  // FHIR Patient data retrieval
  async getPatientFromFHIR(patientId: string) {
    try {
      const response = await this.client.get(`/Patient/${patientId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching patient from FHIR:', error);
      return null;
    }
  }

  // FHIR Encounter data (medical records)
  async getEncounters(patientId: string) {
    try {
      const response = await this.client.get(`/Encounter?patient=${patientId}`);
      return response.data.entry || [];
    } catch (error) {
      console.error('Error fetching encounters:', error);
      return [];
    }
  }

  // FHIR Claim data
  async getClaims(patientId?: string) {
    try {
      const query = patientId ? `?patient=${patientId}` : '';
      const response = await this.client.get(`/Claim${query}`);
      return response.data.entry || [];
    } catch (error) {
      console.error('Error fetching claims:', error);
      return [];
    }
  }

  // FHIR Condition data
  async getConditions(patientId: string) {
    try {
      const response = await this.client.get(`/Condition?patient=${patientId}`);
      return response.data.entry || [];
    } catch (error) {
      console.error('Error fetching conditions:', error);
      return [];
    }
  }

  // FHIR Observation data (lab results, vital signs)
  async getObservations(patientId: string) {
    try {
      const response = await this.client.get(
        `/Observation?subject=${patientId}`,
      );
      return response.data.entry || [];
    } catch (error) {
      console.error('Error fetching observations:', error);
      return [];
    }
  }

  // FHIR Medication data
  async getMedications(patientId: string) {
    try {
      const response = await this.client.get(
        `/MedicationRequest?subject=${patientId}`,
      );
      return response.data.entry || [];
    } catch (error) {
      console.error('Error fetching medications:', error);
      return [];
    }
  }
}

// Initialize FHIR client with default public FHIR server
const fhirClient = new MedicalAPIClient({
  baseURL: process.env.FHIR_SERVER_URL || 'https://fhir.example.com',
  apiKey: process.env.FHIR_SERVER_TOKEN,
});

export default fhirClient;
