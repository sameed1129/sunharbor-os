'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Head from 'next/head';

// Component for animated counter
const AnimatedCounter = ({ target, label }: { target: number; label: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <div className="text-center p-6 bg-space-dark rounded-xl glass-card">
      <div className="text-4xl md:text-5xl font-bold text-electric-blue mb-2">{count.toLocaleString()}</div>
      <div className="text-gray-300">{label}</div>
    </div>
  );
};

// Component for news items
const NewsItem = ({ title, date, excerpt }: { title: string; date: string; excerpt: string }) => {
  return (
    <div className="bg-space-dark p-4 rounded-lg glass-card hover:bg-navy-800 transition-all duration-300">
      <h3 className="text-lg font-semibold text-electric-blue mb-2">{title}</h3>
      <p className="text-sm text-gray-400 mb-2">{date}</p>
      <p className="text-gray-300 text-sm">{excerpt}</p>
    </div>
  );
};

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Sample news data
  const newsItems = [
    {
      id: 1,
      title: "Global Solar Capacity Reaches New Milestone",
      date: "Jan 15, 2026",
      excerpt: "Worldwide solar installations surpass 2 TW capacity, marking a significant milestone in renewable energy adoption."
    },
    {
      id: 2,
      title: "New Inverter Technology Improves Efficiency",
      date: "Jan 12, 2026",
      excerpt: "Advanced inverter technology increases solar panel efficiency by 15%, reducing costs for residential installations."
    },
    {
      id: 3,
      title: "Battery Storage Market Grows Exponentially",
      date: "Jan 10, 2026",
      excerpt: "Energy storage solutions see unprecedented demand as grid stability becomes critical for renewable integration."
    }
  ];

  // Auto-rotate dashboard slides
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-space-black via-navy-900 to-space-black text-white">
      <Head>
        <title>SunHarbor - The World's Most Advanced Renewable Energy Intelligence Platform</title>
        <meta name="description" content="Democratize accurate solar & renewable energy intelligence for homeowners, installers, EPCs, investors, and governments." />
      </Head>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-space-black/80 backdrop-blur-md border-b border-navy-800">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-electric-blue to-neon-cyan rounded-lg flex items-center justify-center">
              <span className="font-bold text-space-black">SH</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-electric-blue to-neon-cyan bg-clip-text text-transparent">
              SunHarbor
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="hover:text-electric-blue transition-colors">Home</Link>
            <Link href="/solutions" className="hover:text-electric-blue transition-colors">Solutions</Link>
            <Link href="/calculator" className="hover:text-electric-blue transition-colors">Calculator</Link>
            <Link href="/products" className="hover:text-electric-blue transition-colors">Products</Link>
            <Link href="/guides" className="hover:text-electric-blue transition-colors">Guides</Link>
            <Link href="/news" className="hover:text-electric-blue transition-colors">News</Link>
            <Link href="/contact" className="hover:text-electric-blue transition-colors">Contact</Link>
          </nav>

          {/* Mobile menu button */}
          <button 
            className="md:hidden text-electric-blue focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-space-dark py-4 px-4">
            <div className="flex flex-col space-y-3">
              <Link href="/" className="hover:text-electric-blue transition-colors py-2">Home</Link>
              <Link href="/solutions" className="hover:text-electric-blue transition-colors py-2">Solutions</Link>
              <Link href="/calculator" className="hover:text-electric-blue transition-colors py-2">Calculator</Link>
              <Link href="/products" className="hover:text-electric-blue transition-colors py-2">Products</Link>
              <Link href="/guides" className="hover:text-electric-blue transition-colors py-2">Guides</Link>
              <Link href="/news" className="hover:text-electric-blue transition-colors py-2">News</Link>
              <Link href="/contact" className="hover:text-electric-blue transition-colors py-2">Contact</Link>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden">
          <div className="absolute inset-0 grid-pattern opacity-10"></div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-hero font-extrabold mb-6 bg-gradient-to-r from-electric-blue via-neon-cyan to-solar-yellow bg-clip-text text-transparent">
                The World's Most Advanced Renewable Energy Intelligence Platform
              </h1>
              
              <p className="text-subhero text-gray-300 mb-10 max-w-2xl mx-auto">
                Democratize accurate solar & renewable energy intelligence for homeowners, installers, EPCs, investors, and governments.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/calculator" 
                  className="px-8 py-4 bg-gradient-to-r from-electric-blue to-neon-cyan text-space-black font-bold rounded-lg hover:opacity-90 transition-opacity shadow-glow"
                >
                  Calculate Your Solar Potential
                </Link>
                
                <Link 
                  href="/contact" 
                  className="px-8 py-4 bg-space-dark border border-navy-700 text-electric-blue font-bold rounded-lg hover:bg-navy-800 transition-colors"
                >
                  Contact Our Experts
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-space-dark/30">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <AnimatedCounter target={150} label="Countries Covered" />
              <AnimatedCounter target={10000} label="Products in Database" />
              <AnimatedCounter target={50000} label="Monthly Users" />
              <AnimatedCounter target={4.9} label="User Rating" />
            </div>
          </div>
        </section>

        {/* Trusted By Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-center mb-12 text-electric-blue">Trusted by Installers & Engineers Worldwide</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center">
              {['Company A', 'Company B', 'Company C', 'Company D', 'Company E'].map((company, index) => (
                <div key={index} className="flex justify-center items-center">
                  <div className="text-xl font-bold text-gray-400">{company}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Live Dashboard Preview */}
        <section className="py-16 bg-space-dark/30">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-center mb-12 text-electric-blue">Live Solar Intelligence Dashboard</h2>
            
            <div className="max-w-4xl mx-auto bg-space-dark rounded-xl glass-card p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold">Global Solar Production</h3>
                <div className="text-sm text-gray-400">Updated just now</div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-navy-800 p-4 rounded-lg">
                  <div className="text-sm text-gray-400">Current Generation</div>
                  <div className="text-2xl font-bold text-electric-blue">1,245 GW</div>
                </div>
                
                <div className="bg-navy-800 p-4 rounded-lg">
                  <div className="text-sm text-gray-400">Daily Production</div>
                  <div className="text-2xl font-bold text-success-green">45.6 TWh</div>
                </div>
                
                <div className="bg-navy-800 p-4 rounded-lg">
                  <div className="text-sm text-gray-400">CO₂ Saved Today</div>
                  <div className="text-2xl font-bold text-solar-yellow">23.4M tons</div>
                </div>
              </div>
              
              <div className="mt-8 h-64 bg-gradient-to-br from-navy-900 to-space-black rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="text-5xl mb-4">☀️</div>
                  <p className="text-gray-400">Interactive Solar Map Visualization</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Latest News */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-2xl font-bold text-electric-blue">Latest Renewable Energy News</h2>
              <Link href="/news" className="text-electric-blue hover:underline">View All News →</Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {newsItems.map(item => (
                <NewsItem 
                  key={item.id} 
                  title={item.title} 
                  date={item.date} 
                  excerpt={item.excerpt} 
                />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-navy-900 to-space-black">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">Ready to Harness Solar Power?</h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
              Join thousands of users leveraging our platform to make informed decisions about renewable energy investments.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/calculator" 
                className="px-8 py-4 bg-gradient-to-r from-electric-blue to-neon-cyan text-space-black font-bold rounded-lg hover:opacity-90 transition-opacity"
              >
                Get Started Free
              </Link>
              
              <Link 
                href="/contact" 
                className="px-8 py-4 bg-space-dark border border-navy-700 text-electric-blue font-bold rounded-lg hover:bg-navy-800 transition-colors"
              >
                Schedule Demo
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-space-dark border-t border-navy-800 pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-electric-blue to-neon-cyan rounded-lg flex items-center justify-center">
                  <span className="font-bold text-space-black text-sm">SH</span>
                </div>
                <span className="text-lg font-bold bg-gradient-to-r from-electric-blue to-neon-cyan bg-clip-text text-transparent">
                  SunHarbor
                </span>
              </div>
              <p className="text-gray-400 text-sm">
                The World's Most Advanced Renewable Energy Intelligence Platform
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-electric-blue mb-4">Solutions</h3>
              <ul className="space-y-2">
                <li><Link href="/solutions/residential" className="text-gray-400 hover:text-electric-blue text-sm">Residential Solar</Link></li>
                <li><Link href="/solutions/commercial" className="text-gray-400 hover:text-electric-blue text-sm">Commercial Solar</Link></li>
                <li><Link href="/solutions/industrial" className="text-gray-400 hover:text-electric-blue text-sm">Industrial Solar</Link></li>
                <li><Link href="/solutions/storage" className="text-gray-400 hover:text-electric-blue text-sm">Battery Storage</Link></li>
                <li><Link href="/solutions/ev" className="text-gray-400 hover:text-electric-blue text-sm">EV Charging</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-electric-blue mb-4">Resources</h3>
              <ul className="space-y-2">
                <li><Link href="/guides" className="text-gray-400 hover:text-electric-blue text-sm">Guides & Knowledge</Link></li>
                <li><Link href="/products" className="text-gray-400 hover:text-electric-blue text-sm">Products Database</Link></li>
                <li><Link href="/projects" className="text-gray-400 hover:text-electric-blue text-sm">Projects</Link></li>
                <li><Link href="/news" className="text-gray-400 hover:text-electric-blue text-sm">News</Link></li>
                <li><Link href="/calculator" className="text-gray-400 hover:text-electric-blue text-sm">Solar Calculator</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-electric-blue mb-4">Contact</h3>
              <ul className="space-y-2 text-sm">
                <li className="text-gray-400">
                  <a href="tel:+92-335-390-3791" className="hover:text-electric-blue">
                    📞 +92-335-390-3791
                  </a>
                </li>
                <li className="text-gray-400">
                  <a 
                    href="https://wa.me/923039240414" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-electric-blue"
                  >
                    💬 WhatsApp
                  </a>
                </li>
                <li className="text-gray-400">
                  <a 
                    href="https://www.facebook.com/share/1H6nzkFay3/?mibextid=wwXIfr" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-electric-blue"
                  >
                    📘 Facebook
                  </a>
                </li>
                <li className="text-gray-400">
                  <a 
                    href="https://instagram.com/sunharbor.energy" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-electric-blue"
                  >
                    📸 Instagram
                  </a>
                </li>
                <li className="text-gray-400">
                  <a 
                    href="https://www.linkedin.com/company/109394659/admin/dashboard/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-electric-blue"
                  >
                    💼 LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-navy-700 pt-8 text-center text-gray-500 text-sm">
            <p>© {new Date().getFullYear()} SunHarbor. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}