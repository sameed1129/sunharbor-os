import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Renewable Energy News - SunHarbor Renewable Energy Intelligence',
  description: 'Stay updated with the latest renewable energy news, market trends, and technological advancements.',
};

const NewsArticle = ({ 
  title, 
  excerpt, 
  date,
  category,
  readTime
}: { 
  title: string; 
  excerpt: string; 
  date: string;
  category: string;
  readTime: string;
}) => {
  return (
    <Link href={`/news/${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="bg-space-dark rounded-xl glass-card border border-navy-700 p-6 hover:border-electric-blue transition-all">
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs bg-navy-800 px-2 py-1 rounded text-electric-blue">{category}</span>
          <span className="text-xs text-gray-400">{readTime} read</span>
        </div>
        <h3 className="text-xl font-bold text-electric-blue mb-3">{title}</h3>
        <p className="text-gray-300 mb-4">{excerpt}</p>
        <div className="text-sm text-gray-400">{date}</div>
      </div>
    </Link>
  );
};

export default function NewsPage() {
  const newsArticles = [
    {
      id: 'article-1',
      title: 'Global Solar Capacity Reaches New Milestone',
      excerpt: 'Worldwide solar installations surpass 2 TW capacity, marking a significant milestone in renewable energy adoption.',
      date: 'Jan 15, 2026',
      category: 'Market',
      readTime: '4 min'
    },
    {
      id: 'article-2',
      title: 'New Inverter Technology Improves Efficiency',
      excerpt: 'Advanced inverter technology increases solar panel efficiency by 15%, reducing costs for residential installations.',
      date: 'Jan 12, 2026',
      category: 'Technology',
      readTime: '5 min'
    },
    {
      id: 'article-3',
      title: 'Battery Storage Market Grows Exponentially',
      excerpt: 'Energy storage solutions see unprecedented demand as grid stability becomes critical for renewable integration.',
      date: 'Jan 10, 2026',
      category: 'Market',
      readTime: '6 min'
    },
    {
      id: 'article-4',
      title: 'Government Announces New Solar Incentives',
      excerpt: 'Federal and state governments introduce enhanced tax credits and rebates for solar installations in 2026.',
      date: 'Jan 8, 2026',
      category: 'Policy',
      readTime: '3 min'
    },
    {
      id: 'article-5',
      title: 'Perovskite Cells Break New Efficiency Records',
      excerpt: 'Researchers achieve 31% efficiency with perovskite-silicon tandem solar cells, promising cheaper and more efficient panels.',
      date: 'Jan 5, 2026',
      category: 'Technology',
      readTime: '7 min'
    },
    {
      id: 'article-6',
      title: 'Commercial Solar Adoption Accelerates',
      excerpt: 'Major corporations commit to 100% renewable energy, driving commercial solar installations worldwide.',
      date: 'Jan 3, 2026',
      category: 'Business',
      readTime: '5 min'
    }
  ];

  const categories = [
    { name: 'All', count: 128 },
    { name: 'Technology', count: 32 },
    { name: 'Market', count: 45 },
    { name: 'Policy', count: 18 },
    { name: 'Business', count: 23 },
    { name: 'Research', count: 10 }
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
            <Link href="/guides" className="hover:text-electric-blue transition-colors">Guides</Link>
            <Link href="/news" className="text-electric-blue">News</Link>
            <Link href="/contact" className="hover:text-electric-blue transition-colors">Contact</Link>
          </nav>
        </div>
      </header>

      <main className="pt-20 pb-20">
        {/* Hero Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-electric-blue to-neon-cyan bg-clip-text text-transparent">
              Renewable Energy News
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Stay updated with the latest renewable energy news, market trends, and technological advancements.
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
                  placeholder="Search news by topic, keyword, or category..."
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

        {/* Category Filter */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map(category => (
                <button 
                  key={category.name}
                  className={`px-4 py-2 rounded-lg ${
                    category.name === 'All' 
                      ? 'bg-gradient-to-r from-electric-blue to-neon-cyan text-space-black font-bold' 
                      : 'bg-space-dark border border-navy-700 hover:bg-navy-800'
                  }`}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* News Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {newsArticles.map(article => (
                <NewsArticle
                  key={article.id}
                  title={article.title}
                  excerpt={article.excerpt}
                  date={article.date}
                  category={article.category}
                  readTime={article.readTime}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Pagination */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="flex justify-center">
              <div className="flex space-x-2">
                <button className="px-4 py-2 bg-space-dark border border-navy-700 rounded-lg hover:bg-navy-800">Previous</button>
                <button className="px-4 py-2 bg-gradient-to-r from-electric-blue to-neon-cyan text-space-black font-bold rounded-lg">1</button>
                <button className="px-4 py-2 bg-space-dark border border-navy-700 rounded-lg hover:bg-navy-800">2</button>
                <button className="px-4 py-2 bg-space-dark border border-navy-700 rounded-lg hover:bg-navy-800">3</button>
                <button className="px-4 py-2 bg-space-dark border border-navy-700 rounded-lg hover:bg-navy-800">Next</button>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="py-16 bg-space-dark/30">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6 text-electric-blue">Stay Updated</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter for weekly updates on renewable energy news and insights.
            </p>
            
            <div className="max-w-xl mx-auto flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-grow p-4 bg-space-dark border border-navy-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue"
              />
              <button className="px-6 py-4 bg-gradient-to-r from-electric-blue to-neon-cyan text-space-black font-bold rounded-lg hover:opacity-90 transition-opacity">
                Subscribe
              </button>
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