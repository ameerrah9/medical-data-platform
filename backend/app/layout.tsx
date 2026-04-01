import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Medical Data Platform API',
  description: 'Next.js backend for medical data platform',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en'>
      <body>
        <main>
          <h1>Medical Data Platform Backend API</h1>
          <p>RESTful API for medical data management and FHIR integration</p>

          <section>
            <h2>Available Endpoints</h2>
            <ul>
              <li>
                <strong>GET /api/health</strong> - Health check endpoint
              </li>
              <li>
                <strong>GET /api/patients</strong> - Get all patients
              </li>
              <li>
                <strong>POST /api/patients</strong> - Create a new patient
              </li>
              <li>
                <strong>GET /api/patients/:id</strong> - Get a specific patient
              </li>

              <li>
                <strong>GET /api/invoices</strong> - Get all invoices
              </li>
              <li>
                <strong>POST /api/invoices</strong> - Create a new invoice
              </li>
              <li>
                <strong>GET /api/invoices/:id</strong> - Get a specific invoice
              </li>

              <li>
                <strong>GET /api/claims</strong> - Get all claims
              </li>
              <li>
                <strong>POST /api/claims</strong> - Create a new claim
              </li>
              <li>
                <strong>GET /api/claims/:id</strong> - Get a specific claim
              </li>

              <li>
                <strong>GET /api/medical-records</strong> - Get all medical
                records
              </li>
              <li>
                <strong>POST /api/medical-records</strong> - Create a new
                medical record
              </li>
              <li>
                <strong>GET /api/medical-records/:id</strong> - Get a specific
                medical record
              </li>
            </ul>
          </section>

          <section>
            <h2>Features</h2>
            <ul>
              <li>Patient data management</li>
              <li>Medical invoice processing</li>
              <li>Insurance claim management</li>
              <li>Medical records retrieval</li>
              <li>FHIR server integration</li>
              <li>CMS API integration support</li>
              <li>IQVIA RWD platform support</li>
            </ul>
          </section>

          <section>
            <h2>Documentation</h2>
            <p>Frontend running on: http://localhost:5173</p>
            <p>Backend API running on: http://localhost:3000</p>
          </section>
        </main>
        {children}
      </body>
    </html>
  );
}
