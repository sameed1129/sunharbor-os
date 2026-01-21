import Link from 'next/link';
import { Phone, MessageSquare, Mail, MapPin, Globe, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { name: 'Facebook', icon: Facebook, url: 'https://www.facebook.com/share/1H6nzkFay3/?mibextid=wwXIfr' },
    { name: 'Instagram', icon: Instagram, url: 'https://instagram.com/sunharbor.energy' },
    { name: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/company/109394659/admin/dashboard/' },
  ];

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'Solutions', href: '/solutions' },
    { name: 'Solar Calculator', href: '/calculator' },
    { name: 'Design Tools', href: '/design-tools' },
    { name: 'Projects', href: '/projects' },
    { name: 'Products', href: '/products' },
    { name: 'News', href: '/news' },
    { name: 'Community', href: '/community' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const legalLinks = [
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms of Service', href: '/terms-of-service' },
    { name: 'Cookie Policy', href: '/cookie-policy' },
    { name: 'Disclaimer', href: '/disclaimer' },
  ];

  return (
    <footer className="bg-dark-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-primary-500 w-8 h-8 rounded-lg flex items-center justify-center">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">SunHarbor</span>
            </div>
            <p className="text-gray-300 mb-4">
              The world's most trusted solar decision platform. Professional-grade solar calculator, global renewable energy intelligence, and lead generation system.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a 
                  key={index} 
                  href={social.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-primary-400 transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-gray-300 hover:text-primary-400 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              {legalLinks.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-gray-300 hover:text-primary-400 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <Phone className="w-5 h-5 mt-0.5 mr-3 text-primary-400" />
                <span className="text-gray-300">+92-335-3903791</span>
              </li>
              <li className="flex items-start">
                <MessageSquare className="w-5 h-5 mt-0.5 mr-3 text-primary-400" />
                <a href="https://wa.me/923039240414" className="text-gray-300 hover:text-primary-400 transition-colors">
                  WhatsApp: +923039240414
                </a>
              </li>
              <li className="flex items-start">
                <Mail className="w-5 h-5 mt-0.5 mr-3 text-primary-400" />
                <a href="mailto:info@thesunharbor.com" className="text-gray-300 hover:text-primary-400 transition-colors">
                  info@thesunharbor.com
                </a>
              </li>
              <li className="flex items-start">
                <Globe className="w-5 h-5 mt-0.5 mr-3 text-primary-400" />
                <a href="https://thesunharbor.com" className="text-gray-300 hover:text-primary-400 transition-colors">
                  thesunharbor.com
                </a>
              </li>
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mt-0.5 mr-3 text-primary-400" />
                <span className="text-gray-300">Pakistan</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Trust Text and AdSense Placeholder */}
        <div className="border-t border-gray-700 pt-8 mb-8">
          <div className="text-center text-gray-400 text-sm mb-6">
            <p>SunHarbor is the world's most trusted solar decision platform. We combine professional-grade solar calculations with global renewable energy intelligence.</p>
          </div>
          
          {/* AdSense Placeholder */}
          <div className="bg-gray-800 rounded-lg p-4 text-center text-gray-500 text-sm mb-8">
            <p>[Google AdSense - Footer]</p>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} SunHarbor. All rights reserved. | Designed to help users understand solar correctly and provide accurate system sizing.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;