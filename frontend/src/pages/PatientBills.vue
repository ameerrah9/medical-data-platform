<template>
  <div class="page-container">
    <div class="page-header">
      <h1>Patient Medical Bills</h1>
      <p>Detailed billing information for patient services</p>
    </div>

    <div class="controls">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search by patient name or bill ID..."
        class="search-input"
      />
      <select v-model="statusFilter" class="status-filter">
        <option value="">All Status</option>
        <option value="Paid">Paid</option>
        <option value="Pending">Pending</option>
        <option value="Partially Paid">Partially Paid</option>
      </select>
    </div>

    <div class="table-container">
      <table v-if="filteredBills.length > 0">
        <thead>
          <tr>
            <th>Bill ID</th>
            <th>Patient Name</th>
            <th>Date of Service</th>
            <th>Description</th>
            <th>Amount</th>
            <th>Insurance Coverage</th>
            <th>Patient Responsibility</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="bill in filteredBills" :key="bill.id">
            <td class="bill-id">{{ bill.id }}</td>
            <td>{{ bill.patientName }}</td>
            <td>{{ new Date(bill.serviceDate).toLocaleDateString() }}</td>
            <td>{{ bill.description }}</td>
            <td class="amount">${{ bill.amount.toFixed(2) }}</td>
            <td>${{ bill.insuranceCoverage.toFixed(2) }}</td>
            <td class="patient-resp">
              ${{ bill.patientResponsibility.toFixed(2) }}
            </td>
            <td>
              <span
                class="status-badge"
                :class="bill.status.toLowerCase().replace(' ', '-')"
              >
                {{ bill.status }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
      <div v-else class="no-data">
        <p>No bills found matching your search</p>
      </div>
    </div>

    <div class="table-summary">
      <p>
        Total Bills: <strong>{{ filteredBills.length }}</strong>
      </p>
      <p>
        Total Amount: <strong>${{ totalBillAmount.toFixed(2) }}</strong>
      </p>
      <p>
        Patient Responsibility:
        <strong>${{ totalPatientResponsibility.toFixed(2) }}</strong>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { medicalDataService } from '../services/api';

interface Bill {
  id: string;
  patientName: string;
  serviceDate: string;
  description: string;
  amount: number;
  insuranceCoverage: number;
  patientResponsibility: number;
  status: string;
}

const bills = ref<Bill[]>([]);
const searchQuery = ref('');
const statusFilter = ref('');
const loading = ref(true);

const filteredBills = computed(() => {
  return bills.value.filter((bill) => {
    const matchesSearch =
      bill.id.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      bill.patientName.toLowerCase().includes(searchQuery.value.toLowerCase());
    const matchesStatus =
      !statusFilter.value || bill.status === statusFilter.value;
    return matchesSearch && matchesStatus;
  });
});

const totalBillAmount = computed(() => {
  return filteredBills.value.reduce((sum, bill) => sum + bill.amount, 0);
});

const totalPatientResponsibility = computed(() => {
  return filteredBills.value.reduce(
    (sum, bill) => sum + bill.patientResponsibility,
    0,
  );
});

onMounted(async () => {
  try {
    const response = await medicalDataService.getClaims();
    bills.value = response.data || [];
  } catch (error) {
    console.error('Error loading bills:', error);
    loadMockBills();
  } finally {
    loading.value = false;
  }
});

const loadMockBills = () => {
  bills.value = [
    {
      id: 'BILL-2026-001',
      patientName: 'John Doe',
      serviceDate: '2026-03-15',
      description: 'Emergency Room - Chest Pain Evaluation',
      amount: 2500.0,
      insuranceCoverage: 1800.0,
      patientResponsibility: 700.0,
      status: 'Paid',
    },
    {
      id: 'BILL-2026-002',
      patientName: 'Jane Smith',
      serviceDate: '2026-03-10',
      description: 'Surgical Procedure - Appendectomy',
      amount: 8500.0,
      insuranceCoverage: 6800.0,
      patientResponsibility: 1700.0,
      status: 'Pending',
    },
    {
      id: 'BILL-2026-003',
      patientName: 'Bob Johnson',
      serviceDate: '2026-03-18',
      description: 'Physician Consultation - Initial Visit',
      amount: 350.0,
      insuranceCoverage: 280.0,
      patientResponsibility: 70.0,
      status: 'Paid',
    },
    {
      id: 'BILL-2026-004',
      patientName: 'Alice Williams',
      serviceDate: '2026-03-12',
      description: 'Diagnostic Imaging - CT Scan',
      amount: 1800.0,
      insuranceCoverage: 1440.0,
      patientResponsibility: 360.0,
      status: 'Partially Paid',
    },
    {
      id: 'BILL-2026-005',
      patientName: 'Charlie Brown',
      serviceDate: '2026-03-20',
      description: 'Laboratory Services - Comprehensive Panel',
      amount: 450.0,
      insuranceCoverage: 360.0,
      patientResponsibility: 90.0,
      status: 'Pending',
    },
    {
      id: 'BILL-2026-006',
      patientName: 'Diana Miller',
      serviceDate: '2026-03-08',
      description: 'Physical Therapy - 6 Sessions',
      amount: 1200.0,
      insuranceCoverage: 900.0,
      patientResponsibility: 300.0,
      status: 'Paid',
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
.status-filter {
  padding: 10px 12px;
  border: 1px solid var(--border-color);
  border-radius: 4px;
  font-size: 0.95rem;
  flex: 1;
  min-width: 200px;
}

.search-input:focus,
.status-filter:focus {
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

.bill-id {
  font-weight: 600;
  color: var(--primary-color);
}

.amount,
.patient-resp {
  font-weight: 600;
  color: var(--text-dark);
}

.status-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
}

.status-badge.paid {
  background-color: #d4edda;
  color: #155724;
}

.status-badge.pending {
  background-color: #fff3cd;
  color: #856404;
}

.status-badge.partially-paid {
  background-color: #cfe2ff;
  color: #084298;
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
  .status-filter {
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
