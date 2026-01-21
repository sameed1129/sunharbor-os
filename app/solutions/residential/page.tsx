import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Residential Solar Solutions - SunHarbor',
  description: 'Complete residential solar solutions with custom designs, optimal sizing, and maximum ROI calculations.',
};

export default function ResidentialSolarPage() {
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
              Residential Solar Solutions
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Complete solar solutions for homes with custom designs, optimal sizing, and maximum ROI calculations.
            </p>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6 text-electric-blue">Custom Solar Designs for Your Home</h2>
                <p className="text-gray-300 mb-6">
                  Every home is unique, and so should be your solar solution. Our advanced design tools analyze your roof layout, 
                  shading patterns, and energy consumption to create the perfect solar array for your needs.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="text-electric-blue mr-2">✓</span>
                    <span>Free roof analysis and design consultation</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-electric-blue mr-2">✓</span>
                    <span>Optimal panel placement for maximum efficiency</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-electric-blue mr-2">✓</span>
                    <span>Customized energy production estimates</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-electric-blue mr-2">✓</span>
                    <span>Permitting and installation support</span>
                  </li>
                </ul>
              </div>
              <div className="bg-space-dark rounded-xl glass-card p-6 flex justify-center">
                <div className="bg-gray-800 border-2 border-dashed rounded-xl w-full h-64 flex items-center justify-center text-gray-500">
                  Residential Solar Design Visualization
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cost & ROI Section */}
        <section className="py-16 bg-space-dark/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-electric-blue">Cost & Return on Investment</h2>
              <p className="text-gray-300 max-w-2xl mx-auto">
                See how much you can save with residential solar and how quickly your investment will pay for itself.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-space-dark p-6 rounded-xl glass-card">
                <h3 className="text-xl font-bold text-solar-yellow mb-4">Average Installation Cost</h3>
                <div className="text-3xl font-bold text-electric-blue">$15,000 - $25,000</div>
                <p className="text-gray-400 mt-2">After federal tax credits and rebates</p>
              </div>
              
              <div className="bg-space-dark p-6 rounded-xl glass-card">
                <h3 className="text-xl font-bold text-solar-yellow mb-4">Payback Period</h3>
                <div className="text-3xl font-bold text-electric-blue">6-8 years</div>
                <p className="text-gray-400 mt-2">Depending on local electricity rates</p>
              </div>
              
              <div className="bg-space-dark p-6 rounded-xl glass-card">
                <h3 className="text-xl font-bold text-solar-yellow mb-4">25-Year Savings</h3>
                <div className="text-3xl font-bold text-electric-blue">$20,000 - $40,000</div>
                <p className="text-gray-400 mt-2">Estimated lifetime savings</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center text-electric-blue">Frequently Asked Questions</h2>
            
            <div className="max-w-3xl mx-auto space-y-6">
              <div className="bg-space-dark p-6 rounded-xl glass-card">
                <h3 className="text-xl font-bold text-solar-yellow mb-2">How long does a residential solar installation take?</h3>
                <p className="text-gray-300">Most residential installations are completed within 1-3 days after all permits are approved. The entire process from design to activation typically takes 30-45 days.</p>
              </div>
              
              <div className="bg-space-dark p-6 rounded-xl glass-card">
                <h3 className="text-xl font-bold text-solar-yellow mb-2">Will solar panels work during a power outage?</h3>
                <p className="text-gray-300">Standard grid-tied systems shut down during outages for safety. With battery storage or a backup inverter, you can maintain power during outages.</p>
              </div>
              
              <div className="bg-space-dark p-6 rounded-xl glass-card">
                <h3 className="text-xl font-bold text-solar-yellow mb-2">What maintenance do solar panels require?</h3>
                <p className="text-gray-300">Solar panels require minimal maintenance. Occasional cleaning and annual inspections are typically sufficient to maintain optimal performance.</p>
              </div>
              
              <div className="bg-space-dark p-6 rounded-xl glass-card">
                <h3 className="text-xl font-bold text-solar-yellow mb-2">How much roof space do I need for solar?</h3>
                <p className="text-gray-300">As a general rule, you need about 100 square feet of roof space per 1 kW of solar capacity. A typical 6 kW system requires approximately 600 square feet.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6 text-electric-blue">Start Your Solar Journey Today</h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
              Get a free custom solar design and quote for your home.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/calculator" 
                className="px-8 py-4 bg-gradient-to-r from-electric-blue to-neon-cyan text-space-black font-bold rounded-lg hover:opacity-90 transition-opacity"
              >
                Calculate Your Solar Potential
              </Link>
              
              <Link 
                href="/contact" 
                className="px-8 py-4 bg-space-dark border border-navy-700 text-electric-blue font-bold rounded-lg hover:bg-navy-800 transition-colors"
              >
                Request Consultation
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