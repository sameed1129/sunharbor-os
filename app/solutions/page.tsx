import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Solutions - SunHarbor Renewable Energy Intelligence',
  description: 'Explore our comprehensive renewable energy solutions for residential, commercial, industrial, battery storage, and EV charging applications.',
};

const SolutionCard = ({ 
  title, 
  description, 
  icon, 
  href,
  color
}: { 
  title: string; 
  description: string; 
  icon: string; 
  href: string;
  color: string;
}) => {
  return (
    <Link href={href}>
      <div className={`p-6 bg-space-dark rounded-xl glass-card hover:border-${color} transition-all duration-300 border border-navy-700 group`}>
        <div className="text-4xl mb-4">{icon}</div>
        <h3 className="text-xl font-bold text-electric-blue mb-2 group-hover:text-solar-yellow transition-colors">{title}</h3>
        <p className="text-gray-300 mb-4">{description}</p>
        <div className="text-electric-blue font-medium group-hover:text-solar-yellow transition-colors">
          Learn More →
        </div>
      </div>
    </Link>
  );
};

export default function SolutionsPage() {
  const solutions = [
    {
      id: 'residential',
      title: 'Residential Solar',
      description: 'Complete solar solutions for homes with custom designs, optimal sizing, and maximum ROI calculations.',
      icon: '🏠',
      href: '/solutions/residential',
      color: 'electric-blue'
    },
    {
      id: 'commercial',
      title: 'Commercial Solar',
      description: 'Scalable solar installations for businesses with detailed financial modeling and energy savings projections.',
      icon: '🏢',
      href: '/solutions/commercial',
      color: 'solar-yellow'
    },
    {
      id: 'industrial',
      title: 'Industrial Solar',
      description: 'Large-scale solar projects for manufacturing and industrial facilities with grid integration expertise.',
      icon: '🏭',
      href: '/solutions/industrial',
      color: 'success-green'
    },
    {
      id: 'storage',
      title: 'Battery Storage',
      description: 'Energy storage solutions to maximize self-consumption and provide backup power during outages.',
      icon: '🔋',
      href: '/solutions/storage',
      color: 'neon-cyan'
    },
    {
      id: 'ev',
      title: 'EV Charging',
      description: 'Solar-powered electric vehicle charging stations with smart load management and scheduling features.',
      icon: '🚗',
      href: '/solutions/ev',
      color: 'ai-purple'
    },
    {
      id: 'net-metering',
      title: 'Net Metering',
      description: 'Expert guidance on net metering regulations and how to maximize your solar investment through utility programs.',
      icon: '⚡',
      href: '/solutions/net-metering',
      color: 'electric-blue'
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
            <Link href="/solutions" className="text-electric-blue">Solutions</Link>
            <Link href="/calculator" className="hover:text-electric-blue transition-colors">Calculator</Link>
            <Link href="/products" className="hover:text-electric-blue transition-colors">Products</Link>
            <Link href="/guides" className="hover:text-electric-blue transition-colors">Guides</Link>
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
              Comprehensive Renewable Energy Solutions
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              From residential rooftops to industrial complexes, we provide end-to-end renewable energy solutions tailored to your specific needs.
            </p>
          </div>
        </section>

        {/* Solutions Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {solutions.map((solution) => (
                <SolutionCard
                  key={solution.id}
                  title={solution.title}
                  description={solution.description}
                  icon={solution.icon}
                  href={solution.href}
                  color={solution.color}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Value Proposition */}
        <section className="py-16 bg-space-dark/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6 text-electric-blue">Why Choose Our Solutions?</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                <div className="p-6">
                  <div className="text-4xl mb-4">🎯</div>
                  <h3 className="text-xl font-bold text-solar-yellow mb-2">Precision Engineering</h3>
                  <p className="text-gray-300">Our designs maximize energy output while minimizing costs and installation complexity.</p>
                </div>
                <div className="p-6">
                  <div className="text-4xl mb-4">💰</div>
                  <h3 className="text-xl font-bold text-solar-yellow mb-2">Maximum ROI</h3>
                  <p className="text-gray-300">Detailed financial modeling ensures your investment pays off quickly and efficiently.</p>
                </div>
                <div className="p-6">
                  <div className="text-4xl mb-4">🔧</div>
                  <h3 className="text-xl font-bold text-solar-yellow mb-2">End-to-End Support</h3>
                  <p className="text-gray-300">From initial consultation to ongoing maintenance, we support your entire journey.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6 text-electric-blue">Ready to Explore Your Options?</h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
              Our renewable energy experts are ready to help you find the perfect solution for your needs.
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