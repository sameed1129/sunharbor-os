import { NextRequest, NextResponse } from 'next/server';

// Mock data for installers
const mockInstallers = [
  {
    id: 1,
    name: 'Green Energy Solutions',
    company: 'Green Energy Inc.',
    email: 'contact@greenenergy.com',
    phone: '+1-555-123-4567',
    licenseNumber: 'SL-12345',
    certifications: ['NABCEP', 'OSHA-30'],
    serviceAreas: ['California', 'Nevada', 'Arizona'],
    specialties: ['residential', 'commercial'],
    yearsExperience: 8,
    rating: 4.8,
    projectsCompleted: 245,
    description: 'Certified solar installer with extensive experience in residential and commercial installations.',
    website: 'https://greenenergy.com',
    logoUrl: 'https://via.placeholder.com/150x150',
    createdAt: '2025-01-15T10:00:00Z',
    updatedAt: '2026-01-10T14:30:00Z'
  },
  {
    id: 2,
    name: 'SolarTech Pro',
    company: 'SolarTech Pro LLC',
    email: 'info@solarpro.com',
    phone: '+1-555-987-6543',
    licenseNumber: 'SL-67890',
    certifications: ['NABCEP PV', 'NABCEP Thermal', 'OSHA-10'],
    serviceAreas: ['Texas', 'Oklahoma', 'Louisiana'],
    specialties: ['residential', 'industrial'],
    yearsExperience: 12,
    rating: 4.9,
    projectsCompleted: 312,
    description: 'Leading solar installation company with cutting-edge technology and exceptional customer service.',
    website: 'https://solartechpro.com',
    logoUrl: 'https://via.placeholder.com/150x150',
    createdAt: '2024-05-20T09:15:00Z',
    updatedAt: '2026-01-08T11:20:00Z'
  },
  {
    id: 3,
    name: 'EcoPower Installations',
    company: 'EcoPower Systems',
    email: 'hello@ecopower.com',
    phone: '+1-555-456-7890',
    licenseNumber: 'SL-24680',
    certifications: ['NABCEP', 'SEIA Member'],
    serviceAreas: ['New York', 'New Jersey', 'Connecticut'],
    specialties: ['commercial', 'utility'],
    yearsExperience: 6,
    rating: 4.7,
    projectsCompleted: 178,
    description: 'Specialized in large-scale commercial and utility solar installations with proven track record.',
    website: 'https://ecopower.com',
    logoUrl: 'https://via.placeholder.com/150x150',
    createdAt: '2025-03-10T14:45:00Z',
    updatedAt: '2026-01-05T16:15:00Z'
  }
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const serviceArea = searchParams.get('serviceArea');
    const specialty = searchParams.get('specialty');
    const rating = searchParams.get('rating');
    const search = searchParams.get('search');
    const limit = parseInt(searchParams.get('limit') || '10');
    const offset = parseInt(searchParams.get('offset') || '0');

    let filteredInstallers = mockInstallers;

    if (serviceArea) {
      filteredInstallers = filteredInstallers.filter(i => 
        i.serviceAreas.some(area => area.toLowerCase().includes(serviceArea.toLowerCase()))
      );
    }

    if (specialty) {
      filteredInstallers = filteredInstallers.filter(i => 
        i.specialties.some(spec => spec.toLowerCase() === specialty.toLowerCase())
      );
    }

    if (rating) {
      const minRating = parseFloat(rating);
      filteredInstallers = filteredInstallers.filter(i => i.rating >= minRating);
    }

    if (search) {
      filteredInstallers = filteredInstallers.filter(i => 
        i.name.toLowerCase().includes(search.toLowerCase()) ||
        i.company.toLowerCase().includes(search.toLowerCase()) ||
        i.description.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Sort by rating (highest first)
    filteredInstallers.sort((a, b) => b.rating - a.rating);

    // Apply pagination
    const paginatedInstallers = filteredInstallers.slice(offset, offset + limit);

    return NextResponse.json({
      success: true,
      data: paginatedInstallers,
      count: filteredInstallers.length,
      total: mockInstallers.length
    });
  } catch (error) {
    console.error('Installers API error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch installers'
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Add new installer to mock database
    const newInstaller = {
      id: mockInstallers.length + 1,
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      rating: 0, // New installers start with no rating
      projectsCompleted: 0
    };
    
    mockInstallers.push(newInstaller);
    
    return NextResponse.json({
      success: true,
      data: newInstaller
    });
  } catch (error) {
    console.error('Add installer error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to add installer'
    }, { status: 500 });
  }
}