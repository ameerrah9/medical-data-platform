import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  return NextResponse.json({
    status: 'ok',
    message: 'Medical Data Platform Backend is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    endpoints: {
      patients: '/api/patients',
      invoices: '/api/invoices',
      claims: '/api/claims',
      medicalRecords: '/api/medical-records',
    },
  });
}
