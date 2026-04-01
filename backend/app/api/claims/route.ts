import { NextRequest, NextResponse } from 'next/server';
import { mockClaims } from '@/lib/mockData';
import fhirClient from '@/lib/medicalApiClient';

export async function GET(
  request: NextRequest,
  { params }: { params: { id?: string } },
) {
  try {
    const { id } = params;
    const { searchParams } = new URL(request.url);
    const patientId = searchParams.get('patientId');
    const status = searchParams.get('status');

    if (id) {
      // Get a specific claim
      const claim = mockClaims.find((c) => c.id === id);
      if (!claim) {
        return NextResponse.json({ error: 'Claim not found' }, { status: 404 });
      }
      return NextResponse.json(claim);
    }

    let claims = [...mockClaims];

    if (patientId) {
      claims = claims.filter((c) => c.patientId === patientId);
    }

    if (status) {
      claims = claims.filter((c) => c.status === status);
    }

    // Optionally fetch from FHIR server
    if (!patientId && !status) {
      try {
        const fhirClaims = await fhirClient.getClaims();
        if (fhirClaims.length > 0) {
          return NextResponse.json(fhirClaims);
        }
      } catch (error) {
        console.warn('FHIR server not available, returning mock claims');
      }
    }

    return NextResponse.json(claims);
  } catch (error) {
    console.error('Error in GET /api/claims:', error);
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
    if (!data.patientId || !data.patientName || !data.amount) {
      return NextResponse.json(
        { error: 'Missing required fields: patientId, patientName, amount' },
        { status: 400 },
      );
    }

    // Create new claim
    const newClaim = {
      id: `BILL-${Date.now()}`,
      ...data,
      serviceDate: data.serviceDate || new Date().toISOString().split('T')[0],
      status: data.status || 'Pending',
    };

    // In production, this would be saved to a database
    return NextResponse.json(newClaim, { status: 201 });
  } catch (error) {
    console.error('Error in POST /api/claims:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 },
    );
  }
}
