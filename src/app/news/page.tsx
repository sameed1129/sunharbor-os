'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Newspaper, Globe, TrendingUp, Zap, Sun, Wind, Battery, Calendar, User, Tag, Search, Filter } from 'lucide-react';

const NewsPage = () => {
  // Mock data for news articles
  const newsArticles = [
    {
      id: 1,
      title: 'Pakistan Sets New Renewable Energy Record with 2.5 GW Solar Installations',
      excerpt: 'The National Electric Power Regulatory Authority reports unprecedented growth in solar capacity additions across the country.',
      source: 'Pakistan Energy Commission',
      date: '2024-01-15',
      category: 'policy',
      readTime: '4 min read',
      image: '/placeholder-news1.jpg',
      summary: 'Pakistan has achieved a milestone in renewable energy deployment with over 2.5 GW of solar capacity installed in the past year.'
    },
    {
      id: 2,
      title: 'Global Solar Panel Prices Drop 15% Amid Supply Chain Improvements',
      excerpt: 'Industry analysts predict continued price reductions through 2024 as supply chains stabilize and production scales up.',
      source: 'Solar Business Weekly',
      date: '2024-01-14',
      category: 'market',
      readTime: '3 min read',
      image: '/placeholder-news2.jpg',
      summary: 'Solar panel prices have declined by 15% globally due to improved supply chain logistics and increased manufacturing capacity.'
    },
    {
      id: 3,
      title: 'New Inverter Technologies Boost Solar Efficiency by 8%',
      excerpt: 'Latest generation inverters feature advanced MPPT algorithms and thermal management for improved performance.',
      source: 'Tech Renewables',
      date: '2024-01-13',
      category: 'technology',
      readTime: '5 min read',
      image: '/placeholder-news3.jpg',
      summary: 'Advanced inverter technologies are delivering up to 8% efficiency improvements in solar installations.'
    },
    {
      id: 4,
      title: 'Pakistan Launches $2 Billion Green Energy Financing Initiative',
      excerpt: 'Government-backed loans aim to accelerate residential and commercial solar adoption nationwide.',
      source: 'Financial Express',
      date: '2024-01-12',
      category: 'finance',
      readTime: '6 min read',
      image: '/placeholder-news4.jpg',
      summary: 'A new government initiative offers subsidized financing for solar projects targeting 5 GW capacity addition.'
    },
    {
      id: 5,
      title: 'Floating Solar Farms Gain Traction in Asia-Pacific Region',
      excerpt: 'Water-based solar installations offer dual benefits of clean energy and water conservation.',
      source: 'Water & Energy Journal',
      date: '2024-01-11',
      category: 'innovation',
      readTime: '4 min read',
      image: '/placeholder-news5.jpg',
      summary: 'Floating solar installations are becoming increasingly popular for their dual benefits of power generation and water preservation.'
    },
    {
      id: 6,
      title: 'Solar Storage Integration Reaches New Milestone in Grid Stabilization',
      excerpt: 'Combined solar-plus-storage projects demonstrate superior grid reliability and cost-effectiveness.',
      source: 'Grid Modernization Review',
      date: '2024-01-10',
      category: 'technology',
      readTime: '7 min read',
      image: '/placeholder-news6.jpg',
      summary: 'Solar-plus-storage systems are proving essential for grid stability and renewable energy integration.'
    }
  ];

  const categories = [
    { id: 'all', name: 'All News', icon: Newspaper },
    { id: 'policy', name: 'Policy Updates', icon: Globe },
    { id: 'market', name: 'Market Trends', icon: TrendingUp },
    { id: 'technology', name: 'Technology', icon: Zap },
    { id: 'finance', name: 'Finance', icon: Sun },
    { id: 'innovation', name: 'Innovation', icon: Wind }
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
                Renewable Energy News & Insights
              </h1>
              <p className="text-xl text-primary-100 mb-8">
                Curated news from global renewable energy sources with AI-powered summaries and insights.
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search renewable energy news..."
                    className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg pl-10 pr-4 py-3 w-full sm:w-80 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white"
                  />
                </div>
                <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors">
                  <Filter className="w-5 h-5" />
                  Filter News
                </button>
              </div>
            </div>
          </section>

          {/* Category Filter */}
          <section className="mb-8">
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category.id}
                  className={`flex items-center px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    category.id === 'all'
                      ? 'bg-primary-500 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  <category.icon className="w-4 h-4 mr-2" />
                  {category.name}
                </button>
              ))}
            </div>
          </section>

          {/* Featured Article */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Featured Article</h2>
            
            <div className="bg-white rounded-xl shadow-card overflow-hidden">
              <div className="h-64 bg-gradient-to-r from-blue-500 to-indigo-600 relative">
                <div className="absolute top-4 left-4 bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium">
                  Featured
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center text-sm text-gray-600 mb-4">
                  <User className="w-4 h-4 mr-2" />
                  <span>Pakistan Energy Commission</span>
                  <Calendar className="w-4 h-4 ml-4 mr-2" />
                  <span>January 15, 2024</span>
                  <Tag className="w-4 h-4 ml-4 mr-2" />
                  <span>Policy</span>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  Pakistan Sets New Renewable Energy Record with 2.5 GW Solar Installations
                </h3>
                
                <p className="text-gray-600 text-lg mb-6">
                  The National Electric Power Regulatory Authority reports unprecedented growth in solar capacity additions across the country.
                </p>
                
                <p className="text-gray-700 mb-6">
                  Pakistan has achieved a milestone in renewable energy deployment with over 2.5 GW of solar capacity installed in the past year. 
                  This represents a 45% increase from the previous year and positions Pakistan among the top 10 countries for solar installations globally. 
                  The growth has been driven by favorable policies, decreasing costs, and increasing awareness of environmental benefits.
                </p>
                
                <div className="flex justify-between items-center">
                  <div className="text-sm text-gray-500">4 min read</div>
                  <button className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                    Read Full Article
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Latest News */}
          <section>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Latest News</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {newsArticles.slice(1).map((article) => (
                <div key={article.id} className="bg-white rounded-xl shadow-card overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="h-40 bg-gradient-to-r from-amber-500 to-orange-600"></div>
                  <div className="p-6">
                    <div className="flex items-center text-sm text-gray-600 mb-3">
                      <User className="w-4 h-4 mr-2" />
                      <span>{article.source}</span>
                      <Calendar className="w-4 h-4 ml-3 mr-2" />
                      <span>{new Date(article.date).toLocaleDateString()}</span>
                    </div>
                    
                    <h3 className="text-lg font-bold text-gray-800 mb-3 line-clamp-2">
                      {article.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {article.excerpt}
                    </p>
                    
                    <div className="flex justify-between items-center">
                      <div className="text-sm text-gray-500">{article.readTime}</div>
                      <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
                        Read More
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Newsletter Signup */}
          <section className="mt-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-8 text-white">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Stay Updated with Solar News</h2>
              <p className="text-primary-100 mb-6">
                Subscribe to our newsletter for weekly updates on renewable energy trends, policy changes, and market developments.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-grow px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
                />
                <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold px-6 py-3 rounded-lg transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default NewsPage;