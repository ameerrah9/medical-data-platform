<template>
  <div class="page-container">
    <div class="page-header">
      <h1>Medical Invoices</h1>
      <p>View and manage all medical invoices</p>
    </div>

    <div class="controls">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search invoices..."
        class="search-input"
      />
      <select v-model="statusFilter" class="status-filter">
        <option value="">All Status</option>
        <option value="Paid">Paid</option>
        <option value="Pending">Pending</option>
        <option value="Overdue">Overdue</option>
      </select>
    </div>

    <div class="table-container">
      <table v-if="filteredInvoices.length > 0">
        <thead>
          <tr>
            <th>Invoice ID</th>
            <th>Patient Name</th>
            <th>Service Type</th>
            <th>Amount</th>
            <th>Invoice Date</th>
            <th>Due Date</th>
            <th>Status</th>
            <th>Payer</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="invoice in filteredInvoices" :key="invoice.id">
            <td class="invoice-id">{{ invoice.id }}</td>
            <td>{{ invoice.patientName }}</td>
            <td>{{ invoice.serviceType }}</td>
            <td class="amount">${{ invoice.amount.toFixed(2) }}</td>
            <td>{{ new Date(invoice.invoiceDate).toLocaleDateString() }}</td>
            <td>{{ new Date(invoice.dueDate).toLocaleDateString() }}</td>
            <td>
              <span class="status-badge" :class="invoice.status.toLowerCase()">
                {{ invoice.status }}
              </span>
            </td>
            <td>{{ invoice.payer }}</td>
          </tr>
        </tbody>
      </table>
      <div v-else class="no-data">
        <p>No invoices found</p>
      </div>
    </div>

    <div class="table-summary">
      <p>
        Total Invoices: <strong>{{ filteredInvoices.length }}</strong>
      </p>
      <p>
        Total Amount: <strong>${{ totalAmount.toFixed(2) }}</strong>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { medicalDataService } from '../services/api';

const invoices = ref<any[]>([]);
const searchQuery = ref('');
const statusFilter = ref('');
const loading = ref(true);

const filteredInvoices = computed(() => {
  return invoices.value.filter((invoice) => {
    const matchesSearch =
      invoice.id.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      invoice.patientName
        .toLowerCase()
        .includes(searchQuery.value.toLowerCase());
    const matchesStatus =
      !statusFilter.value || invoice.status === statusFilter.value;
    return matchesSearch && matchesStatus;
  });
});

const totalAmount = computed(() => {
  return filteredInvoices.value.reduce((sum, inv) => sum + inv.amount, 0);
});

onMounted(async () => {
  try {
    const response = await medicalDataService.getInvoices();
    invoices.value = response.data || [];
  } catch (error) {
    console.error('Error loading invoices:', error);
    loadMockInvoices();
  } finally {
    loading.value = false;
  }
});

const loadMockInvoices = () => {
  invoices.value = [
    {
      id: 'INV-2026-001',
      patientName: 'John Doe',
      serviceType: 'Emergency Room',
      amount: 1500.0,
      invoiceDate: '2026-03-20',
      dueDate: '2026-04-20',
      status: 'Paid',
      payer: 'Medicare',
    },
    {
      id: 'INV-2026-002',
      patientName: 'Jane Smith',
      serviceType: 'Surgery',
      amount: 5000.0,
      invoiceDate: '2026-03-21',
      dueDate: '2026-04-21',
      status: 'Pending',
      payer: 'Blue Cross',
    },
    {
      id: 'INV-2026-003',
      patientName: 'Bob Johnson',
      serviceType: 'Consultation',
      amount: 300.0,
      invoiceDate: '2026-03-22',
      dueDate: '2026-04-22',
      status: 'Overdue',
      payer: 'Aetna',
    },
    {
      id: 'INV-2026-004',
      patientName: 'Alice Williams',
      serviceType: 'X-Ray',
      amount: 450.0,
      invoiceDate: '2026-03-23',
      dueDate: '2026-04-23',
      status: 'Paid',
      payer: 'UnitedHealth',
    },
    {
      id: 'INV-2026-005',
      patientName: 'Charlie Brown',
      serviceType: 'Lab Work',
      amount: 200.0,
      invoiceDate: '2026-03-24',
      dueDate: '2026-04-24',
      status: 'Pending',
      payer: 'Medicaid',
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

.invoice-id {
  font-weight: 600;
  color: var(--primary-color);
}

.amount {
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

.status-badge.overdue {
  background-color: #f8d7da;
  color: #721c24;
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
}
</style>
