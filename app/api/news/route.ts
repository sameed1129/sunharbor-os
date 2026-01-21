import { NextRequest, NextResponse } from 'next/server';

// Mock data for news articles
const mockNews = [
  {
    id: 1,
    title: 'Global Solar Capacity Reaches New Milestone',
    excerpt: 'Worldwide solar installations surpass 2 TW capacity, marking a significant milestone in renewable energy adoption.',
    content: 'The solar industry has achieved a remarkable milestone with global installed capacity surpassing 2 terawatts. This represents a 23% increase from the previous year, driven by declining costs and supportive government policies worldwide. Experts predict continued growth as solar becomes the cheapest source of electricity in many regions.',
    author: 'Sarah Johnson',
    date: '2026-01-15T10:00:00Z',
    category: 'Market',
    tags: ['solar', 'capacity', 'market', 'renewable'],
    imageUrl: 'https://images.unsplash.com/photo-1509391366360-2e959784a276',
    readTime: 4
  },
  {
    id: 2,
    title: 'New Inverter Technology Improves Efficiency',
    excerpt: 'Advanced inverter technology increases solar panel efficiency by 15%, reducing costs for residential installations.',
    content: 'Researchers at MIT have developed a new inverter technology that improves the efficiency of solar panel systems by 15%. The breakthrough uses advanced algorithms to optimize power conversion in real-time, adapting to changing weather conditions throughout the day. Early tests show the technology could reduce residential solar costs by up to 12%.',
    author: 'Michael Chen',
    date: '2026-01-12T14:30:00Z',
    category: 'Technology',
    tags: ['inverter', 'technology', 'efficiency', 'research'],
    imageUrl: 'https://images.unsplash.com/photo-1621370548615-ef3e14e8b1cc',
    readTime: 5
  },
  {
    id: 3,
    title: 'Battery Storage Market Grows Exponentially',
    excerpt: 'Energy storage solutions see unprecedented demand as grid stability becomes critical for renewable integration.',
    content: 'The battery storage market has experienced exponential growth, with installations increasing by 85% year-over-year. As renewable energy sources become more prevalent, the need for grid stabilization has driven significant investment in energy storage solutions. Industry experts forecast continued growth as utilities seek to balance supply and demand more effectively.',
    author: 'Emma Rodriguez',
    date: '2026-01-10T09:15:00Z',
    category: 'Market',
    tags: ['battery', 'storage', 'grid', 'utility'],
    imageUrl: 'https://images.unsplash.com/photo-1621839671735-9558022aab0c',
    readTime: 6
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

    let filteredNews = mockNews;

    if (category) {
      filteredNews = filteredNews.filter(n => n.category.toLowerCase() === category.toLowerCase());
    }

    if (tag) {
      filteredNews = filteredNews.filter(n => 
        n.tags.some(t => t.toLowerCase() === tag.toLowerCase())
      );
    }

    if (search) {
      filteredNews = filteredNews.filter(n => 
        n.title.toLowerCase().includes(search.toLowerCase()) ||
        n.excerpt.toLowerCase().includes(search.toLowerCase()) ||
        n.content.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Sort by date (newest first)
    filteredNews.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    // Apply pagination
    const paginatedNews = filteredNews.slice(offset, offset + limit);

    return NextResponse.json({
      success: true,
      data: paginatedNews,
      count: filteredNews.length,
      total: mockNews.length
    });
  } catch (error) {
    console.error('News API error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch news'
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Add new news article to mock database
    const newArticle = {
      id: mockNews.length + 1,
      ...body,
      date: new Date().toISOString(),
      readTime: Math.ceil(body.content.length / 1000) // Estimate read time
    };
    
    mockNews.push(newArticle);
    
    return NextResponse.json({
      success: true,
      data: newArticle
    });
  } catch (error) {
    console.error('Add news error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to add news article'
    }, { status: 500 });
  }
}