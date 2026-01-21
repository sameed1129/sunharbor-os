'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Calculator, Wrench, Grid3X3, Newspaper, Building, Users, Zap, Globe, Shield, TrendingUp } from 'lucide-react';

const SolutionsPage = () => {
  const solutions = [
    {
      icon: Calculator,
      title: "Solar Calculator",
      description: "Professional-grade solar system sizing with regional accuracy, appliance-based calculations, and real-time pricing.",
      features: [
        "Appliance-based load calculations",
        "Multiple calculation modes",
        "Regional pricing integration",
        "Equipment recommendations"
      ]
    },
    {
      icon: Wrench,
      title: "Roof Design Tool",
      description: "Interactive solar panel layout designer with shading analysis, tilt optimization, and visual system preview.",
      features: [
        "Drag-and-drop panel placement",
        "Shading impact analysis",
        "Multiple roof orientations",
        "3D visualization"
      ]
    },
    {
      icon: Grid3X3,
      title: "Product Knowledge Base",
      description: "Comprehensive database of solar panels, inverters, batteries, and accessories with specs and pricing.",
      features: [
        "Detailed product specifications",
        "Comparative analysis",
        "Regional availability",
        "Warranty information"
      ]
    },
    {
      icon: Newspaper,
      title: "Renewable News Center",
      description: "Curated renewable energy news from global sources with AI-powered summaries and insights.",
      features: [
        "Global RSS aggregation",
        "AI-powered summaries",
        "Industry trend analysis",
        "Policy updates"
      ]
    },
    {
      icon: Building,
      title: "Project Showcase",
      description: "Real-world solar installation examples from Pakistan and international markets with performance data.",
      features: [
        "Case studies",
        "Performance metrics",
        "Cost breakdowns",
        "ROI analysis"
      ]
    },
    {
      icon: Users,
      title: "Community Hub",
      description: "Connect with solar professionals, homeowners, and enthusiasts sharing experiences and advice.",
      features: [
        "Expert Q&A sessions",
        "User reviews",
        "Installation guides",
        "Troubleshooting tips"
      ]
    }
  ];

  const benefits = [
    {
      title: "Accurate Calculations",
      description: "Our algorithms ensure precise solar system sizing based on your specific needs and location."
    },
    {
      title: "Regional Intelligence",
      description: "Access to local pricing, regulations, and solar irradiance data for accurate results."
    },
    {
      title: "Professional Tools",
      description: "Designed for both homeowners and solar professionals with advanced features."
    },
    {
      title: "Global Coverage",
      description: "Support for multiple countries and regions with localized data and insights."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary-50 to-secondary-50 py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Comprehensive <span className="text-primary-600">Solar Solutions</span> for Every Need
              </h1>
              <p className="text-xl text-gray-600 mb-10">
                From initial calculations to project completion, our integrated platform provides all the tools you need for successful solar adoption.
              </p>
            </div>
          </div>
        </section>

        {/* Solutions Grid */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Complete <span className="text-primary-600">Solar Ecosystem</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Integrated tools designed to support every stage of your solar journey
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {solutions.map((solution, index) => (
                <div 
                  key={index} 
                  className="sunharbor-card border border-gray-200 hover:border-primary-300 transition-all duration-300 group"
                >
                  <div className="flex items-start mb-4">
                    <div className="bg-primary-100 p-3 rounded-lg group-hover:bg-primary-200 transition-colors">
                      <solution.icon className="w-6 h-6 text-primary-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{solution.title}</h3>
                  <p className="text-gray-600 mb-4">{solution.description}</p>
                  <ul className="space-y-2">
                    {solution.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Why Choose <span className="text-primary-600">SunHarbor</span>?
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Our platform is designed to be the most trusted solar decision platform in the world
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-sm">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Start Your Solar Journey Today
              </h2>
              <p className="text-xl text-primary-100 mb-8">
                Get access to all our professional-grade tools and transform your energy usage with confidence.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a 
                  href="/calculator" 
                  className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg inline-block transition-colors"
                >
                  Try Solar Calculator
                </a>
                <a 
                  href="/contact" 
                  className="bg-transparent border-2 border-white hover:bg-white/10 font-semibold py-3 px-8 rounded-lg inline-block transition-colors"
                >
                  Contact Sales
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default SolutionsPage;