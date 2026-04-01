# Medical Data Platform - Quick Start Guide

## Overview

This is a full-stack medical data application with:

- **Frontend**: Vue.js 3 with TypeScript, Vite, and Vue Router
- **Backend**: Next.js with TypeScript and FHIR/medical API support

## Installation & Running

### 1. Install Dependencies

**Frontend:**

```bash
cd frontend
npm install
```

**Backend:**

```bash
cd backend
npm install
```

### 2. Run Development Servers

**Frontend (Terminal 1):**

```bash
cd frontend
npm run dev
```

→ Opens at `http://localhost:5173`

**Backend (Terminal 2):**

```bash
cd backend
npm run dev
```

→ Runs at `http://localhost:3000`

## Access the Application

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3000
- **API Status**: http://localhost:3000/api/health

## Features

### Frontend Pages

1. **Dashboard** (`/`) - Overview with key metrics and recent data
2. **Invoices** (`/invoices`) - Medical invoice management
3. **Patient Bills** (`/bills`) - Detailed patient billing information
4. **Patient Data** (`/patients`) - Patient directory

### Navigation

- Sticky navbar with brand
- Hamburger menu (mobile responsive)
- Quick links to all pages
- Active page highlighting

### Tables

- Searchable and filterable
- Responsive design
- Status badges
- Financial data display

### Backend API

- RESTful endpoints for patients, invoices, claims, medical records
- Mock data for development
- FHIR client ready for real medical API integration
- Health check endpoint

## Configuration

### Frontend

- Proxy API calls to backend at `/api`
- Environment: Vite configuration in `vite.config.ts`

### Backend

- Environment variables in `.env.local`
- FHIR Server URL configurable
- Medical API keys placeholders included
- Mock data fallback when APIs unavailable

## Build For Production

**Frontend:**

```bash
cd frontend
npm run build
```

Output in `dist/` folder

**Backend:**

```bash
cd backend
npm run build
npm start
```

## Next Steps

1. **Install dependencies** for both frontend and backend
2. **Run development servers** in separate terminals
3. **Test the application** at http://localhost:5173
4. **Integration with real medical APIs**:
   - Configure FHIR server URL in `.env.local`
   - Add medical API keys
   - Update data fetching logic from mock to real APIs

## Project Structure

```
medical-data-platform/
├── frontend/              # Vue.js application
│   ├── src/
│   │   ├── components/    # Navbar component
│   │   ├── pages/         # Dashboard, Invoices, Bills, Patients
│   │   ├── router/        # Vue Router setup
│   │   ├── services/      # API client
│   │   └── style.css      # Global styles
│   └── vite.config.ts
│
└── backend/               # Next.js application
    ├── app/api/           # API routes
    ├── lib/               # Utilities & API clients
    └── .env.local         # Environment config
```

## Common Issues

**CORS Issues?**

- Make sure backend is running on port 3000
- Frontend in `vite.config.ts` proxies to `http://localhost:3000`

**Port Already in Use?**

```bash
# Frontend default: 5173
# Backend default: 3000
# Change in respective config files if needed
```

**API Not Responding?**

- Check both servers are running
- Verify ports in configuration
- Check browser console for errors

## Additional Notes

- Mock data is loaded automatically when real APIs aren't available
- Database integration can be added later
- User authentication can be implemented as needed
- Real medical API keys should be stored securely in environment variables
