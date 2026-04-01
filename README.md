# Medical Data Platform

A comprehensive medical data management system with Vue.js frontend and Next.js backend.

## Project Structure

```
medical-data-platform/
├── frontend/              # Vue.js application
│   ├── src/
│   │   ├── components/    # Vue components (Navbar, etc.)
│   │   ├── pages/         # Page components (Dashboard, Invoices, Bills, Patients)
│   │   ├── router/        # Vue Router configuration
│   │   ├── services/      # API service clients
│   │   ├── App.vue        # Root component
│   │   ├── main.ts        # Entry point
│   │   └── style.css      # Global styles
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts     # Vite configuration
│   └── tsconfig.json
│
└── backend/               # Next.js application
    ├── app/
    │   ├── api/
    │   │   ├── patients/           # Patient management endpoints
    │   │   ├── invoices/           # Invoice endpoints
    │   │   ├── claims/             # Insurance claim endpoints
    │   │   ├── medical-records/    # Medical records endpoints
    │   │   └── health/             # Health check endpoint
    │   ├── layout.tsx
    │   └── page.tsx
    ├── lib/
    │   ├── medicalApiClient.ts     # FHIR API client
    │   └── mockData.ts             # Mock data for development
    ├── package.json
    ├── next.config.js
    ├── tsconfig.json
    └── .env.local
```

## Features

### Frontend (Vue.js)

- **Dashboard**: Overview of all medical data with key metrics
- **Invoices Page**: List and manage medical invoices with search/filter
- **Patient Bills Page**: Detailed billing information with insurance coverage breakdown
- **Patient Data Page**: Comprehensive patient directory with sorting
- **Responsive Navbar**: Sticky navigation with hamburger menu for mobile
- **Data Tables**: Interactive tables with patient and financial data
- **Mobile Responsive**: Fully responsive design for all screen sizes

### Backend (Next.js)

- **RESTful API**: Multiple endpoints for patients, invoices, claims, and medical records
- **FHIR Integration**: Support for Fast Healthcare Interoperability Resources standard
- **Medical API Support**:
  - IQVIA RWD Platform integration
  - CMS (Center for Medicare & Medicaid Services) API support
  - FHIR-compliant server integration
- **Mock Data**: Development-ready mock data for all endpoints
- **TypeScript**: Full TypeScript support for type safety
- **CORS Support**: Configured for frontend communication

## Getting Started

### Prerequisites

- Node.js 20+
- npm or yarn

### Frontend Setup

```bash
cd medical-data-platform/frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173`

### Backend Setup

```bash
cd medical-data-platform/backend
npm install
npm run dev
```

The backend API will be available at `http://localhost:3000`

## API Endpoints

### Patients

- `GET /api/patients` - Get all patients
- `POST /api/patients` - Create a new patient
- `GET/api/patients/:id` - Get patient details

### Invoices

- `GET /api/invoices` - Get all invoices
- `POST /api/invoices` - Create a new invoice
- `GET /api/invoices/:id` - Get invoice details
- `GET /api/invoices?patientId=:id` - Get invoices for a specific patient

### Claims

- `GET /api/claims` - Get all claims
- `POST /api/claims` - Create a new claim
- `GET /api/claims/:id` - Get claim details
- `GET /api/claims?patientId=:id` - Get claims for a specific patient

### Medical Records

- `GET /api/medical-records` - Get all medical records
- `POST /api/medical-records` - Create a new medical record
- `GET /api/medical-records/:id` - Get medical record details
- `GET /api/medical-records?patientId=:id` - Get records for a specific patient

### Health Check

- `GET /api/health` - Backend health status

## Medical API Integration

The backend supports integration with real medical APIs:

1. **FHIR Server** - Standard healthcare data format
   - Patient retrieval
   - Encounter records
   - Lab observations
   - Medications
   - Conditions

2. **CMS API** - Center for Medicare & Medicaid Services data

3. **IQVIA RWD** - Real-world data platform

Configure these in `.env.local` with appropriate API keys and endpoints.

## Development

### Frontend Technologies

- Vue 3 with Composition API
- TypeScript
- Vite build tool
- Vue Router for navigation
- Axios for HTTP requests
- Responsive CSS Grid/Flexbox

### Backend Technologies

- Next.js 14
- TypeScript
- RESTful API design
- FHIR client library ready
- CORS middleware

## Build & Deployment

### Frontend Build

```bash
cd frontend
npm run build
```

### Backend Build

```bash
cd backend
npm run build
npm start
```

## Data Format

### Patient Data

```json
{
  "id": "P-2026-001",
  "name": "John Doe",
  "dateOfBirth": "1965-03-15",
  "gender": "Male",
  "phone": "(555) 123-4567",
  "email": "john@example.com",
  "insurance": "Medicare",
  "status": "Active"
}
```

### Invoice Data

```json
{
  "id": "INV-2026-001",
  "patientId": "P-2026-001",
  "patientName": "John Doe",
  "serviceType": "Emergency Room",
  "amount": 1500.0,
  "invoiceDate": "2026-03-20",
  "dueDate": "2026-04-20",
  "status": "Paid",
  "payer": "Medicare"
}
```

## Notes

- Mock data is included for development and demonstration
- Production deployment requires database configuration
- Medical API keys should be stored securely in environment variables
- FHIR server URL should be configured based on your provider
- Frontend and backend should be on the same or CORS-enabled domains

## Future Enhancements

- Database integration (PostgreSQL, MongoDB)
- Advanced analytics dashboard
- User authentication and authorization
- PDF report generation
- Real-time notifications
- Payment processing integration
- Electronic health records (EHR) integration
- Appointment scheduling system
- Prescription management
