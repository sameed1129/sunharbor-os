import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us - SunHarbor Renewable Energy Intelligence',
  description: 'Get in touch with our renewable energy experts for consultations, partnerships, and support.',
};

export default function ContactPage() {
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
            <Link href="/guides" className="hover:text-electric-blue transition-colors">Guides</Link>
            <Link href="/news" className="hover:text-electric-blue transition-colors">News</Link>
            <Link href="/contact" className="text-electric-blue">Contact</Link>
          </nav>
        </div>
      </header>

      <main className="pt-20 pb-20">
        {/* Hero Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-electric-blue to-neon-cyan bg-clip-text text-transparent">
              Contact Our Renewable Energy Experts
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Get in touch with our team for consultations, partnerships, support, or to learn more about our renewable energy intelligence platform.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Contact Information */}
              <div>
                <h2 className="text-3xl font-bold mb-8 text-electric-blue">Get in Touch</h2>
                
                <div className="space-y-8">
                  <div className="flex items-start">
                    <div className="text-2xl mr-4">📞</div>
                    <div>
                      <h3 className="text-xl font-bold text-solar-yellow mb-2">Phone</h3>
                      <a 
                        href="tel:+92-335-390-3791" 
                        className="text-gray-300 hover:text-electric-blue transition-colors"
                      >
                        +92-335-390-3791
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="text-2xl mr-4">💬</div>
                    <div>
                      <h3 className="text-xl font-bold text-solar-yellow mb-2">WhatsApp</h3>
                      <a 
                        href="https://wa.me/923039240414" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-gray-300 hover:text-electric-blue transition-colors"
                      >
                        Message us on WhatsApp
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="text-2xl mr-4">📘</div>
                    <div>
                      <h3 className="text-xl font-bold text-solar-yellow mb-2">Facebook</h3>
                      <a 
                        href="https://www.facebook.com/share/1H6nzkFay3/?mibextid=wwXIfr" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-gray-300 hover:text-electric-blue transition-colors"
                      >
                        Visit our Facebook page
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="text-2xl mr-4">📸</div>
                    <div>
                      <h3 className="text-xl font-bold text-solar-yellow mb-2">Instagram</h3>
                      <a 
                        href="https://instagram.com/sunharbor.energy" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-gray-300 hover:text-electric-blue transition-colors"
                      >
                        Follow us on Instagram
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="text-2xl mr-4">💼</div>
                    <div>
                      <h3 className="text-xl font-bold text-solar-yellow mb-2">LinkedIn</h3>
                      <a 
                        href="https://www.linkedin.com/company/109394659/admin/dashboard/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-gray-300 hover:text-electric-blue transition-colors"
                      >
                        Connect on LinkedIn
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="text-2xl mr-4">📧</div>
                    <div>
                      <h3 className="text-xl font-bold text-solar-yellow mb-2">Email</h3>
                      <a 
                        href="mailto:info@sunharbor.energy" 
                        className="text-gray-300 hover:text-electric-blue transition-colors"
                      >
                        info@sunharbor.energy
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Contact Form */}
              <div>
                <h2 className="text-3xl font-bold mb-8 text-electric-blue">Send Us a Message</h2>
                
                <form className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-gray-300 mb-2">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      className="w-full p-4 bg-space-dark border border-navy-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue"
                      placeholder="John Doe"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-gray-300 mb-2">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      className="w-full p-4 bg-space-dark border border-navy-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue"
                      placeholder="john@example.com"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-gray-300 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      className="w-full p-4 bg-space-dark border border-navy-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue"
                      placeholder="+1 234 567 890"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-gray-300 mb-2">Subject</label>
                    <select
                      id="subject"
                      className="w-full p-4 bg-space-dark border border-navy-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue"
                    >
                      <option value="">Select a subject</option>
                      <option value="consultation">Consultation Request</option>
                      <option value="partnership">Partnership Inquiry</option>
                      <option value="support">Technical Support</option>
                      <option value="product">Product Information</option>
                      <option value="general">General Inquiry</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-gray-300 mb-2">Message</label>
                    <textarea
                      id="message"
                      rows={5}
                      className="w-full p-4 bg-space-dark border border-navy-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue"
                      placeholder="Tell us about your renewable energy project or inquiry..."
                    ></textarea>
                  </div>
                  
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="consent"
                      className="mr-2 h-5 w-5 text-electric-blue rounded focus:ring-electric-blue"
                    />
                    <label htmlFor="consent" className="text-gray-300">
                      I agree to receive communications from SunHarbor regarding renewable energy solutions.
                    </label>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-electric-blue to-neon-cyan text-space-black font-bold rounded-lg hover:opacity-90 transition-opacity"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Additional Services */}
        <section className="py-16 bg-space-dark/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center text-electric-blue">Additional Services</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6 bg-space-dark rounded-xl glass-card text-center">
                <div className="text-4xl mb-4">👷‍♂️</div>
                <h3 className="text-xl font-bold text-solar-yellow mb-2">Installer Signup</h3>
                <p className="text-gray-300 mb-4">Join our network of certified installers and gain access to exclusive resources.</p>
                <Link 
                  href="/contact?service=installer-signup" 
                  className="inline-block px-4 py-2 bg-electric-blue text-space-black rounded-lg hover:opacity-90 transition-opacity"
                >
                  Sign Up Now
                </Link>
              </div>
              
              <div className="p-6 bg-space-dark rounded-xl glass-card text-center">
                <div className="text-4xl mb-4">💼</div>
                <h3 className="text-xl font-bold text-solar-yellow mb-2">Investor Inquiries</h3>
                <p className="text-gray-300 mb-4">Explore investment opportunities in the renewable energy sector.</p>
                <Link 
                  href="/contact?service=investor" 
                  className="inline-block px-4 py-2 bg-electric-blue text-space-black rounded-lg hover:opacity-90 transition-opacity"
                >
                  Learn More
                </Link>
              </div>
              
              <div className="p-6 bg-space-dark rounded-xl glass-card text-center">
                <div className="text-4xl mb-4">🤝</div>
                <h3 className="text-xl font-bold text-solar-yellow mb-2">Partnership Opportunities</h3>
                <p className="text-gray-300 mb-4">Partner with us to expand your renewable energy business reach.</p>
                <Link 
                  href="/contact?service=partnership" 
                  className="inline-block px-4 py-2 bg-electric-blue text-space-black rounded-lg hover:opacity-90 transition-opacity"
                >
                  Explore Partnerships
                </Link>
              </div>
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