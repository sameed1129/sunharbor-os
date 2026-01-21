import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Products Database - SunHarbor Renewable Energy Intelligence',
  description: 'Browse our comprehensive database of solar panels, inverters, batteries, and accessories for renewable energy projects.',
};

const ProductCategory = ({ 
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
    <Link href={`/products/${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="p-6 bg-space-dark rounded-xl glass-card hover:border-electric-blue transition-all duration-300 border border-navy-700 group">
        <div className="flex items-center justify-between mb-4">
          <div className="text-3xl">{icon}</div>
          <div className="text-sm bg-navy-800 px-3 py-1 rounded-full text-electric-blue">{count} products</div>
        </div>
        <h3 className="text-xl font-bold text-electric-blue mb-2 group-hover:text-solar-yellow transition-colors">{title}</h3>
        <p className="text-gray-300">{description}</p>
      </div>
    </Link>
  );
};

const ProductCard = ({ 
  name, 
  brand, 
  specs, 
  price,
  category
}: { 
  name: string; 
  brand: string; 
  specs: string; 
  price: string;
  category: string;
}) => {
  return (
    <Link href={`/products/${category}/${name.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="bg-space-dark rounded-xl glass-card border border-navy-700 p-5 hover:border-electric-blue transition-all">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-bold text-electric-blue">{name}</h3>
          <span className="text-solar-yellow font-bold">{price}</span>
        </div>
        <p className="text-sm text-gray-400 mb-3">{brand}</p>
        <p className="text-gray-300 text-sm mb-4">{specs}</p>
        <div className="flex justify-between items-center">
          <span className="text-xs bg-navy-800 px-2 py-1 rounded text-gray-300">{category}</span>
          <button className="text-xs bg-electric-blue text-space-black px-3 py-1 rounded hover:opacity-90">
            Details
          </button>
        </div>
      </div>
    </Link>
  );
};

export default function ProductsPage() {
  const categories = [
    {
      id: 'panels',
      title: 'Solar Panels',
      description: 'High-efficiency solar panels from leading manufacturers with various wattages and technologies.',
      icon: '☀️',
      count: 1240
    },
    {
      id: 'inverters',
      title: 'Inverters',
      description: 'String inverters, microinverters, and power optimizers for optimal energy conversion.',
      icon: '⚡',
      count: 890
    },
    {
      id: 'batteries',
      title: 'Battery Storage',
      description: 'Lithium-ion and other battery solutions for energy storage and backup power.',
      icon: '🔋',
      count: 320
    },
    {
      id: 'accessories',
      title: 'Accessories',
      description: 'Mounting systems, cables, connectors, and other essential components for installations.',
      icon: '🔧',
      count: 1560
    }
  ];

  const featuredProducts = [
    {
      id: 'panel-1',
      name: 'SunPower Maxeon 3',
      brand: 'SunPower',
      specs: '400W, 22.6% efficiency, 25-year warranty',
      price: '$0.75/W',
      category: 'panels'
    },
    {
      id: 'inverter-1',
      name: 'Enphase IQ8',
      brand: 'Enphase',
      specs: 'Microinverter, 250W, 25-year warranty',
      price: '$125/unit',
      category: 'inverters'
    },
    {
      id: 'battery-1',
      name: 'Tesla Powerwall 2',
      brand: 'Tesla',
      specs: '13.5kWh, 5kW continuous, 10-year warranty',
      price: '$10,500',
      category: 'batteries'
    },
    {
      id: 'mounting-1',
      name: 'IronRidge Ground Mount',
      brand: 'IronRidge',
      specs: 'Aluminum, 1500V rated, wind resistant',
      price: '$15/ft',
      category: 'accessories'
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
            <Link href="/products" className="text-electric-blue">Products</Link>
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
              Products Database
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Browse our comprehensive database of solar panels, inverters, batteries, and accessories for renewable energy projects.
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
                  placeholder="Search products by name, brand, or specifications..."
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
            <h2 className="text-2xl font-bold mb-12 text-center text-electric-blue">Product Categories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {categories.map(category => (
                <ProductCategory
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

        {/* Featured Products */}
        <section className="py-16 bg-space-dark/30">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-2xl font-bold text-electric-blue">Featured Products</h2>
              <Link href="/products/all" className="text-electric-blue hover:underline">View All →</Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  name={product.name}
                  brand={product.brand}
                  specs={product.specs}
                  price={product.price}
                  category={product.category}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Product Features */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-16 text-center text-electric-blue">Why Our Product Database?</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6 text-center">
                <div className="text-4xl mb-4">📊</div>
                <h3 className="text-xl font-bold text-solar-yellow mb-2">Comprehensive Specs</h3>
                <p className="text-gray-300">Detailed technical specifications for accurate system design and comparison.</p>
              </div>
              
              <div className="p-6 text-center">
                <div className="text-4xl mb-4">🔄</div>
                <h3 className="text-xl font-bold text-solar-yellow mb-2">Regular Updates</h3>
                <p className="text-gray-300">Our database is updated daily with the latest products and pricing information.</p>
              </div>
              
              <div className="p-6 text-center">
                <div className="text-4xl mb-4">🔗</div>
                <h3 className="text-xl font-bold text-solar-yellow mb-2">Direct Links</h3>
                <p className="text-gray-300">Direct purchasing links and compatibility information for seamless procurement.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6 text-electric-blue">Looking for Specific Products?</h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
              Our product database is continuously updated with the latest renewable energy equipment.
            </p>
            <Link 
              href="/contact" 
              className="inline-block px-8 py-4 bg-gradient-to-r from-electric-blue to-neon-cyan text-space-black font-bold rounded-lg hover:opacity-90 transition-opacity"
            >
              Request Product Information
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