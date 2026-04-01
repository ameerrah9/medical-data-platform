import { createRouter, createWebHistory } from 'vue-router';
import Dashboard from '../pages/Dashboard.vue';
import InvoiceList from '../pages/InvoiceList.vue';
import PatientBills from '../pages/PatientBills.vue';
import PatientData from '../pages/PatientData.vue';

const routes = [
  {
    path: '/',
    name: 'Dashboard',
    component: Dashboard,
  },
  {
    path: '/invoices',
    name: 'Invoices',
    component: InvoiceList,
  },
  {
    path: '/bills',
    name: 'Bills',
    component: PatientBills,
  },
  {
    path: '/patients',
    name: 'Patients',
    component: PatientData,
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
