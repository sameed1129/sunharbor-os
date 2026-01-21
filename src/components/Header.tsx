'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X, Calculator, Sun, MapPin, Phone, MessageSquare, Mail, Globe, Users, Zap, Wrench, Building, Grid3X3, Newspaper, Briefcase, Info, Contact } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/', icon: Sun },
    { name: 'Solutions', href: '/solutions', icon: Zap },
    { name: 'Calculator', href: '/calculator', icon: Calculator },
    { name: 'Design Tools', href: '/design-tools', icon: Wrench },
    { name: 'Projects', href: '/projects', icon: Building },
    { name: 'Products', href: '/products', icon: Grid3X3 },
    { name: 'News', href: '/news', icon: Newspaper },
    { name: 'Community', href: '/community', icon: Users },
    { name: 'About', href: '/about', icon: Info },
    { name: 'Contact', href: '/contact', icon: Contact },
  ];

  const contactInfo = [
    { label: 'Call', value: '+92-335-3903791', icon: Phone, href: 'tel:+92-335-3903791' },
    { label: 'WhatsApp', value: '+923039240414', icon: MessageSquare, href: 'https://wa.me/923039240414' },
    { label: 'Email', value: 'info@thesunharbor.com', icon: Mail, href: 'mailto:info@thesunharbor.com' },
    { label: 'Location', value: 'Pakistan', icon: MapPin, href: '#' },
  ];

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-primary-500 w-10 h-10 rounded-lg flex items-center justify-center">
              <Sun className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold text-gray-800">SunHarbor</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="mx-1 px-3 py-2 rounded-lg text-gray-700 hover:bg-primary-100 hover:text-primary-600 transition-colors flex items-center gap-1"
              >
                <link.icon className="w-4 h-4" />
                <span>{link.name}</span>
              </Link>
            ))}
          </nav>

          {/* Primary CTA - Calculator */}
          <Link 
            href="/calculator" 
            className="hidden md:flex items-center bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors"
          >
            <Calculator className="w-4 h-4 mr-2" />
            Solar Calculator
          </Link>

          {/* Contact Info (Hidden on mobile) */}
          <div className="hidden lg:flex items-center space-x-4">
            {contactInfo.map((item, index) => (
              <Link 
                key={index} 
                href={item.href} 
                className="flex items-center text-sm text-gray-600 hover:text-primary-600"
              >
                <item.icon className="w-4 h-4 mr-1" />
                <span>{item.value}</span>
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="px-3 py-2 rounded-lg text-gray-700 hover:bg-primary-100 hover:text-primary-600 transition-colors flex items-center gap-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <link.icon className="w-4 h-4" />
                  <span>{link.name}</span>
                </Link>
              ))}
              
              <div className="pt-4 border-t border-gray-200">
                <h3 className="text-sm font-semibold text-gray-500 mb-2">Contact Info</h3>
                {contactInfo.map((item, index) => (
                  <Link 
                    key={index} 
                    href={item.href} 
                    className="flex items-center text-sm text-gray-600 py-1 hover:text-primary-600"
                  >
                    <item.icon className="w-4 h-4 mr-2" />
                    <span>{item.value}</span>
                  </Link>
                ))}
              </div>
              
              <Link 
                href="/calculator" 
                className="mt-4 flex items-center justify-center bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors"
              >
                <Calculator className="w-4 h-4 mr-2" />
                Solar Calculator
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;