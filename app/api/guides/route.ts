import { NextRequest, NextResponse } from 'next/server';

// Mock data for guides
const mockGuides = [
  {
    id: 1,
    title: 'Complete Guide to Solar Panel Installation',
    slug: 'complete-guide-to-solar-panel-installation',
    category: 'installation',
    excerpt: 'A comprehensive step-by-step guide covering everything from site assessment to grid connection.',
    content: 'Solar panel installation is a complex process that requires careful planning and execution. This guide covers everything you need to know to properly install solar panels on residential or commercial properties. We\'ll walk you through site assessment, equipment selection, mounting techniques, electrical connections, and grid interconnection procedures.',
    author: 'SunHarbor Team',
    date: '2026-01-15T10:00:00Z',
    readTime: 12,
    tags: ['installation', 'solar', 'panels', 'how-to'],
    difficulty: 'intermediate',
    estimatedTime: '4-6 hours',
    checklist: [
      'Site assessment completed',
      'Permits obtained',
      'Equipment delivered',
      'Mounting structure installed',
      'Panels mounted',
      'Electrical connections made',
      'System commissioned'
    ]
  },
  {
    id: 2,
    title: 'Maximizing Solar System Performance',
    slug: 'maximizing-solar-system-performance',
    category: 'maintenance',
    excerpt: 'Tips and techniques to optimize your solar system for maximum energy production.',
    content: 'Once your solar system is installed, proper maintenance and optimization are crucial for achieving maximum performance over its lifetime. This guide provides practical tips for monitoring system performance, identifying issues early, cleaning panels effectively, and making adjustments to optimize energy production.',
    author: 'SunHarbor Team',
    date: '2026-01-10T14:30:00Z',
    readTime: 8,
    tags: ['maintenance', 'performance', 'optimization', 'efficiency'],
    difficulty: 'beginner',
    estimatedTime: 'Ongoing',
    checklist: [
      'Monitor energy production',
      'Clean panels regularly',
      'Inspect connections',
      'Check for shading issues',
      'Update firmware if applicable'
    ]
  },
  {
    id: 3,
    title: 'Understanding Net Metering Policies',
    slug: 'understanding-net-metering-policies',
    category: 'policy',
    excerpt: 'A detailed explanation of net metering laws across different regions and how they affect your savings.',
    content: 'Net metering is a billing mechanism that credits solar energy system owners for the electricity they add to the grid. Understanding your local net metering policy is crucial for calculating the financial benefits of your solar installation. This guide explains how net metering works, different types of net metering policies, and how to maximize your savings.',
    author: 'SunHarbor Team',
    date: '2026-01-05T09:15:00Z',
    readTime: 10,
    tags: ['net metering', 'policy', 'finance', 'savings'],
    difficulty: 'intermediate',
    estimatedTime: '30 minutes to read',
    checklist: [
      'Research local net metering policy',
      'Understand rate structures',
      'Know your utility company procedures',
      'Document your production'
    ]
  }
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const tag = searchParams.get('tag');
    const search = searchParams.get('search');
    const limit = parseInt(searchParams.get('limit') || '10');
    const offset = parseInt(searchParams.get('offset') || '0');

    let filteredGuides = mockGuides;

    if (category) {
      filteredGuides = filteredGuides.filter(g => g.category.toLowerCase() === category.toLowerCase());
    }

    if (tag) {
      filteredGuides = filteredGuides.filter(g => 
        g.tags.some(t => t.toLowerCase() === tag.toLowerCase())
      );
    }

    if (search) {
      filteredGuides = filteredGuides.filter(g => 
        g.title.toLowerCase().includes(search.toLowerCase()) ||
        g.excerpt.toLowerCase().includes(search.toLowerCase()) ||
        g.content.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Sort by date (newest first)
    filteredGuides.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    // Apply pagination
    const paginatedGuides = filteredGuides.slice(offset, offset + limit);

    return NextResponse.json({
      success: true,
      data: paginatedGuides,
      count: filteredGuides.length,
      total: mockGuides.length
    });
  } catch (error) {
    console.error('Guides API error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch guides'
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Add new guide to mock database
    const newGuide = {
      id: mockGuides.length + 1,
      ...body,
      date: new Date().toISOString(),
      readTime: Math.ceil(body.content.length / 1000), // Estimate read time
      slug: body.title.toLowerCase().replace(/\s+/g, '-')
    };
    
    mockGuides.push(newGuide);
    
    return NextResponse.json({
      success: true,
      data: newGuide
    });
  } catch (error) {
    console.error('Add guide error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to add guide'
    }, { status: 500 });
  }
}