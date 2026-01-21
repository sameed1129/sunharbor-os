import { NextRequest, NextResponse } from 'next/server';

// Mock data for backlinks
const mockBacklinks = [
  {
    id: 1,
    sourceUrl: 'https://renewableenergyworld.com/article/solar-market-update',
    targetUrl: 'https://sunharbor.energy',
    anchorText: 'advanced solar intelligence platform',
    domainAuthority: 82,
    pageAuthority: 67,
    linkStatus: 'active',
    qualityScore: 92.5,
    createdAt: '2026-01-15T10:00:00Z',
    updatedAt: '2026-01-15T10:00:00Z'
  },
  {
    id: 2,
    sourceUrl: 'https://greentechmedia.com/research/solar-industry-analysis',
    targetUrl: 'https://sunharbor.energy/calculator',
    anchorText: 'solar calculator tool',
    domainAuthority: 78,
    pageAuthority: 71,
    linkStatus: 'active',
    qualityScore: 88.2,
    createdAt: '2026-01-12T14:30:00Z',
    updatedAt: '2026-01-12T14:30:00Z'
  },
  {
    id: 3,
    sourceUrl: 'https://energy.gov/reports/renewable-energy-statistics',
    targetUrl: 'https://sunharbor.energy/news',
    anchorText: 'renewable energy news',
    domainAuthority: 91,
    pageAuthority: 85,
    linkStatus: 'active',
    qualityScore: 95.7,
    createdAt: '2026-01-10T09:15:00Z',
    updatedAt: '2026-01-10T09:15:00Z'
  },
  {
    id: 4,
    sourceUrl: 'https://solarpowerworldonline.com/resources/installer-directory',
    targetUrl: 'https://sunharbor.energy/installers',
    anchorText: 'certified solar installers',
    domainAuthority: 75,
    pageAuthority: 63,
    linkStatus: 'active',
    qualityScore: 81.3,
    createdAt: '2026-01-08T16:45:00Z',
    updatedAt: '2026-01-08T16:45:00Z'
  }
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const domainAuthorityMin = searchParams.get('domainAuthorityMin');
    const linkStatus = searchParams.get('linkStatus');
    const qualityScoreMin = searchParams.get('qualityScoreMin');
    const search = searchParams.get('search');
    const limit = parseInt(searchParams.get('limit') || '10');
    const offset = parseInt(searchParams.get('offset') || '0');

    let filteredBacklinks = mockBacklinks;

    if (domainAuthorityMin) {
      const minDa = parseInt(domainAuthorityMin);
      filteredBacklinks = filteredBacklinks.filter(bl => bl.domainAuthority >= minDa);
    }

    if (linkStatus) {
      filteredBacklinks = filteredBacklinks.filter(bl => bl.linkStatus === linkStatus);
    }

    if (qualityScoreMin) {
      const minQs = parseFloat(qualityScoreMin);
      filteredBacklinks = filteredBacklinks.filter(bl => bl.qualityScore >= minQs);
    }

    if (search) {
      filteredBacklinks = filteredBacklinks.filter(bl => 
        bl.sourceUrl.toLowerCase().includes(search.toLowerCase()) ||
        bl.targetUrl.toLowerCase().includes(search.toLowerCase()) ||
        bl.anchorText.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Sort by quality score (highest first)
    filteredBacklinks.sort((a, b) => b.qualityScore - a.qualityScore);

    // Apply pagination
    const paginatedBacklinks = filteredBacklinks.slice(offset, offset + limit);

    return NextResponse.json({
      success: true,
      data: paginatedBacklinks,
      count: filteredBacklinks.length,
      total: mockBacklinks.length
    });
  } catch (error) {
    console.error('Backlinks API error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch backlinks'
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Add new backlink to mock database
    const newBacklink = {
      id: mockBacklinks.length + 1,
      ...body,
      linkStatus: 'active', // Default to active
      qualityScore: 50, // Default quality score until evaluated
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    mockBacklinks.push(newBacklink);
    
    return NextResponse.json({
      success: true,
      data: newBacklink
    });
  } catch (error) {
    console.error('Add backlink error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to add backlink'
    }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...updateData } = body;
    
    const backlinkIndex = mockBacklinks.findIndex(bl => bl.id === id);
    
    if (backlinkIndex === -1) {
      return NextResponse.json({
        success: false,
        error: 'Backlink not found'
      }, { status: 404 });
    }
    
    // Update the backlink
    mockBacklinks[backlinkIndex] = {
      ...mockBacklinks[backlinkIndex],
      ...updateData,
      updatedAt: new Date().toISOString()
    };
    
    return NextResponse.json({
      success: true,
      data: mockBacklinks[backlinkIndex]
    });
  } catch (error) {
    console.error('Update backlink error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to update backlink'
    }, { status: 500 });
  }
}