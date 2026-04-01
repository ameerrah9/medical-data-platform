import { NextRequest, NextResponse } from 'next/server';
import { mockPatients } from '@/lib/mockData';
import fhirClient from '@/lib/medicalApiClient';

export async function GET(
  request: NextRequest,
  { params }: { params: { id?: string } },
) {
  try {
    const { id } = params;

    if (id) {
      // Get a specific patient
      const patient = mockPatients.find((p) => p.id === id);

      if (!patient) {
        return NextResponse.json(
          { error: 'Patient not found' },
          { status: 404 },
        );
      }

      // Optionally fetch additional data from FHIR server
      try {
        const fhirData = await fhirClient.getPatientFromFHIR(id);
        if (fhirData) {
          return NextResponse.json({
            ...patient,
            fhirData,
          });
        }
      } catch (error) {
        console.warn('FHIR server not available, returning mock data');
      }

      return NextResponse.json(patient);
    }

    // Get all patients
    return NextResponse.json(mockPatients);
  } catch (error) {
    console.error('Error in GET /api/patients:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    // Validate required fields
    if (!data.name || !data.dateOfBirth) {
      return NextResponse.json(
        { error: 'Missing required fields: name, dateOfBirth' },
        { status: 400 },
      );
    }

    // Create new patient
    const newPatient = {
      id: `P-${Date.now()}`,
      ...data,
      status: data.status || 'Active',
    };

    // In production, this would be saved to a database
    return NextResponse.json(newPatient, { status: 201 });
  } catch (error) {
    console.error('Error in POST /api/patients:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 },
    );
  }
}
