'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Solar Calculator - SunHarbor Renewable Energy Intelligence',
  description: 'Calculate your solar potential, system size, costs, and ROI with our advanced solar calculator.',
};

export default function SolarCalculator() {
  const [calculationMode, setCalculationMode] = useState<'quick' | 'appliance' | 'installer' | 'investor'>('quick');
  const [formData, setFormData] = useState({
    // Quick mode
    monthlyBill: '',
    roofArea: '',
    location: '',
    
    // Appliance mode
    appliances: [
      { name: 'Refrigerator', power: '', hours: '' },
      { name: 'Air Conditioner', power: '', hours: '' },
      { name: 'Washing Machine', power: '', hours: '' },
      { name: 'TV', power: '', hours: '' },
      { name: 'Lights', power: '', hours: '' },
    ],
    
    // Installer/EPC mode
    buildingType: '',
    energyConsumption: '',
    roofDimensions: { length: '', width: '' },
    
    // Investor mode
    investmentAmount: '',
    locationType: 'urban',
    systemSize: '',
  });
  
  const [results, setResults] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleApplianceChange = (index: number, field: string, value: string) => {
    const updatedAppliances = [...formData.appliances];
    updatedAppliances[index] = {
      ...updatedAppliances[index],
      [field]: value
    };
    setFormData(prev => ({
      ...prev,
      appliances: updatedAppliances
    }));
  };

  const calculateSolarPotential = () => {
    setLoading(true);
    
    // Simulate calculation
    setTimeout(() => {
      const monthlyBill = parseFloat(formData.monthlyBill) || 0;
      const roofArea = parseFloat(formData.roofArea) || 0;
      
      let systemSize = 0;
      let panelCount = 0;
      let inverterSize = 0;
      let estimatedCost = 0;
      let roi = 0;
      let co2Savings = 0;
      
      if (calculationMode === 'quick') {
        // Quick calculation based on monthly bill
        systemSize = monthlyBill * 0.0015; // Simplified formula
        panelCount = Math.round(systemSize * 4); // 250W panels
        inverterSize = systemSize;
        estimatedCost = systemSize * 3000; // $3000/kW
        roi = (estimatedCost / (monthlyBill * 12)) * 0.8; // Simplified ROI
        co2Savings = systemSize * 1.2; // tons CO2 saved annually
      }
      
      setResults({
        systemSize: systemSize.toFixed(2),
        panelCount,
        inverterSize: inverterSize.toFixed(2),
        estimatedCost: estimatedCost.toFixed(2),
        roi: roi.toFixed(1),
        co2Savings: co2Savings.toFixed(2),
        annualProduction: (systemSize * 1500).toFixed(0), // kWh/year
        monthlyProduction: (systemSize * 125).toFixed(0), // kWh/month
      });
      
      setLoading(false);
    }, 1500);
  };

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
            <Link href="/calculator" className="text-electric-blue">Calculator</Link>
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
              Advanced Solar Calculator
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Calculate your solar potential, system size, costs, and ROI with precision using our advanced solar calculator.
            </p>
          </div>
        </section>

        {/* Calculator Modes */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <button
                className={`px-6 py-3 rounded-lg ${
                  calculationMode === 'quick'
                    ? 'bg-gradient-to-r from-electric-blue to-neon-cyan text-space-black font-bold'
                    : 'bg-space-dark border border-navy-700 hover:bg-navy-800'
                }`}
                onClick={() => setCalculationMode('quick')}
              >
                Quick Calculation
              </button>
              <button
                className={`px-6 py-3 rounded-lg ${
                  calculationMode === 'appliance'
                    ? 'bg-gradient-to-r from-electric-blue to-neon-cyan text-space-black font-bold'
                    : 'bg-space-dark border border-navy-700 hover:bg-navy-800'
                }`}
                onClick={() => setCalculationMode('appliance')}
              >
                Appliance-Based
              </button>
              <button
                className={`px-6 py-3 rounded-lg ${
                  calculationMode === 'installer'
                    ? 'bg-gradient-to-r from-electric-blue to-neon-cyan text-space-black font-bold'
                    : 'bg-space-dark border border-navy-700 hover:bg-navy-800'
                }`}
                onClick={() => setCalculationMode('installer')}
              >
                Installer/EPC
              </button>
              <button
                className={`px-6 py-3 rounded-lg ${
                  calculationMode === 'investor'
                    ? 'bg-gradient-to-r from-electric-blue to-neon-cyan text-space-black font-bold'
                    : 'bg-space-dark border border-navy-700 hover:bg-navy-800'
                }`}
                onClick={() => setCalculationMode('investor')}
              >
                Investor ROI
              </button>
            </div>

            {/* Calculator Form */}
            <div className="max-w-4xl mx-auto bg-space-dark rounded-xl glass-card p-8">
              {calculationMode === 'quick' && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-electric-blue mb-6">Quick Solar Calculation</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-300 mb-2">Monthly Electricity Bill ($)</label>
                      <input
                        type="number"
                        name="monthlyBill"
                        value={formData.monthlyBill}
                        onChange={handleInputChange}
                        className="w-full p-3 bg-navy-800 border border-navy-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue"
                        placeholder="e.g., 150"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-300 mb-2">Available Roof Area (sq ft)</label>
                      <input
                        type="number"
                        name="roofArea"
                        value={formData.roofArea}
                        onChange={handleInputChange}
                        className="w-full p-3 bg-navy-800 border border-navy-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue"
                        placeholder="e.g., 1000"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-300 mb-2">Location</label>
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        className="w-full p-3 bg-navy-800 border border-navy-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue"
                        placeholder="City, Country"
                      />
                    </div>
                  </div>
                </div>
              )}

              {calculationMode === 'appliance' && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-electric-blue mb-6">Appliance-Based Calculation</h2>
                  
                  <p className="text-gray-400 mb-6">Enter the power rating and daily usage hours for your major appliances</p>
                  
                  <div className="space-y-4">
                    {formData.appliances.map((appliance, index) => (
                      <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-gray-300 mb-2">Appliance</label>
                          <input
                            type="text"
                            value={appliance.name}
                            readOnly
                            className="w-full p-3 bg-navy-800 border border-navy-700 rounded-lg"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-gray-300 mb-2">Power (Watts)</label>
                          <input
                            type="number"
                            value={appliance.power}
                            onChange={(e) => handleApplianceChange(index, 'power', e.target.value)}
                            className="w-full p-3 bg-navy-800 border border-navy-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue"
                            placeholder="e.g., 150"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-gray-300 mb-2">Hours/Day</label>
                          <input
                            type="number"
                            value={appliance.hours}
                            onChange={(e) => handleApplianceChange(index, 'hours', e.target.value)}
                            className="w-full p-3 bg-navy-800 border border-navy-700 rounded-lg focus:outline-none focus:ring-2 focus:ridge-electric-blue"
                            placeholder="e.g., 8"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {calculationMode === 'installer' && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-electric-blue mb-6">Installer/EPC Mode</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-300 mb-2">Building Type</label>
                      <select
                        name="buildingType"
                        value={formData.buildingType}
                        onChange={handleInputChange}
                        className="w-full p-3 bg-navy-800 border border-navy-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue"
                      >
                        <option value="">Select Building Type</option>
                        <option value="residential">Residential</option>
                        <option value="commercial">Commercial</option>
                        <option value="industrial">Industrial</option>
                        <option value="agricultural">Agricultural</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-gray-300 mb-2">Annual Energy Consumption (kWh)</label>
                      <input
                        type="number"
                        name="energyConsumption"
                        value={formData.energyConsumption}
                        onChange={handleInputChange}
                        className="w-full p-3 bg-navy-800 border border-navy-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue"
                        placeholder="e.g., 10000"
                      />
                    </div>
                    
                    <div className="md:col-span-2">
                      <h3 className="text-lg font-semibold text-electric-blue mb-4">Roof Dimensions</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-gray-300 mb-2">Length (ft)</label>
                          <input
                            type="number"
                            value={formData.roofDimensions.length}
                            onChange={(e) => setFormData(prev => ({
                              ...prev,
                              roofDimensions: { ...prev.roofDimensions, length: e.target.value }
                            }))}
                            className="w-full p-3 bg-navy-800 border border-navy-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue"
                            placeholder="e.g., 40"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-gray-300 mb-2">Width (ft)</label>
                          <input
                            type="number"
                            value={formData.roofDimensions.width}
                            onChange={(e) => setFormData(prev => ({
                              ...prev,
                              roofDimensions: { ...prev.roofDimensions, width: e.target.value }
                            }))}
                            className="w-full p-3 bg-navy-800 border border-navy-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue"
                            placeholder="e.g., 30"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {calculationMode === 'investor' && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-electric-blue mb-6">Investor ROI Mode</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-300 mb-2">Investment Amount ($)</label>
                      <input
                        type="number"
                        name="investmentAmount"
                        value={formData.investmentAmount}
                        onChange={handleInputChange}
                        className="w-full p-3 bg-navy-800 border border-navy-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue"
                        placeholder="e.g., 50000"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-300 mb-2">Location Type</label>
                      <select
                        name="locationType"
                        value={formData.locationType}
                        onChange={handleInputChange}
                        className="w-full p-3 bg-navy-800 border border-navy-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue"
                      >
                        <option value="urban">Urban</option>
                        <option value="suburban">Suburban</option>
                        <option value="rural">Rural</option>
                        <option value="coastal">Coastal</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-gray-300 mb-2">Desired System Size (kW)</label>
                      <input
                        type="number"
                        name="systemSize"
                        value={formData.systemSize}
                        onChange={handleInputChange}
                        className="w-full p-3 bg-navy-800 border border-navy-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue"
                        placeholder="e.g., 100"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-8">
                <button
                  onClick={calculateSolarPotential}
                  disabled={loading}
                  className="w-full py-4 bg-gradient-to-r from-electric-blue to-neon-cyan text-space-black font-bold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {loading ? (
                    <div className="flex items-center justify-center">
                      <div className="spinner mr-2"></div>
                      Calculating...
                    </div>
                  ) : (
                    `Calculate ${calculationMode.charAt(0).toUpperCase() + calculationMode.slice(1)} Results`
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Results Section */}
        {results && (
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-12 text-electric-blue">Your Solar Potential Results</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="bg-space-dark p-6 rounded-xl glass-card text-center">
                    <div className="text-3xl font-bold text-solar-yellow mb-2">{results.systemSize} kW</div>
                    <div className="text-gray-300">Recommended System Size</div>
                  </div>
                  
                  <div className="bg-space-dark p-6 rounded-xl glass-card text-center">
                    <div className="text-3xl font-bold text-solar-yellow mb-2">{results.panelCount}</div>
                    <div className="text-gray-300">Solar Panels Needed</div>
                  </div>
                  
                  <div className="bg-space-dark p-6 rounded-xl glass-card text-center">
                    <div className="text-3xl font-bold text-solar-yellow mb-2">{results.inverterSize} kW</div>
                    <div className="text-gray-300">Inverter Size</div>
                  </div>
                  
                  <div className="bg-space-dark p-6 rounded-xl glass-card text-center">
                    <div className="text-3xl font-bold text-solar-yellow mb-2">${Number(results.estimatedCost).toLocaleString()}</div>
                    <div className="text-gray-300">Estimated System Cost</div>
                  </div>
                  
                  <div className="bg-space-dark p-6 rounded-xl glass-card text-center">
                    <div className="text-3xl font-bold text-solar-yellow mb-2">{results.roi} years</div>
                    <div className="text-gray-300">Payback Period</div>
                  </div>
                  
                  <div className="bg-space-dark p-6 rounded-xl glass-card text-center">
                    <div className="text-3xl font-bold text-solar-yellow mb-2">{results.co2Savings} tons</div>
                    <div className="text-gray-300">Annual CO₂ Savings</div>
                  </div>
                </div>
                
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-space-dark p-6 rounded-xl glass-card">
                    <h3 className="text-xl font-bold text-electric-blue mb-4">Monthly Production</h3>
                    <div className="text-2xl font-bold text-solar-yellow">{results.monthlyProduction} kWh</div>
                    <p className="text-gray-400 mt-2">Estimated monthly energy production</p>
                  </div>
                  
                  <div className="bg-space-dark p-6 rounded-xl glass-card">
                    <h3 className="text-xl font-bold text-electric-blue mb-4">Annual Production</h3>
                    <div className="text-2xl font-bold text-solar-yellow">{results.annualProduction} kWh</div>
                    <p className="text-gray-400 mt-2">Estimated annual energy production</p>
                  </div>
                </div>
                
                <div className="mt-12 text-center">
                  <button className="px-8 py-4 bg-gradient-to-r from-electric-blue to-neon-cyan text-space-black font-bold rounded-lg hover:opacity-90 transition-opacity mr-4">
                    Export PDF Report
                  </button>
                  <button className="px-8 py-4 bg-space-dark border border-navy-700 text-electric-blue font-bold rounded-lg hover:bg-navy-800 transition-colors">
                    Share Results
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6 text-electric-blue">Need Professional Solar Design?</h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
              Our team of certified solar engineers can provide detailed designs and quotes for your project.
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