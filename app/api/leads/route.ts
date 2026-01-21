import { NextRequest, NextResponse } from 'next/server';

// Mock data for leads
const mockLeads = [
  {
    id: 1,
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1-555-123-4567',
    location: 'San Francisco, CA',
    propertyType: 'residential',
    roofType: 'gable',
    roofAge: 5,
    monthlyBill: 180,
    interestLevel: 'high',
    source: 'website-calculator',
    status: 'contacted',
    assignedInstallerId: 1,
    notes: 'Interested in 6kW system, budget around $15k',
    createdAt: '2026-01-15T10:00:00Z',
    updatedAt: '2026-01-15T14:30:00Z'
  },
  {
    id: 2,
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane.smith@example.com',
    phone: '+1-555-987-6543',
    location: 'Austin, TX',
    propertyType: 'commercial',
    roofType: 'flat',
    roofAge: 3,
    monthlyBill: 850,
    interestLevel: 'medium',
    source: 'referral',
    status: 'pending',
    assignedInstallerId: null,
    notes: 'Small business owner, wants to reduce operating costs',
    createdAt: '2026-01-14T09:15:00Z',
    updatedAt: '2026-01-14T09:15:00Z'
  },
  {
    id: 3,
    firstName: 'Robert',
    lastName: 'Johnson',
    email: 'robert.j@example.com',
    phone: '+1-555-456-7890',
    location: 'New York, NY',
    propertyType: 'residential',
    roofType: 'hip',
    roofAge: 12,
    monthlyBill: 220,
    interestLevel: 'high',
    source: 'social-media',
    status: 'qualified',
    assignedInstallerId: 3,
    notes: 'Looking for battery storage solution, interested in net metering',
    createdAt: '2026-01-13T14:45:00Z',
    updatedAt: '2026-01-13T16:20:00Z'
  }
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const propertyType = searchParams.get('propertyType');
    const interestLevel = searchParams.get('interestLevel');
    const source = searchParams.get('source');
    const limit = parseInt(searchParams.get('limit') || '10');
    const offset = parseInt(searchParams.get('offset') || '0');

    let filteredLeads = mockLeads;

    if (status) {
      filteredLeads = filteredLeads.filter(l => l.status === status);
    }

    if (propertyType) {
      filteredLeads = filteredLeads.filter(l => l.propertyType === propertyType);
    }

    if (interestLevel) {
      filteredLeads = filteredLeads.filter(l => l.interestLevel === interestLevel);
    }

    if (source) {
      filteredLeads = filteredLeads.filter(l => l.source === source);
    }

    // Sort by creation date (newest first)
    filteredLeads.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    // Apply pagination
    const paginatedLeads = filteredLeads.slice(offset, offset + limit);

    return NextResponse.json({
      success: true,
      data: paginatedLeads,
      count: filteredLeads.length,
      total: mockLeads.length
    });
  } catch (error) {
    console.error('Leads API error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch leads'
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Add new lead to mock database
    const newLead = {
      id: mockLeads.length + 1,
      ...body,
      status: 'new',
      interestLevel: 'medium',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    mockLeads.push(newLead);
    
    return NextResponse.json({
      success: true,
      data: newLead
    });
  } catch (error) {
    console.error('Add lead error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to add lead'
    }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...updateData } = body;
    
    const leadIndex = mockLeads.findIndex(l => l.id === id);
    
    if (leadIndex === -1) {
      return NextResponse.json({
        success: false,
        error: 'Lead not found'
      }, { status: 404 });
    }
    
    // Update the lead
    mockLeads[leadIndex] = {
      ...mockLeads[leadIndex],
      ...updateData,
      updatedAt: new Date().toISOString()
    };
    
    return NextResponse.json({
      success: true,
      data: mockLeads[leadIndex]
    });
  } catch (error) {
    console.error('Update lead error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to update lead'
    }, { status: 500 });
  }
}