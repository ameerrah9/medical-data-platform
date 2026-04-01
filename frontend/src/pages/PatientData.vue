<template>
  <div class="page-container">
    <div class="page-header">
      <h1>Patient Data</h1>
      <p>Comprehensive patient information and medical history</p>
    </div>

    <div class="controls">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search by patient name or ID..."
        class="search-input"
      />
      <select v-model="sortBy" class="sort-select">
        <option value="name">Sort by Name</option>
        <option value="id">Sort by ID</option>
        <option value="age">Sort by Age</option>
      </select>
    </div>

    <div class="table-container">
      <table v-if="filteredPatients.length > 0">
        <thead>
          <tr>
            <th>Patient ID</th>
            <th>Name</th>
            <th>Date of Birth</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Contact</th>
            <th>Email</th>
            <th>Insurance</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="patient in filteredPatients" :key="patient.id">
            <td class="patient-id">{{ patient.id }}</td>
            <td class="patient-name">{{ patient.name }}</td>
            <td>{{ new Date(patient.dateOfBirth).toLocaleDateString() }}</td>
            <td>{{ calculateAge(patient.dateOfBirth) }}</td>
            <td>{{ patient.gender }}</td>
            <td>{{ patient.phone }}</td>
            <td>{{ patient.email }}</td>
            <td>{{ patient.insurance }}</td>
            <td>
              <span class="status-badge" :class="patient.status.toLowerCase()">
                {{ patient.status }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
      <div v-else class="no-data">
        <p>No patients found</p>
      </div>
    </div>

    <div class="table-summary">
      <p>
        Total Patients: <strong>{{ filteredPatients.length }}</strong>
      </p>
      <p>
        Active Patients: <strong>{{ activePatients }}</strong>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { medicalDataService } from '../services/api';

interface Patient {
  id: string;
  name: string;
  dateOfBirth: string;
  gender: string;
  phone: string;
  email: string;
  insurance: string;
  status: string;
}

const patients = ref<Patient[]>([]);
const searchQuery = ref('');
const sortBy = ref('name');
const loading = ref(true);

const calculateAge = (dateOfBirth: string): number => {
  const today = new Date();
  const birthDate = new Date(dateOfBirth);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }
  return age;
};

const filteredPatients = computed(() => {
  let filtered = patients.value.filter((patient) => {
    return (
      patient.id.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      patient.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    );
  });

  // Sort the filtered results
  if (sortBy.value === 'name') {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy.value === 'id') {
    filtered.sort((a, b) => a.id.localeCompare(b.id));
  } else if (sortBy.value === 'age') {
    filtered.sort(
      (a, b) => calculateAge(b.dateOfBirth) - calculateAge(a.dateOfBirth),
    );
  }

  return filtered;
});

const activePatients = computed(() => {
  return filteredPatients.value.filter((p) => p.status === 'Active').length;
});

onMounted(async () => {
  try {
    const response = await medicalDataService.getPatients();
    patients.value = response.data || [];
  } catch (error) {
    console.error('Error loading patients:', error);
    loadMockPatients();
  } finally {
    loading.value = false;
  }
});

const loadMockPatients = () => {
  patients.value = [
    {
      id: 'P-2026-001',
      name: 'John Doe',
      dateOfBirth: '1965-03-15',
      gender: 'Male',
      phone: '(555) 123-4567',
      email: 'john.doe@example.com',
      insurance: 'Medicare',
      status: 'Active',
    },
    {
      id: 'P-2026-002',
      name: 'Jane Smith',
      dateOfBirth: '1978-07-22',
      gender: 'Female',
      phone: '(555) 234-5678',
      email: 'jane.smith@example.com',
      insurance: 'Blue Cross',
      status: 'Active',
    },
    {
      id: 'P-2026-003',
      name: 'Bob Johnson',
      dateOfBirth: '1955-11-10',
      gender: 'Male',
      phone: '(555) 345-6789',
      email: 'bob.johnson@example.com',
      insurance: 'Aetna',
      status: 'Active',
    },
    {
      id: 'P-2026-004',
      name: 'Alice Williams',
      dateOfBirth: '1992-05-18',
      gender: 'Female',
      phone: '(555) 456-7890',
      email: 'alice.williams@example.com',
      insurance: 'UnitedHealth',
      status: 'Active',
    },
    {
      id: 'P-2026-005',
      name: 'Charlie Brown',
      dateOfBirth: '1988-09-25',
      gender: 'Male',
      phone: '(555) 567-8901',
      email: 'charlie.brown@example.com',
      insurance: 'Medicaid',
      status: 'Active',
    },
    {
      id: 'P-2026-006',
      name: 'Diana Miller',
      dateOfBirth: '1970-01-30',
      gender: 'Female',
      phone: '(555) 678-9012',
      email: 'diana.miller@example.com',
      insurance: 'Cigna',
      status: 'Inactive',
    },
  ];
};
</script>

<style scoped>
.page-container {
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: 2rem;
}

.page-header h1 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  color: var(--text-dark);
}

.page-header p {
  font-size: 1.1rem;
  color: var(--text-light);
}

.controls {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}

.search-input,
.sort-select {
  padding: 10px 12px;
  border: 1px solid var(--border-color);
  border-radius: 4px;
  font-size: 0.95rem;
  flex: 1;
  min-width: 200px;
}

.search-input:focus,
.sort-select:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(0, 102, 204, 0.1);
}

.table-container {
  background: white;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  overflow: auto;
  margin-bottom: 1.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

table {
  width: 100%;
  border-collapse: collapse;
}

thead {
  background-color: var(--secondary-color);
  position: sticky;
  top: 0;
}

th,
td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid var(--border-color);
}

th {
  font-weight: 600;
  color: var(--text-dark);
}

tbody tr:hover {
  background-color: #f9f9f9;
}

.patient-id {
  font-weight: 600;
  color: var(--primary-color);
}

.patient-name {
  font-weight: 500;
}

.status-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
}

.status-badge.active {
  background-color: #d4edda;
  color: #155724;
}

.status-badge.inactive {
  background-color: #e2e3e5;
  color: #383d41;
}

.no-data {
  padding: 2rem;
  text-align: center;
  color: var(--text-light);
}

.table-summary {
  display: flex;
  gap: 2rem;
  background: white;
  padding: 1rem;
  border: 1px solid var(--border-color);
  border-radius: 4px;
  flex-wrap: wrap;
}

.table-summary p {
  margin: 0;
  font-size: 0.95rem;
}

.table-summary strong {
  color: var(--primary-color);
}

@media (max-width: 768px) {
  .page-container {
    padding: 1rem;
  }

  .page-header h1 {
    font-size: 1.8rem;
  }

  .controls {
    flex-direction: column;
  }

  .search-input,
  .sort-select {
    width: 100%;
  }

  th,
  td {
    padding: 8px;
    font-size: 0.9rem;
  }

  table {
    font-size: 0.85rem;
  }

  .table-summary {
    flex-direction: column;
    gap: 0.5rem;
  }
}
</style>
