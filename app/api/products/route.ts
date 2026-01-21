import { NextRequest, NextResponse } from 'next/server';

// Mock data for products
const mockProducts = [
  {
    id: 1,
    name: 'SunPower Maxeon 3',
    brand: 'SunPower',
    category: 'panels',
    specs: {
      wattage: 400,
      efficiency: 22.6,
      dimensions: '1638 x 992 x 35 mm',
      weight: '22.2 kg',
      warranty: '25 years'
    },
    price: 0.75, // per watt
    priceUnit: 'W',
    stock: 150,
    description: 'High-efficiency monocrystalline solar panel with excellent performance in low-light conditions.',
    compatibility: ['Enphase IQ8', 'SolarEdge STOREdge'],
    manuals: ['https://example.com/manuals/sunpower-maxeon3.pdf'],
    errorCodes: []
  },
  {
    id: 2,
    name: 'Enphase IQ8',
    brand: 'Enphase',
    category: 'inverters',
    specs: {
      power: 250,
      efficiency: 96.5,
      dimensions: '254 x 178 x 58 mm',
      weight: '2.3 kg',
      warranty: '25 years'
    },
    price: 125,
    priceUnit: 'unit',
    stock: 200,
    description: 'Microinverter with advanced monitoring capabilities and industry-leading warranty.',
    compatibility: ['SunPower panels', 'LG panels'],
    manuals: ['https://example.com/manuals/enphase-iq8.pdf'],
    errorCodes: ['E01', 'E02', 'E03']
  },
  {
    id: 3,
    name: 'Tesla Powerwall 2',
    brand: 'Tesla',
    category: 'batteries',
    specs: {
      capacity: 13.5,
      power: 5,
      dimensions: '1150 x 705 x 147 mm',
      weight: '120 kg',
      warranty: '10 years'
    },
    price: 10500,
    priceUnit: 'unit',
    stock: 50,
    description: 'Integrated AC battery system for home solar installations with 10-year warranty.',
    compatibility: ['SolarEdge', 'Enphase', 'APsystems'],
    manuals: ['https://example.com/manuals/tesla-powerwall2.pdf'],
    errorCodes: ['LOW_VOLTAGE', 'HIGH_TEMP', 'COMM_ERROR']
  }
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const brand = searchParams.get('brand');
    const search = searchParams.get('search');

    let filteredProducts = mockProducts;

    if (category) {
      filteredProducts = filteredProducts.filter(p => p.category === category);
    }

    if (brand) {
      filteredProducts = filteredProducts.filter(p => p.brand.toLowerCase().includes(brand.toLowerCase()));
    }

    if (search) {
      filteredProducts = filteredProducts.filter(p => 
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
      );
    }

    return NextResponse.json({
      success: true,
      data: filteredProducts,
      count: filteredProducts.length
    });
  } catch (error) {
    console.error('Products API error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch products'
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Add new product to mock database
    const newProduct = {
      id: mockProducts.length + 1,
      ...body,
      createdAt: new Date().toISOString()
    };
    
    mockProducts.push(newProduct);
    
    return NextResponse.json({
      success: true,
      data: newProduct
    });
  } catch (error) {
    console.error('Add product error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to add product'
    }, { status: 500 });
  }
}