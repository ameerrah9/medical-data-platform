import { NextRequest, NextResponse } from 'next/server';
import { mockInvoices } from '@/lib/mockData';

export async function GET(
  request: NextRequest,
  { params }: { params: { id?: string } },
) {
  try {
    const { id } = params;
    const { searchParams } = new URL(request.url);
    const patientId = searchParams.get('patientId');

    if (id) {
      // Get a specific invoice
      const invoice = mockInvoices.find((inv) => inv.id === id);
      if (!invoice) {
        return NextResponse.json(
          { error: 'Invoice not found' },
          { status: 404 },
        );
      }
      return NextResponse.json(invoice);
    }

    if (patientId) {
      // Get invoices for a specific patient
      const invoices = mockInvoices.filter(
        (inv) => inv.patientId === patientId,
      );
      return NextResponse.json(invoices);
    }

    // Get all invoices
    return NextResponse.json(mockInvoices);
  } catch (error) {
    console.error('Error in GET /api/invoices:', error);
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

    // Create new invoice
    const newInvoice = {
      id: `INV-${Date.now()}`,
      ...data,
      invoiceDate: data.invoiceDate || new Date().toISOString().split('T')[0],
      status: data.status || 'Pending',
    };

    // In production, this would be saved to a database
    return NextResponse.json(newInvoice, { status: 201 });
  } catch (error) {
    console.error('Error in POST /api/invoices:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 },
    );
  }
}
