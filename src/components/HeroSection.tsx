import Link from 'next/link';
import { Calculator, Sun, Zap, Shield, TrendingUp } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary-50 to-secondary-50 py-20 md:py-28 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-secondary-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 mb-12 lg:mb-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              The World's Most Trusted <span className="text-primary-600">Solar Decision Platform</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-lg">
              Professional-grade solar calculator, global renewable energy intelligence, and lead generation system. Make informed solar decisions with precision and confidence.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link 
                href="/calculator" 
                className="bg-primary-500 hover:bg-primary-600 text-white font-semibold py-4 px-8 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-lg"
              >
                <Calculator className="w-5 h-5" />
                Start Solar Calculation
              </Link>
              
              <Link 
                href="/design-tools" 
                className="bg-white hover:bg-gray-100 text-primary-600 font-semibold py-4 px-8 rounded-lg border-2 border-primary-500 flex items-center justify-center gap-2 transition-colors"
              >
                <Zap className="w-5 h-5" />
                Design Your System
              </Link>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="flex flex-col items-center text-center">
                <div className="bg-primary-100 p-3 rounded-full mb-2">
                  <Sun className="w-6 h-6 text-primary-600" />
                </div>
                <span className="font-semibold text-gray-800">Accurate</span>
                <span className="text-sm text-gray-600">Calculations</span>
              </div>
              
              <div className="flex flex-col items-center text-center">
                <div className="bg-primary-100 p-3 rounded-full mb-2">
                  <Shield className="w-6 h-6 text-primary-600" />
                </div>
                <span className="font-semibold text-gray-800">Trusted</span>
                <span className="text-sm text-gray-600">Platform</span>
              </div>
              
              <div className="flex flex-col items-center text-center">
                <div className="bg-primary-100 p-3 rounded-full mb-2">
                  <Zap className="w-6 h-6 text-primary-600" />
                </div>
                <span className="font-semibold text-gray-800">Fast</span>
                <span className="text-sm text-gray-600">Results</span>
              </div>
              
              <div className="flex flex-col items-center text-center">
                <div className="bg-primary-100 p-3 rounded-full mb-2">
                  <TrendingUp className="w-6 h-6 text-primary-600" />
                </div>
                <span className="font-semibold text-gray-800">Global</span>
                <span className="text-sm text-gray-600">Coverage</span>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2 flex justify-center">
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Why Choose SunHarbor?</h3>
                
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <div className="bg-green-100 p-2 rounded-full mr-3">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
                    <span className="text-gray-700"><strong>Precision Calculations:</strong> Professional-grade solar system sizing with regional accuracy</span>
                  </li>
                  
                  <li className="flex items-start">
                    <div className="bg-green-100 p-2 rounded-full mr-3">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
                    <span className="text-gray-700"><strong>Global Intelligence:</strong> Access to worldwide renewable energy data and trends</span>
                  </li>
                  
                  <li className="flex items-start">
                    <div className="bg-green-100 p-2 rounded-full mr-3">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
                    <span className="text-gray-700"><strong>Lead Generation:</strong> Connect with certified solar professionals in your area</span>
                  </li>
                  
                  <li className="flex items-start">
                    <div className="bg-green-100 p-2 rounded-full mr-3">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
                    <span className="text-gray-700"><strong>Trusted Source:</strong> Used by homeowners, businesses, and industry professionals</span>
                  </li>
                </ul>
                
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <p className="text-gray-600 italic">"SunHarbor helped us make the right solar investment decision with confidence."</p>
                  <p className="text-gray-800 font-medium mt-2">- Solar Industry Professional</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;