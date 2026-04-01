import { NextRequest, NextResponse } from 'next/server';
import { mockMedicalRecords } from '@/lib/mockData';
import fhirClient from '@/lib/medicalApiClient';

export async function GET(
  request: NextRequest,
  { params }: { params: { id?: string } },
) {
  try {
    const { id } = params;
    const { searchParams } = new URL(request.url);
    const patientId = searchParams.get('patientId');
    const recordType = searchParams.get('recordType');

    if (id) {
      // Get a specific medical record
      const record = mockMedicalRecords.find((r) => r.id === id);
      if (!record) {
        return NextResponse.json(
          { error: 'Medical record not found' },
          { status: 404 },
        );
      }
      return NextResponse.json(record);
    }

    let records = [...mockMedicalRecords];

    if (patientId) {
      records = records.filter((r) => r.patientId === patientId);

      // Try to fetch additional data from FHIR server
      try {
        const encounters = await fhirClient.getEncounters(patientId);
        const observations = await fhirClient.getObservations(patientId);
        const medications = await fhirClient.getMedications(patientId);
        const conditions = await fhirClient.getConditions(patientId);

        return NextResponse.json({
          mockRecords: records,
          fhirData: {
            encounters,
            observations,
            medications,
            conditions,
          },
        });
      } catch (error) {
        console.warn('FHIR server not available, returning mock data');
      }
    }

    if (recordType) {
      records = records.filter((r) => r.recordType === recordType);
    }

    return NextResponse.json(records);
  } catch (error) {
    console.error('Error in GET /api/medical-records:', error);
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
    if (!data.patientId || !data.recordType || !data.description) {
      return NextResponse.json(
        {
          error: 'Missing required fields: patientId, recordType, description',
        },
        { status: 400 },
      );
    }

    // Create new medical record
    const newRecord = {
      id: `MR-${Date.now()}`,
      ...data,
      date: data.date || new Date().toISOString().split('T')[0],
    };

    // In production, this would be saved to a database
    return NextResponse.json(newRecord, { status: 201 });
  } catch (error) {
    console.error('Error in POST /api/medical-records:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 },
    );
  }
}
