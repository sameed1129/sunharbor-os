import Link from 'next/link';
import { Calculator, Wrench, Users, Zap, Globe, Shield } from 'lucide-react';

const CtaSection = () => {
  const stats = [
    { value: "200K", label: "Year 1 Target", icon: Zap },
    { value: "50+", label: "Countries", icon: Globe },
    { value: "99%", label: "Accuracy", icon: Shield },
    { value: "24/7", label: "Support", icon: Users }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Harness the Power of <span className="text-primary-200">Solar Energy?</span>
          </h2>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            Join thousands of satisfied customers who've made the switch to solar with confidence using SunHarbor's professional tools.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="flex justify-center mb-3">
                <div className="bg-primary-500 p-3 rounded-lg">
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-primary-200">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Main CTA */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-6">
            Start Your Solar Journey Today
          </h3>
          <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
            Get an accurate solar calculation tailored to your specific needs, appliances, and location. 
            Discover potential savings and payback periods in minutes.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              href="/calculator" 
              className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-lg"
            >
              <Calculator className="w-5 h-5" />
              Calculate Solar Potential
            </Link>
            
            <Link 
              href="/design-tools" 
              className="bg-transparent border-2 border-white hover:bg-white/10 font-semibold py-4 px-8 rounded-lg flex items-center justify-center gap-2 transition-colors"
            >
              <Wrench className="w-5 h-5" />
              Design Your System
            </Link>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center text-primary-200">
          <p className="mb-4">Trusted by homeowners, businesses, and solar professionals worldwide</p>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="flex items-center">
              <Shield className="w-5 h-5 mr-2" />
              <span>Secure & Private</span>
            </div>
            <div className="flex items-center">
              <Globe className="w-5 h-5 mr-2" />
              <span>Global Coverage</span>
            </div>
            <div className="flex items-center">
              <Users className="w-5 h-5 mr-2" />
              <span>Expert Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;