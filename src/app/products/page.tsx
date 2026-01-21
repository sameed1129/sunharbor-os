'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Grid3X3, Sun, Zap, Battery, Wind, Monitor, Settings, Star, Shield, TrendingUp, ArrowRight, Filter, Search } from 'lucide-react';

const ProductsPage = () => {
  // Mock data for different product categories
  const productCategories = [
    {
      id: 'panels',
      name: 'Solar Panels',
      icon: Sun,
      count: 45,
      description: 'High-efficiency solar panels from leading manufacturers'
    },
    {
      id: 'inverters',
      name: 'Inverters',
      icon: Zap,
      count: 32,
      description: 'String, micro, and power optimizers for maximum efficiency'
    },
    {
      id: 'batteries',
      name: 'Batteries',
      icon: Battery,
      count: 28,
      description: 'Energy storage solutions for off-grid and backup power'
    },
    {
      id: 'charge-controllers',
      name: 'Charge Controllers',
      icon: Settings,
      count: 18,
      description: 'PWM and MPPT charge controllers for battery protection'
    },
    {
      id: 'mounting-systems',
      name: 'Mounting Systems',
      icon: Wind,
      count: 25,
      description: 'Rooftop and ground mount solutions for all applications'
    },
    {
      id: 'monitoring',
      name: 'Monitoring Systems',
      icon: Monitor,
      count: 15,
      description: 'Real-time performance monitoring and analytics'
    }
  ];

  const featuredProducts = [
    {
      id: 1,
      name: 'SunHarbor Pro 610W Monocrystalline Panel',
      category: 'panels',
      brand: 'SunHarbor',
      price: 220,
      rating: 4.8,
      warranty: '25 years',
      specs: ['610W Max Power', '22.1% Efficiency', 'PERC Technology'],
      image: '/placeholder-panel.jpg',
      regionPopularity: 'Pakistan'
    },
    {
      id: 2,
      name: 'SolarEdge SE10000H 10kW Hybrid Inverter',
      category: 'inverters',
      brand: 'SolarEdge',
      price: 1200,
      rating: 4.7,
      warranty: '12 years',
      specs: ['Hybrid Inverter', 'Integrated Optimizers', 'Smart Monitoring'],
      image: '/placeholder-inverter.jpg',
      regionPopularity: 'Global'
    },
    {
      id: 3,
      name: 'Tesla Powerwall 2 13.5kWh',
      category: 'batteries',
      brand: 'Tesla',
      price: 10500,
      rating: 4.9,
      warranty: '10 years',
      specs: ['13.5kWh Capacity', 'Modular Design', 'Whole-home Backup'],
      image: '/placeholder-battery.jpg',
      regionPopularity: 'Global'
    },
    {
      id: 4,
      name: 'Victron SmartSolar MPPT 100/30',
      category: 'charge-controllers',
      brand: 'Victron',
      price: 320,
      rating: 4.6,
      warranty: '5 years',
      specs: ['MPPT Technology', '30A Current', 'Bluetooth Enabled'],
      image: '/placeholder-controller.jpg',
      regionPopularity: 'Global'
    }
  ];

  const allProducts = [
    ...featuredProducts,
    {
      id: 5,
      name: 'IronRidge Ground Mount System',
      category: 'mounting-systems',
      brand: 'IronRidge',
      price: 180,
      rating: 4.5,
      warranty: '20 years',
      specs: ['Aluminum Construction', 'Adjustable Tilt', 'Corrosion Resistant'],
      image: '/placeholder-mounting.jpg',
      regionPopularity: 'Global'
    },
    {
      id: 6,
      name: 'Enphase Envoy-S Monitoring',
      category: 'monitoring',
      brand: 'Enphase',
      price: 299,
      rating: 4.4,
      warranty: '25 years',
      specs: ['Individual Panel Monitoring', 'Mobile App', 'Cloud Analytics'],
      image: '/placeholder-monitoring.jpg',
      regionPopularity: 'Global'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      <main className="flex-grow py-8">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16 rounded-2xl mb-12">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Global Solar Product Database
              </h1>
              <p className="text-xl text-primary-100 mb-8">
                Informational resource for solar equipment with specs, warranties, and regional popularity data. No sales, just knowledge.
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search solar products..."
                    className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg pl-10 pr-4 py-3 w-full sm:w-80 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white"
                  />
                </div>
                <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors">
                  <Filter className="w-5 h-5" />
                  Filter Products
                </button>
              </div>
            </div>
          </section>

          {/* Category Grid */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Product Categories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {productCategories.map((category) => (
                <div 
                  key={category.id}
                  className="bg-white rounded-xl shadow-card p-6 hover:shadow-lg transition-shadow cursor-pointer"
                >
                  <div className="flex items-center mb-4">
                    <div className="bg-primary-100 p-3 rounded-lg mr-4">
                      <category.icon className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800">{category.name}</h3>
                      <p className="text-gray-600">{category.count} products</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">{category.description}</p>
                  <div className="flex items-center text-primary-600 font-medium">
                    <span>View products</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Featured Products */}
          <section className="mb-16">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800">Featured Products</h2>
              <button className="text-primary-600 hover:text-primary-700 font-medium flex items-center">
                View all products
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredProducts.map((product) => (
                <div key={product.id} className="bg-white rounded-xl shadow-card overflow-hidden">
                  <div className="h-48 bg-gradient-to-r from-blue-500 to-indigo-600 relative">
                    <div className="absolute top-4 right-4 bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-bold text-gray-800">{product.name}</h3>
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="ml-1 text-sm font-medium text-gray-700">{product.rating}</span>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-4">{product.brand}</p>
                    
                    <div className="mb-4">
                      <h4 className="font-medium text-gray-800 mb-2">Specifications:</h4>
                      <ul className="space-y-1">
                        {product.specs.map((spec, idx) => (
                          <li key={idx} className="text-sm text-gray-600 flex items-center">
                            <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2"></div>
                            {spec}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="text-lg font-bold text-primary-600">
                          ${product.price}{product.category !== 'panels' ? '' : '/panel'}
                        </div>
                        <div className="text-sm text-gray-600">Warranty: {product.warranty}</div>
                      </div>
                      <div className="text-sm text-primary-600">
                        Popular in: {product.regionPopularity}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* All Products */}
          <section>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">All Products</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allProducts.map((product) => (
                <div key={product.id} className="bg-white rounded-xl shadow-card overflow-hidden">
                  <div className="h-32 bg-gradient-to-r from-amber-500 to-orange-600 relative">
                    <div className="absolute top-2 right-2 bg-white/80 text-gray-800 px-2 py-1 rounded-full text-xs font-medium">
                      {product.category.replace('-', ' ')}
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-gray-800">{product.name}</h3>
                      <div className="flex items-center">
                        <Star className="w-3 h-3 text-yellow-400 fill-current" />
                        <span className="ml-1 text-xs font-medium text-gray-700">{product.rating}</span>
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-3">{product.brand}</p>
                    
                    <div className="flex justify-between items-center mb-3">
                      <div className="text-base font-bold text-primary-600">
                        ${product.price}{product.category !== 'panels' ? '' : '/panel'}
                      </div>
                      <div className="text-xs text-gray-500">{product.warranty}</div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div className="text-xs text-gray-500">
                        Popular: {product.regionPopularity}
                      </div>
                      <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Educational Content */}
          <section className="mt-16 bg-white rounded-xl shadow-card p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Solar Product Knowledge Base</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                  <Shield className="w-5 h-5 text-primary-500 mr-2" />
                  How to Choose Solar Panels
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 mr-3"></div>
                    <span>Efficiency ratings: Monocrystalline > Polycrystalline</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 mr-3"></div>
                    <span>Temperature coefficients affect performance in hot climates</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 mr-3"></div>
                    <span>Warranty terms vary significantly between manufacturers</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                  <TrendingUp className="w-5 h-5 text-primary-500 mr-2" />
                  Inverter Selection Guide
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 mr-3"></div>
                    <span>String inverters: Cost-effective for simple installations</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 mr-3"></div>
                    <span>Microinverters: Optimize each panel individually</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 mr-3"></div>
                    <span>Power optimizers: Balance cost and performance</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ProductsPage;