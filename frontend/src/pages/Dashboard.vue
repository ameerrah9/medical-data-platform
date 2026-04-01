<template>
  <div class="dashboard">
    <div class="dashboard-header">
      <h1>Medical Data Dashboard</h1>
      <p>Welcome to the Medical Data Platform</p>
    </div>

    <div class="dashboard-stats">
      <div class="stat-card">
        <div class="stat-icon">👥</div>
        <div class="stat-content">
          <h3>Total Patients</h3>
          <p class="stat-number">{{ patients.length }}</p>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon">📄</div>
        <div class="stat-content">
          <h3>Total Invoices</h3>
          <p class="stat-number">{{ invoices.length }}</p>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon">💰</div>
        <div class="stat-content">
          <h3>Pending Bills</h3>
          <p class="stat-number">{{ pendingBills }}</p>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon">📊</div>
        <div class="stat-content">
          <h3>Total Revenue</h3>
          <p class="stat-number">${{ totalRevenue.toFixed(2) }}</p>
        </div>
      </div>
    </div>

    <div class="dashboard-content">
      <div class="dashboard-section">
        <h2>Recent Invoices</h2>
        <table v-if="invoices.length > 0">
          <thead>
            <tr>
              <th>Invoice ID</th>
              <th>Patient</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="invoice in invoices.slice(0, 5)" :key="invoice.id">
              <td>{{ invoice.id }}</td>
              <td>{{ invoice.patientName }}</td>
              <td>${{ invoice.amount }}</td>
              <td>{{ new Date(invoice.date).toLocaleDateString() }}</td>
              <td>
                <span
                  class="status-badge"
                  :class="invoice.status.toLowerCase()"
                >
                  {{ invoice.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
        <p v-else class="loading">Loading invoices...</p>
      </div>

      <div class="dashboard-section">
        <h2>Recent Patient Bills</h2>
        <table v-if="bills.length > 0">
          <thead>
            <tr>
              <th>Bill ID</th>
              <th>Patient</th>
              <th>Description</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="bill in bills.slice(0, 5)" :key="bill.id">
              <td>{{ bill.id }}</td>
              <td>{{ bill.patientName }}</td>
              <td>{{ bill.description }}</td>
              <td>${{ bill.amount }}</td>
              <td>
                <span class="status-badge" :class="bill.status.toLowerCase()">
                  {{ bill.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
        <p v-else class="loading">Loading bills...</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { medicalDataService } from '../services/api';

const patients = ref<any[]>([]);
const invoices = ref<any[]>([]);
const bills = ref<any[]>([]);
const loading = ref(true);

const pendingBills = computed(() => {
  return bills.value.filter((b) => b.status === 'Pending').length;
});

const totalRevenue = computed(() => {
  return invoices.value.reduce((sum, inv) => sum + (inv.amount || 0), 0);
});

onMounted(async () => {
  try {
    const [patientsRes, invoicesRes, billsRes] = await Promise.all([
      medicalDataService.getPatients(),
      medicalDataService.getInvoices(),
      medicalDataService.getClaims(),
    ]);

    patients.value = patientsRes.data || [];
    invoices.value = invoicesRes.data || [];
    bills.value = billsRes.data || [];
  } catch (error) {
    console.error('Error loading dashboard data:', error);
    // Load mock data for demo purposes
    loadMockData();
  } finally {
    loading.value = false;
  }
});

const loadMockData = () => {
  patients.value = [
    { id: 'P001', name: 'John Doe', email: 'john@example.com' },
    { id: 'P002', name: 'Jane Smith', email: 'jane@example.com' },
    { id: 'P003', name: 'Bob Johnson', email: 'bob@example.com' },
  ];

  invoices.value = [
    {
      id: 'INV001',
      patientName: 'John Doe',
      amount: 1500,
      date: '2026-03-20',
      status: 'Paid',
    },
    {
      id: 'INV002',
      patientName: 'Jane Smith',
      amount: 2000,
      date: '2026-03-21',
      status: 'Pending',
    },
    {
      id: 'INV003',
      patientName: 'Bob Johnson',
      amount: 1200,
      date: '2026-03-22',
      status: 'Paid',
    },
  ];

  bills.value = [
    {
      id: 'BILL001',
      patientName: 'John Doe',
      description: 'Emergency Room',
      amount: 1500,
      status: 'Paid',
    },
    {
      id: 'BILL002',
      patientName: 'Jane Smith',
      description: 'Surgery',
      amount: 5000,
      status: 'Pending',
    },
    {
      id: 'BILL003',
      patientName: 'Bob Johnson',
      description: 'Consultation',
      amount: 300,
      status: 'Paid',
    },
  ];
};
</script>

<style scoped>
.dashboard {
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

.dashboard-header {
  margin-bottom: 2rem;
}

.dashboard-header h1 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  color: var(--text-dark);
}

.dashboard-header p {
  font-size: 1.1rem;
  color: var(--text-light);
}

.dashboard-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.stat-card {
  background: white;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  padding: 1.5rem;
  display: flex;
  gap: 1rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.stat-icon {
  font-size: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-content h3 {
  margin: 0;
  font-size: 0.9rem;
  color: var(--text-light);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.stat-number {
  margin: 0.5rem 0 0 0;
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--primary-color);
}

.dashboard-content {
  display: grid;
  gap: 2rem;
}

.dashboard-section {
  background: white;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.dashboard-section h2 {
  margin: 0 0 1rem 0;
  font-size: 1.3rem;
  color: var(--text-dark);
}

table {
  width: 100%;
  border-collapse: collapse;
}

thead {
  background-color: var(--secondary-color);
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

.status-badge.overdue {
  background-color: #f8d7da;
  color: #721c24;
}

.loading {
  text-align: center;
  color: var(--text-light);
  font-size: 0.95rem;
}
</style>
