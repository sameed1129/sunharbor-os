import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Guides & Knowledge - SunHarbor Renewable Energy Intelligence',
  description: 'Learn about solar installation, maintenance, net metering, incentives, troubleshooting, and more with our comprehensive guides.',
};

const GuideCategory = ({ 
  title, 
  description, 
  icon,
  count
}: { 
  title: string; 
  description: string; 
  icon: string;
  count: number;
}) => {
  return (
    <Link href={`/guides/${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="p-6 bg-space-dark rounded-xl glass-card hover:border-electric-blue transition-all duration-300 border border-navy-700 group">
        <div className="flex items-center justify-between mb-4">
          <div className="text-3xl">{icon}</div>
          <div className="text-sm bg-navy-800 px-3 py-1 rounded-full text-electric-blue">{count} guides</div>
        </div>
        <h3 className="text-xl font-bold text-electric-blue mb-2 group-hover:text-solar-yellow transition-colors">{title}</h3>
        <p className="text-gray-300">{description}</p>
      </div>
    </Link>
  );
};

const GuideCard = ({ 
  title, 
  description, 
  date,
  readTime
}: { 
  title: string; 
  description: string; 
  date: string;
  readTime: string;
}) => {
  return (
    <Link href={`/guides/${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="bg-space-dark rounded-xl glass-card border border-navy-700 p-5 hover:border-electric-blue transition-all">
        <h3 className="text-lg font-bold text-electric-blue mb-2">{title}</h3>
        <p className="text-gray-300 text-sm mb-4">{description}</p>
        <div className="flex justify-between text-xs text-gray-400">
          <span>{date}</span>
          <span>{readTime} read</span>
        </div>
      </div>
    </Link>
  );
};

export default function GuidesPage() {
  const categories = [
    {
      id: 'installation',
      title: 'Installation',
      description: 'Step-by-step guides for solar panel installation, from planning to commissioning.',
      icon: '🔧',
      count: 42
    },
    {
      id: 'maintenance',
      title: 'Maintenance',
      description: 'Best practices for maintaining solar systems and maximizing their lifespan.',
      icon: '🛠️',
      count: 28
    },
    {
      id: 'net-metering',
      title: 'Net Metering',
      description: 'Understanding net metering regulations and how to maximize your solar investment.',
      icon: '📊',
      count: 19
    },
    {
      id: 'incentives',
      title: 'Incentives',
      description: 'Guides to federal, state, and local solar incentives and tax credits.',
      icon: '💰',
      count: 35
    },
    {
      id: 'troubleshooting',
      title: 'Troubleshooting',
      description: 'Common issues and solutions for solar systems and equipment.',
      icon: '❓',
      count: 56
    },
    {
      id: 'error-codes',
      title: 'Error Codes',
      description: 'Diagnose and resolve error codes for inverters and other solar equipment.',
      icon: '⚠️',
      count: 127
    }
  ];

  const featuredGuides = [
    {
      id: 'guide-1',
      title: 'Complete Guide to Solar Panel Installation',
      description: 'A comprehensive step-by-step guide covering everything from site assessment to grid connection.',
      date: 'Jan 15, 2026',
      readTime: '12 min'
    },
    {
      id: 'guide-2',
      title: 'Maximizing Solar System Performance',
      description: 'Tips and techniques to optimize your solar system for maximum energy production.',
      date: 'Jan 10, 2026',
      readTime: '8 min'
    },
    {
      id: 'guide-3',
      title: 'Understanding Net Metering Policies',
      description: 'A detailed explanation of net metering laws across different regions and how they affect your savings.',
      date: 'Jan 5, 2026',
      readTime: '10 min'
    },
    {
      id: 'guide-4',
      title: 'Common Solar Installation Mistakes',
      description: 'Avoid costly errors with our guide to the most common mistakes in solar installations.',
      date: 'Dec 28, 2025',
      readTime: '6 min'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-space-black via-navy-900 to-space-black text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-space-black/80 backdrop-blur-md border-b border-navy-800">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-electric-blue to-neon-cyan rounded-lg flex items-center justify-center">
              <span className="font-bold text-space-black">SH</span>
            </div>
            <Link href="/">
              <span className="text-xl font-bold bg-gradient-to-r from-electric-blue to-neon-cyan bg-clip-text text-transparent">
                SunHarbor
              </span>
            </Link>
          </div>

          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="hover:text-electric-blue transition-colors">Home</Link>
            <Link href="/solutions" className="hover:text-electric-blue transition-colors">Solutions</Link>
            <Link href="/calculator" className="hover:text-electric-blue transition-colors">Calculator</Link>
            <Link href="/products" className="hover:text-electric-blue transition-colors">Products</Link>
            <Link href="/guides" className="text-electric-blue">Guides</Link>
            <Link href="/news" className="hover:text-electric-blue transition-colors">News</Link>
            <Link href="/contact" className="hover:text-electric-blue transition-colors">Contact</Link>
          </nav>
        </div>
      </header>

      <main className="pt-20 pb-20">
        {/* Hero Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-electric-blue to-neon-cyan bg-clip-text text-transparent">
              Guides & Knowledge Center
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Learn about solar installation, maintenance, net metering, incentives, troubleshooting, and more with our comprehensive guides.
            </p>
          </div>
        </section>

        {/* Search Bar */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search guides by topic, keyword, or category..."
                  className="w-full p-4 bg-space-dark border border-navy-700 rounded-lg pl-12 focus:outline-none focus:ring-2 focus:ring-electric-blue"
                />
                <svg 
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" 
                  width="20" 
                  height="20" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-12 text-center text-electric-blue">Guide Categories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {categories.map(category => (
                <GuideCategory
                  key={category.id}
                  title={category.title}
                  description={category.description}
                  icon={category.icon}
                  count={category.count}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Featured Guides */}
        <section className="py-16 bg-space-dark/30">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-2xl font-bold text-electric-blue">Featured Guides</h2>
              <Link href="/guides/all" className="text-electric-blue hover:underline">View All →</Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredGuides.map(guide => (
                <GuideCard
                  key={guide.id}
                  title={guide.title}
                  description={guide.description}
                  date={guide.date}
                  readTime={guide.readTime}
                />
              ))}
            </div>
          </div>
        </section>

        {/* SEO Content Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center text-electric-blue">Renewable Energy Insights</h2>
            
            <div className="prose prose-invert max-w-none">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <h3 className="text-xl font-bold text-solar-yellow mb-4">The Future of Solar Technology</h3>
                  <p className="text-gray-300 mb-4">
                    The solar industry continues to evolve rapidly with new technologies emerging regularly. Perovskite cells, 
                    bifacial panels, and advanced inverter technologies are driving efficiency improvements and cost reductions.
                  </p>
                  <p className="text-gray-300">
                    Stay informed about the latest developments and how they might impact your solar investment decisions 
                    with our regularly updated guides and market analysis.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-solar-yellow mb-4">Maximizing Return on Investment</h3>
                  <p className="text-gray-300 mb-4">
                    Understanding the factors that influence solar ROI is crucial for making informed decisions. Location, 
                    system size, orientation, and local policies all play significant roles in determining your investment's success.
                  </p>
                  <p className="text-gray-300">
                    Our comprehensive guides cover everything from choosing the right equipment to optimizing system design 
                    for maximum energy production and financial returns.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6 text-electric-blue">Need Expert Guidance?</h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
              Our team of renewable energy experts can provide personalized advice for your specific situation.
            </p>
            <Link 
              href="/contact" 
              className="inline-block px-8 py-4 bg-gradient-to-r from-electric-blue to-neon-cyan text-space-black font-bold rounded-lg hover:opacity-90 transition-opacity"
            >
              Contact Our Experts
            </Link>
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