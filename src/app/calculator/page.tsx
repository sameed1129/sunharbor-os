'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { MapPin, Home, ShoppingCart, DollarSign, Battery, Zap, Sun, Wind, Cloud, Thermometer, Lightbulb, Fan, Tv, Refrigerator, Car, Factory, Warehouse, Building2, Store, OfficeBuilding, HomeIcon, User, Phone, Mail, Calendar, Clock, CheckCircle, AlertTriangle, Info } from 'lucide-react';

// Define types
type PropertyType = 'home' | 'shop' | 'office' | 'plaza' | 'factory' | 'warehouse' | 'farm';
type CalculationMode = 'quick' | 'appliance' | 'bill';
type SystemType = 'on-grid' | 'hybrid' | 'off-grid';
type Region = 'pakistan' | 'usa' | 'canada' | 'australia' | 'other';

interface Appliance {
  id: string;
  name: string;
  power: number;
  quantity: number;
  hoursPerDay: number;
}

const CalculatorPage = () => {
  // Step tracking
  const [currentStep, setCurrentStep] = useState(1);
  const [totalSteps] = useState(8);

  // User inputs
  const [region, setRegion] = useState<Region>('pakistan');
  const [propertyType, setPropertyType] = useState<PropertyType>('home');
  const [calculationMode, setCalculationMode] = useState<CalculationMode>('quick');
  const [monthlyBill, setMonthlyBill] = useState<number>(15000);
  const [backupNeed, setBackupNeed] = useState<'none' | 'partial' | 'full'>('partial');
  const [roofSize, setRoofSize] = useState<number>(100);
  const [gridReliability, setGridReliability] = useState<'excellent' | 'good' | 'poor'>('good');
  const [expansionPlans, setExpansionPlans] = useState<boolean>(false);
  const [budgetComfort, setBudgetComfort] = useState<'low' | 'medium' | 'high'>('medium');
  const [daytimeUsage, setDaytimeUsage] = useState<number>(70);
  
  const [appliances, setAppliances] = useState<Appliance[]>([
    { id: 'ac', name: 'Air Conditioner', power: 1500, quantity: 1, hoursPerDay: 8 },
    { id: 'fan', name: 'Ceiling Fans', power: 75, quantity: 4, hoursPerDay: 16 },
    { id: 'light', name: 'LED Lights', power: 10, quantity: 10, hoursPerDay: 10 },
    { id: 'refrigerator', name: 'Refrigerator', power: 150, quantity: 1, hoursPerDay: 24 },
    { id: 'waterMotor', name: 'Water Motor', power: 1000, quantity: 1, hoursPerDay: 2 },
    { id: 'tv', name: 'Television', power: 100, quantity: 1, hoursPerDay: 6 },
    { id: 'computer', name: 'Computer', power: 200, quantity: 1, hoursPerDay: 8 },
  ]);

  const [systemType, setSystemType] = useState<SystemType>('on-grid');
  const [panelCount, setPanelCount] = useState<number>(10);
  const [inverterType, setInverterType] = useState<'single' | 'three'>('three');
  const [batteryCount, setBatteryCount] = useState<number>(0);
  const [showResults, setShowResults] = useState<boolean>(false);
  const [leadForm, setLeadForm] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    timeline: ''
  });

  // Calculate total load
  const calculateTotalLoad = () => {
    return appliances.reduce((total, appliance) => {
      return total + (appliance.power * appliance.quantity * appliance.hoursPerDay) / 1000; // kWh per day
    }, 0);
  };

  // Calculate system size based on load
  const calculateSystemSize = () => {
    const dailyLoad = calculateTotalLoad();
    
    // Factor in peak sun hours based on region
    let peakSunHours = 4.5; // Default for Pakistan
    if (region === 'usa') peakSunHours = 4.0;
    if (region === 'canada') peakSunHours = 3.5;
    if (region === 'australia') peakSunHours = 5.0;
    
    // Calculate required system size with efficiency factors
    let systemSize = dailyLoad / peakSunHours;
    
    // Add buffer based on property type and usage patterns
    if (propertyType === 'factory' || propertyType === 'warehouse') {
      systemSize *= 1.2; // Higher buffer for industrial
    } else if (propertyType === 'home') {
      systemSize *= 1.1; // Standard buffer for residential
    }
    
    return Math.ceil(systemSize * 10) / 10; // Round to nearest 0.1 kW
  };

  // Calculate estimated savings
  const calculateSavings = () => {
    const systemSize = calculateSystemSize();
    const dailyLoad = calculateTotalLoad();
    
    // Estimated production (kWh/year)
    let annualProduction = systemSize * 1500; // Average based on region
    
    // Estimated savings (PKR)
    let tariffRate = 25; // Default for Pakistan
    if (region === 'usa') tariffRate = 0.15 * 275; // USD to PKR equivalent
    if (region === 'canada') tariffRate = 0.20 * 275;
    if (region === 'australia') tariffRate = 0.25 * 275;
    
    const annualSavings = annualProduction * tariffRate;
    const paybackPeriod = (systemSize * 150000) / annualSavings; // Rough estimate
    
    return {
      systemSize,
      dailyLoad,
      annualProduction,
      annualSavings,
      paybackPeriod
    };
  };

  const { systemSize, dailyLoad, annualProduction, annualSavings, paybackPeriod } = calculateSavings();

  // Handle appliance changes
  const updateAppliance = (id: string, field: keyof Appliance, value: any) => {
    setAppliances(prev => prev.map(appliance => 
      appliance.id === id ? { ...appliance, [field]: value } : appliance
    ));
  };

  // Handle lead form submission
  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Lead submitted:', leadForm);
    alert('Thank you! We will contact you shortly with your detailed solar quote.');
    setShowResults(true);
  };

  // Region-specific pricing
  const getPricingByRegion = () => {
    switch(region) {
      case 'pakistan':
        return {
          perWatt: 200, // PKR per watt
          installation: 18, // PKR per watt for ground mount
          elevatedStructure: 23, // PKR per watt
          inverterPrice: 80000, // PKR for 5kW inverter
          batteryPrice: 150000 // PKR per battery
        };
      case 'usa':
        return {
          perWatt: 2.5, // USD per watt
          installation: 0.5, // USD per watt
          elevatedStructure: 0.7, // USD per watt
          inverterPrice: 800, // USD for 5kW inverter
          batteryPrice: 10000 // USD per battery
        };
      case 'canada':
        return {
          perWatt: 3.0, // CAD per watt
          installation: 0.6, // CAD per watt
          elevatedStructure: 0.8, // CAD per watt
          inverterPrice: 900, // CAD for 5kW inverter
          batteryPrice: 12000 // CAD per battery
        };
      case 'australia':
        return {
          perWatt: 1.5, // AUD per watt
          installation: 0.4, // AUD per watt
          elevatedStructure: 0.6, // AUD per watt
          inverterPrice: 700, // AUD for 5kW inverter
          batteryPrice: 8000 // AUD per battery
        };
      default:
        return {
          perWatt: 2.0, // Generic USD per watt
          installation: 0.45, // Generic USD per watt
          elevatedStructure: 0.65, // Generic USD per watt
          inverterPrice: 750, // Generic USD for 5kW inverter
          batteryPrice: 9000 // Generic USD per battery
        };
    }
  };

  const pricing = getPricingByRegion();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      <main className="flex-grow py-8">
        <div className="container mx-auto px-4">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <h1 className="text-2xl font-bold text-gray-800">Solar Calculator</h1>
              <span className="text-sm text-gray-600">Step {currentStep} of {totalSteps}</span>
            </div>
            <div className="sunharbor-progress-bar">
              <div 
                className="sunharbor-progress-fill" 
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Step 1: Region Selection */}
          {currentStep === 1 && (
            <div className="bg-white rounded-xl shadow-card p-6 mb-6 fade-in">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">Select Your Region</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {(['pakistan', 'usa', 'canada', 'australia', 'other'] as Region[]).map((reg) => (
                  <div
                    key={reg}
                    className={`sunharbor-card cursor-pointer border-2 ${
                      region === reg ? 'border-primary-500 bg-primary-50' : 'border-gray-200'
                    }`}
                    onClick={() => setRegion(reg)}
                  >
                    <div className="flex items-center">
                      <div className="mr-4">
                        <MapPin className="w-8 h-8 text-primary-500" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-800 capitalize">{reg}</h3>
                        <p className="text-sm text-gray-600">Local pricing & incentives</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex justify-end">
                <button 
                  className="sunharbor-btn sunharbor-btn-primary px-6 py-3"
                  onClick={() => setCurrentStep(2)}
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Property Type */}
          {currentStep === 2 && (
            <div className="bg-white rounded-xl shadow-card p-6 mb-6 fade-in">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">What Type of Property?</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {([
                  { id: 'home', name: 'Home', icon: HomeIcon },
                  { id: 'shop', name: 'Shop', icon: Store },
                  { id: 'office', name: 'Office', icon: OfficeBuilding },
                  { id: 'plaza', name: 'Plaza', icon: Building2 },
                  { id: 'factory', name: 'Factory', icon: Factory },
                  { id: 'warehouse', name: 'Warehouse', icon: Warehouse },
                ] as { id: PropertyType; name: string; icon: any }[]).map((prop) => (
                  <div
                    key={prop.id}
                    className={`sunharbor-card cursor-pointer border-2 ${
                      propertyType === prop.id ? 'border-primary-500 bg-primary-50' : 'border-gray-200'
                    }`}
                    onClick={() => setPropertyType(prop.id)}
                  >
                    <div className="flex items-center">
                      <div className="mr-4">
                        <prop.icon className="w-8 h-8 text-primary-500" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-800">{prop.name}</h3>
                        <p className="text-sm text-gray-600">System requirements vary</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex justify-between">
                <button 
                  className="sunharbor-btn px-6 py-3 border border-gray-300 text-gray-700"
                  onClick={() => setCurrentStep(1)}
                >
                  Back
                </button>
                <button 
                  className="sunharbor-btn sunharbor-btn-primary px-6 py-3"
                  onClick={() => setCurrentStep(3)}
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Calculation Mode */}
          {currentStep === 3 && (
            <div className="bg-white rounded-xl shadow-card p-6 mb-6 fade-in">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">How Would You Like to Calculate?</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {([
                  { id: 'quick', name: 'Quick Estimate', desc: 'Answer a few questions' },
                  { id: 'appliance', name: 'Appliance Based', desc: 'List your electrical devices' },
                  { id: 'bill', name: 'Bill Based', desc: 'Enter your electricity bill' }
                ] as { id: CalculationMode; name: string; desc: string }[]).map((mode) => (
                  <div
                    key={mode.id}
                    className={`sunharbor-card cursor-pointer border-2 ${
                      calculationMode === mode.id ? 'border-primary-500 bg-primary-50' : 'border-gray-200'
                    }`}
                    onClick={() => setCalculationMode(mode.id)}
                  >
                    <div className="text-center p-4">
                      <h3 className="font-medium text-gray-800">{mode.name}</h3>
                      <p className="text-sm text-gray-600 mt-2">{mode.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex justify-between">
                <button 
                  className="sunharbor-btn px-6 py-3 border border-gray-300 text-gray-700"
                  onClick={() => setCurrentStep(2)}
                >
                  Back
                </button>
                <button 
                  className="sunharbor-btn sunharbor-btn-primary px-6 py-3"
                  onClick={() => {
                    if (calculationMode === 'appliance') {
                      setCurrentStep(4);
                    } else {
                      setCurrentStep(5); // Skip appliance step for quick/bill modes
                    }
                  }}
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Appliance-Based Calculation */}
          {currentStep === 4 && calculationMode === 'appliance' && (
            <div className="bg-white rounded-xl shadow-card p-6 mb-6 fade-in">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">List Your Appliances</h2>
              <p className="text-gray-600 mb-6">Enter the details of your electrical appliances to get accurate solar calculations.</p>
              
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Appliance</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Power (W)</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hours/Day</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Daily Load (kWh)</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {appliances.map((appliance) => (
                      <tr key={appliance.id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{appliance.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <input
                            type="number"
                            min="1"
                            value={appliance.power}
                            onChange={(e) => updateAppliance(appliance.id, 'power', parseInt(e.target.value))}
                            className="sunharbor-input w-24"
                          />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <input
                            type="number"
                            min="1"
                            value={appliance.quantity}
                            onChange={(e) => updateAppliance(appliance.id, 'quantity', parseInt(e.target.value))}
                            className="sunharbor-input w-20"
                          />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <input
                            type="number"
                            min="0"
                            max="24"
                            value={appliance.hoursPerDay}
                            onChange={(e) => updateAppliance(appliance.id, 'hoursPerDay', parseInt(e.target.value))}
                            className="sunharbor-input w-20"
                          />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {((appliance.power * appliance.quantity * appliance.hoursPerDay) / 1000).toFixed(2)} kWh
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="mt-6 text-lg font-semibold text-gray-800">
                Total Daily Load: {calculateTotalLoad().toFixed(2)} kWh
              </div>
              
              <div className="mt-8 flex justify-between">
                <button 
                  className="sunharbor-btn px-6 py-3 border border-gray-300 text-gray-700"
                  onClick={() => setCurrentStep(3)}
                >
                  Back
                </button>
                <button 
                  className="sunharbor-btn sunharbor-btn-primary px-6 py-3"
                  onClick={() => setCurrentStep(5)}
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 5: Quick/Bill Mode Questions */}
          {currentStep === 5 && calculationMode !== 'appliance' && (
            <div className="bg-white rounded-xl shadow-card p-6 mb-6 fade-in">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">Tell Us About Your Energy Needs</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Monthly Electricity Bill ({region === 'pakistan' ? 'PKR' : 'USD'})
                  </label>
                  <input
                    type="number"
                    value={monthlyBill}
                    onChange={(e) => setMonthlyBill(parseInt(e.target.value))}
                    className="sunharbor-input"
                    placeholder="Enter your monthly bill"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Backup Power Requirements
                  </label>
                  <div className="grid grid-cols-3 gap-4">
                    {(['none', 'partial', 'full'] as const).map((option) => (
                      <div
                        key={option}
                        className={`sunharbor-card cursor-pointer border-2 ${
                          backupNeed === option ? 'border-primary-500 bg-primary-50' : 'border-gray-200'
                        }`}
                        onClick={() => setBackupNeed(option)}
                      >
                        <div className="text-center p-3">
                          <h3 className="font-medium text-gray-800 capitalize">{option}</h3>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Available Roof Space (sq ft)
                  </label>
                  <input
                    type="range"
                    min="50"
                    max="1000"
                    value={roofSize}
                    onChange={(e) => setRoofSize(parseInt(e.target.value))}
                    className="sunharbor-slider"
                  />
                  <div className="flex justify-between text-sm text-gray-600 mt-1">
                    <span>50 sq ft</span>
                    <span>{roofSize} sq ft</span>
                    <span>1000 sq ft</span>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Grid Reliability
                  </label>
                  <div className="grid grid-cols-3 gap-4">
                    {(['excellent', 'good', 'poor'] as const).map((option) => (
                      <div
                        key={option}
                        className={`sunharbor-card cursor-pointer border-2 ${
                          gridReliability === option ? 'border-primary-500 bg-primary-50' : 'border-gray-200'
                        }`}
                        onClick={() => setGridReliability(option)}
                      >
                        <div className="text-center p-3">
                          <h3 className="font-medium text-gray-800 capitalize">{option}</h3>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="mt-8 flex justify-between">
                <button 
                  className="sunharbor-btn px-6 py-3 border border-gray-300 text-gray-700"
                  onClick={() => setCurrentStep(3)}
                >
                  Back
                </button>
                <button 
                  className="sunharbor-btn sunharbor-btn-primary px-6 py-3"
                  onClick={() => setCurrentStep(6)}
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 6: System Type */}
          {currentStep === 6 && (
            <div className="bg-white rounded-xl shadow-card p-6 mb-6 fade-in">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">Choose Your System Type</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {([
                  { id: 'on-grid', name: 'On-Grid', desc: 'Connected to utility grid, net metering', icon: Zap },
                  { id: 'hybrid', name: 'Hybrid', desc: 'Grid + Battery backup', icon: Battery },
                  { id: 'off-grid', name: 'Off-Grid', desc: 'Battery storage required', icon: Sun }
                ] as { id: SystemType; name: string; desc: string; icon: any }[]).map((type) => (
                  <div
                    key={type.id}
                    className={`sunharbor-card cursor-pointer border-2 ${
                      systemType === type.id ? 'border-primary-500 bg-primary-50' : 'border-gray-200'
                    }`}
                    onClick={() => {
                      setSystemType(type.id);
                      if (type.id === 'off-grid') setBatteryCount(2); // Default battery for off-grid
                    }}
                  >
                    <div className="text-center p-4">
                      <type.icon className="w-12 h-12 text-primary-500 mx-auto mb-3" />
                      <h3 className="font-medium text-gray-800">{type.name}</h3>
                      <p className="text-sm text-gray-600 mt-2">{type.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              {systemType === 'hybrid' && (
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center">
                    <Info className="w-5 h-5 text-blue-500 mr-2" />
                    <span className="text-blue-800">For hybrid systems, you can optionally add battery storage for backup power.</span>
                  </div>
                  <div className="mt-4 flex items-center">
                    <label className="block text-sm font-medium text-gray-700 mr-4">
                      Battery Count:
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="10"
                      value={batteryCount}
                      onChange={(e) => setBatteryCount(parseInt(e.target.value))}
                      className="sunharbor-slider flex-grow"
                    />
                    <span className="ml-4 text-gray-700 w-12">{batteryCount}</span>
                  </div>
                </div>
              )}
              
              <div className="mt-8 flex justify-between">
                <button 
                  className="sunharbor-btn px-6 py-3 border border-gray-300 text-gray-700"
                  onClick={() => {
                    if(calculationMode === 'appliance') {
                      setCurrentStep(4);
                    } else {
                      setCurrentStep(5);
                    }
                  }}
                >
                  Back
                </button>
                <button 
                  className="sunharbor-btn sunharbor-btn-primary px-6 py-3"
                  onClick={() => setCurrentStep(7)}
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 7: Equipment Selection */}
          {currentStep === 7 && (
            <div className="bg-white rounded-xl shadow-card p-6 mb-6 fade-in">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">Equipment Selection</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Solar Panels */}
                <div className="sunharbor-card">
                  <h3 className="font-medium text-gray-800 mb-4 flex items-center">
                    <Sun className="w-5 h-5 text-primary-500 mr-2" />
                    Solar Panels
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Number of Panels
                      </label>
                      <input
                        type="range"
                        min="1"
                        max="50"
                        value={panelCount}
                        onChange={(e) => setPanelCount(parseInt(e.target.value))}
                        className="sunharbor-slider"
                      />
                      <div className="flex justify-between text-sm text-gray-600 mt-1">
                        <span>1 Panel</span>
                        <span>{panelCount} Panels</span>
                        <span>50 Panels</span>
                      </div>
                    </div>
                    
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Est. Capacity:</span> {(panelCount * 0.4).toFixed(1)} kW
                      </p>
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Panel Type:</span> 400W Monocrystalline
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Inverter */}
                <div className="sunharbor-card">
                  <h3 className="font-medium text-gray-800 mb-4 flex items-center">
                    <Zap className="w-5 h-5 text-primary-500 mr-2" />
                    Inverter
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Inverter Type
                      </label>
                      <div className="grid grid-cols-2 gap-4">
                        {(['single', 'three'] as const).map((type) => (
                          <div
                            key={type}
                            className={`sunharbor-card cursor-pointer border-2 ${
                              inverterType === type ? 'border-primary-500 bg-primary-50' : 'border-gray-200'
                            }`}
                            onClick={() => setInverterType(type)}
                          >
                            <div className="text-center p-3">
                              <h3 className="font-medium text-gray-800">
                                {type === 'single' ? 'Single Phase' : 'Three Phase'}
                              </h3>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Recommended:</span> {systemType === 'on-grid' && inverterType === 'three' ? '3-Phase' : 'Single Phase'}
                      </p>
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Est. Cost:</span> {pricing.inverterPrice.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 flex justify-between">
                <button 
                  className="sunharbor-btn px-6 py-3 border border-gray-300 text-gray-700"
                  onClick={() => setCurrentStep(6)}
                >
                  Back
                </button>
                <button 
                  className="sunharbor-btn sunharbor-btn-primary px-6 py-3"
                  onClick={() => setCurrentStep(8)}
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 8: Final Quote */}
          {currentStep === 8 && (
            <div className="bg-white rounded-xl shadow-card p-6 mb-6 fade-in">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">Your Solar Quote</h2>
              
              {!showResults ? (
                <div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-primary-50 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-primary-600">{systemSize.toFixed(1)} kW</div>
                      <div className="text-sm text-gray-600">System Size</div>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-green-600">{annualSavings.toLocaleString()}</div>
                      <div className="text-sm text-gray-600">Annual Savings</div>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-blue-600">{paybackPeriod.toFixed(1)} years</div>
                      <div className="text-sm text-gray-600">Payback Period</div>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-purple-600">{annualProduction.toLocaleString()}</div>
                      <div className="text-sm text-gray-600">Annual Production (kWh)</div>
                    </div>
                  </div>
                  
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                    <div className="flex">
                      <AlertTriangle className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0 mt-0.5" />
                      <p className="text-yellow-800">
                        To unlock your complete quote including detailed cost breakdown, ROI analysis, and installation timeline, please provide your contact information below. 
                        A solar expert will reach out to you with your personalized quote.
                      </p>
                    </div>
                  </div>
                  
                  <form onSubmit={handleLeadSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                        <input
                          type="text"
                          required
                          value={leadForm.name}
                          onChange={(e) => setLeadForm({...leadForm, name: e.target.value})}
                          className="sunharbor-input"
                          placeholder="Enter your name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                        <input
                          type="tel"
                          required
                          value={leadForm.phone}
                          onChange={(e) => setLeadForm({...leadForm, phone: e.target.value})}
                          className="sunharbor-input"
                          placeholder="Enter your phone"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                          type="email"
                          required
                          value={leadForm.email}
                          onChange={(e) => setLeadForm({...leadForm, email: e.target.value})}
                          className="sunharbor-input"
                          placeholder="Enter your email"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">City/Country</label>
                        <input
                          type="text"
                          required
                          value={leadForm.city}
                          onChange={(e) => setLeadForm({...leadForm, city: e.target.value})}
                          className="sunharbor-input"
                          placeholder="Enter your location"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Expected Timeline</label>
                        <select
                          value={leadForm.timeline}
                          onChange={(e) => setLeadForm({...leadForm, timeline: e.target.value})}
                          className="sunharbor-select"
                        >
                          <option value="">Select your timeline</option>
                          <option value="immediately">Immediately</option>
                          <option value="1-3 months">1-3 months</option>
                          <option value="3-6 months">3-6 months</option>
                          <option value="6+ months">6+ months</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="pt-4">
                      <button 
                        type="submit"
                        className="sunharbor-btn sunharbor-btn-primary w-full py-4 text-lg"
                      >
                        Unlock My Solar Quote
                      </button>
                    </div>
                  </form>
                </div>
              ) : (
                <div>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                      <p className="text-green-800 font-medium">Thank you! Your quote is ready.</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-primary-50 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-primary-600">{systemSize.toFixed(1)} kW</div>
                      <div className="text-sm text-gray-600">System Size</div>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-green-600">{annualSavings.toLocaleString()}</div>
                      <div className="text-sm text-gray-600">Annual Savings</div>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-blue-600">{paybackPeriod.toFixed(1)} years</div>
                      <div className="text-sm text-gray-600">Payback Period</div>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-purple-600">{annualProduction.toLocaleString()}</div>
                      <div className="text-sm text-gray-600">Annual Production (kWh)</div>
                    </div>
                  </div>
                  
                  <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Cost Breakdown</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Solar Panels ({panelCount} x 400W)</span>
                        <span>{(panelCount * 400 * pricing.perWatt).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Inverter (5kW {inverterType}-phase)</span>
                        <span>{pricing.inverterPrice.toLocaleString()}</span>
                      </div>
                      {batteryCount > 0 && (
                        <div className="flex justify-between">
                          <span>Batteries ({batteryCount} x 5kWh)</span>
                          <span>{(batteryCount * pricing.batteryPrice).toLocaleString()}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span>Installation & Structure</span>
                        <span>{(systemSize * 1000 * (systemType === 'on-grid' ? 18 : 23)).toLocaleString()}</span>
                      </div>
                      <div className="border-t border-gray-200 pt-3 flex justify-between font-semibold">
                        <span>Total Investment</span>
                        <span>{(systemSize * 1000 * pricing.perWatt + pricing.inverterPrice + batteryCount * pricing.batteryPrice + systemSize * 1000 * (systemType === 'on-grid' ? 18 : 23)).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between">
                    <button 
                      className="sunharbor-btn px-6 py-3 border border-gray-300 text-gray-700"
                      onClick={() => setCurrentStep(7)}
                    >
                      Back
                    </button>
                    <button 
                      className="sunharbor-btn sunharbor-btn-primary px-6 py-3"
                      onClick={() => {
                        // Reset form and start over
                        setCurrentStep(1);
                        setLeadForm({name: '', phone: '', email: '', city: '', timeline: ''});
                        setShowResults(false);
                      }}
                    >
                      Calculate Another System
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default CalculatorPage;