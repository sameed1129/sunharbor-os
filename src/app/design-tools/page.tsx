'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Home, Sun, Wind, Cloud, Thermometer, RotateCcw, ZoomIn, ZoomOut, Download, Share2, Eye, EyeOff, Ruler, Compass, Mountain, Grid3X3, Settings, Zap, Battery, Monitor } from 'lucide-react';

const DesignToolsPage = () => {
  const [roofDimensions, setRoofDimensions] = useState({ length: 30, width: 20 });
  const [orientation, setOrientation] = useState<'north' | 'south' | 'east' | 'west'>('south');
  const [tilt, setTilt] = useState(30);
  const [shadingFactor, setShadingFactor] = useState(0);
  const [panelCount, setPanelCount] = useState(10);
  const [panelWidth, setPanelWidth] = useState(1.0);
  const [panelHeight, setPanelHeight] = useState(2.0);
  const [showGrid, setShowGrid] = useState(true);
  const [showPanels, setShowPanels] = useState(true);
  const [viewMode, setViewMode] = useState<'top' | 'side' | 'angle'>('top');

  // Calculate roof area and panel coverage
  const roofArea = roofDimensions.length * roofDimensions.width;
  const panelArea = panelCount * panelWidth * panelHeight;
  const coveragePercentage = Math.min(100, (panelArea / roofArea) * 100);

  // Calculate estimated production
  const calculateProduction = () => {
    // Base production factor based on location (Pakistan)
    let baseFactor = 4.5; // kWh/kW/day average in Pakistan
    
    // Adjust for orientation (south optimal in northern hemisphere)
    let orientationFactor = 1.0;
    if (orientation === 'south') orientationFactor = 1.0;
    if (orientation === 'east' || orientation === 'west') orientationFactor = 0.9;
    if (orientation === 'north') orientationFactor = 0.7;
    
    // Adjust for tilt (optimal around 30 degrees in Pakistan)
    let tiltFactor = 1.0;
    if (tilt < 15 || tilt > 45) tiltFactor = 0.95;
    
    // Adjust for shading
    const shadingReduction = 1 - (shadingFactor / 100 * 0.3); // Up to 30% loss
    
    // Calculate total system size in kW
    const systemSize = panelCount * 0.4; // Assuming 400W panels
    
    // Calculate daily production in kWh
    const dailyProduction = systemSize * baseFactor * orientationFactor * tiltFactor * shadingReduction;
    
    return {
      daily: dailyProduction.toFixed(2),
      monthly: (dailyProduction * 30).toFixed(2),
      annual: (dailyProduction * 365).toFixed(2)
    };
  };

  const production = calculateProduction();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      <main className="flex-grow py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left Panel - Controls */}
            <div className="lg:w-1/3">
              <div className="bg-white rounded-xl shadow-card p-6 mb-6">
                <h1 className="text-2xl font-bold text-gray-800 mb-2">Roof Design Tool</h1>
                <p className="text-gray-600 mb-6">Design your solar panel layout with precision and optimize for maximum efficiency.</p>
                
                <div className="space-y-6">
                  {/* Roof Dimensions */}
                  <div className="border-b border-gray-200 pb-6">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                      <Home className="w-5 h-5 text-primary-500 mr-2" />
                      Roof Dimensions
                    </h2>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Length (ft)</label>
                        <input
                          type="range"
                          min="10"
                          max="100"
                          value={roofDimensions.length}
                          onChange={(e) => setRoofDimensions({...roofDimensions, length: parseInt(e.target.value)})}
                          className="sunharbor-slider"
                        />
                        <div className="text-center text-sm text-gray-600 mt-1">{roofDimensions.length} ft</div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Width (ft)</label>
                        <input
                          type="range"
                          min="10"
                          max="100"
                          value={roofDimensions.width}
                          onChange={(e) => setRoofDimensions({...roofDimensions, width: parseInt(e.target.value)})}
                          className="sunharbor-slider"
                        />
                        <div className="text-center text-sm text-gray-600 mt-1">{roofDimensions.width} ft</div>
                      </div>
                    </div>
                    <div className="mt-3 text-sm text-gray-600">
                      Roof Area: {roofArea.toFixed(1)} sq ft
                    </div>
                  </div>
                  
                  {/* Orientation & Tilt */}
                  <div className="border-b border-gray-200 pb-6">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                      <Compass className="w-5 h-5 text-primary-500 mr-2" />
                      Orientation & Tilt
                    </h2>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Roof Orientation</label>
                      <div className="grid grid-cols-4 gap-2">
                        {(['north', 'south', 'east', 'west'] as const).map((dir) => (
                          <button
                            key={dir}
                            className={`sunharbor-card py-2 text-sm ${
                              orientation === dir ? 'bg-primary-500 text-white' : 'bg-gray-100'
                            }`}
                            onClick={() => setOrientation(dir)}
                          >
                            {dir.charAt(0).toUpperCase() + dir.slice(1)}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Tilt Angle (degrees)</label>
                      <input
                        type="range"
                        min="0"
                        max="90"
                        value={tilt}
                        onChange={(e) => setTilt(parseInt(e.target.value))}
                        className="sunharbor-slider"
                      />
                      <div className="flex justify-between text-sm text-gray-600 mt-1">
                        <span>0°</span>
                        <span className="font-medium">{tilt}°</span>
                        <span>90°</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Shading Factor */}
                  <div className="border-b border-gray-200 pb-6">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                      <Mountain className="w-5 h-5 text-primary-500 mr-2" />
                      Shading Factor
                    </h2>
                    <div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={shadingFactor}
                        onChange={(e) => setShadingFactor(parseInt(e.target.value))}
                        className="sunharbor-slider"
                      />
                      <div className="flex justify-between text-sm text-gray-600 mt-1">
                        <span>No shading (0%)</span>
                        <span className="font-medium">{shadingFactor}%</span>
                        <span>Heavy shading (100%)</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Panel Configuration */}
                  <div className="border-b border-gray-200 pb-6">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                      <Grid3X3 className="w-5 h-5 text-primary-500 mr-2" />
                      Panel Configuration
                    </h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Number of Panels</label>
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
                          <span className="font-medium">{panelCount}</span>
                          <span>50 Panels</span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Panel Width (m)</label>
                          <input
                            type="number"
                            min="0.5"
                            max="2"
                            step="0.1"
                            value={panelWidth}
                            onChange={(e) => setPanelWidth(parseFloat(e.target.value))}
                            className="sunharbor-input"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Panel Height (m)</label>
                          <input
                            type="number"
                            min="1.0"
                            max="3.0"
                            step="0.1"
                            value={panelHeight}
                            onChange={(e) => setPanelHeight(parseFloat(e.target.value))}
                            className="sunharbor-input"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* View Controls */}
                  <div className="border-b border-gray-200 pb-6">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                      <Settings className="w-5 h-5 text-primary-500 mr-2" />
                      Display Options
                    </h2>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Show Grid</span>
                        <button
                          onClick={() => setShowGrid(!showGrid)}
                          className={`p-2 rounded-lg ${showGrid ? 'bg-primary-100 text-primary-600' : 'bg-gray-100 text-gray-500'}`}
                        >
                          {showGrid ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                        </button>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Show Panels</span>
                        <button
                          onClick={() => setShowPanels(!showPanels)}
                          className={`p-2 rounded-lg ${showPanels ? 'bg-primary-100 text-primary-600' : 'bg-gray-100 text-gray-500'}`}
                        >
                          {showPanels ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                        </button>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">View Mode</label>
                        <div className="grid grid-cols-3 gap-2">
                          {(['top', 'side', 'angle'] as const).map((mode) => (
                            <button
                              key={mode}
                              className={`py-2 text-sm ${
                                viewMode === mode ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-700'
                              }`}
                              onClick={() => setViewMode(mode)}
                            >
                              {mode.charAt(0).toUpperCase() + mode.slice(1)}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex flex-col gap-3">
                    <button className="sunharbor-btn sunharbor-btn-primary w-full flex items-center justify-center gap-2">
                      <Download className="w-4 h-4" />
                      Download Layout
                    </button>
                    <button className="sunharbor-btn border border-gray-300 text-gray-700 w-full flex items-center justify-center gap-2">
                      <Share2 className="w-4 h-4" />
                      Share Design
                    </button>
                    <button 
                      className="sunharbor-btn border border-gray-300 text-gray-700 w-full flex items-center justify-center gap-2"
                      onClick={() => {
                        // Reset all values to defaults
                        setRoofDimensions({ length: 30, width: 20 });
                        setOrientation('south');
                        setTilt(30);
                        setShadingFactor(0);
                        setPanelCount(10);
                        setPanelWidth(1.0);
                        setPanelHeight(2.0);
                        setShowGrid(true);
                        setShowPanels(true);
                        setViewMode('top');
                      }}
                    >
                      <RotateCcw className="w-4 h-4" />
                      Reset Design
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Right Panel - Visualization */}
            <div className="lg:w-2/3">
              <div className="bg-white rounded-xl shadow-card p-6 mb-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-gray-800">Visualization</h2>
                  <div className="flex gap-2">
                    <button className="p-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200">
                      <ZoomOut className="w-4 h-4" />
                    </button>
                    <button className="p-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200">
                      <ZoomIn className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                {/* Roof Visualization */}
                <div className="relative bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-gray-200 p-8 min-h-[400px] flex items-center justify-center">
                  <div 
                    className="relative bg-gradient-to-br from-amber-100 to-amber-200 border-2 border-amber-300 rounded-lg"
                    style={{
                      width: `${Math.min(400, roofDimensions.width * 10)}px`,
                      height: `${Math.min(400, roofDimensions.length * 10)}px`,
                      transform: viewMode === 'side' ? 'perspective(500px) rotateX(30deg)' : 
                                viewMode === 'angle' ? 'perspective(500px) rotateX(20deg) rotateY(-15deg)' : 'none'
                    }}
                  >
                    {/* Roof grid */}
                    {showGrid && (
                      <>
                        {/* Horizontal lines */}
                        {[...Array(9)].map((_, i) => (
                          <div 
                            key={`h-${i}`} 
                            className="absolute w-full border-t border-amber-300 border-dashed opacity-30"
                            style={{ top: `${(i+1) * 10}%` }}
                          ></div>
                        ))}
                        {/* Vertical lines */}
                        {[...Array(9)].map((_, i) => (
                          <div 
                            key={`v-${i}`} 
                            className="absolute h-full border-l border-amber-300 border-dashed opacity-30"
                            style={{ left: `${(i+1) * 10}%` }}
                          ></div>
                        ))}
                      </>
                    )}
                    
                    {/* Solar panels */}
                    {showPanels && (
                      <>
                        {Array.from({ length: panelCount }).map((_, i) => {
                          const cols = Math.ceil(Math.sqrt(panelCount));
                          const rows = Math.ceil(panelCount / cols);
                          const col = i % cols;
                          const row = Math.floor(i / cols);
                          
                          const panelWidthPx = (panelWidth * 30); // Convert meters to pixels (approximate)
                          const panelHeightPx = (panelHeight * 30); // Convert meters to pixels (approximate)
                          
                          return (
                            <div
                              key={i}
                              className="absolute bg-gradient-to-br from-blue-400 to-blue-600 border border-blue-700 rounded-sm flex items-center justify-center"
                              style={{
                                width: `${panelWidthPx}px`,
                                height: `${panelHeightPx}px`,
                                left: `${col * (panelWidthPx + 5) + 10}px`,
                                top: `${row * (panelHeightPx + 5) + 10}px`,
                                opacity: 1 - (shadingFactor / 100) * 0.5 // Reduce opacity based on shading
                              }}
                            >
                              <Sun className="w-4 h-4 text-yellow-200 opacity-70" />
                            </div>
                          );
                        })}
                      </>
                    )}
                    
                    {/* Orientation indicator */}
                    <div className="absolute top-2 left-2 bg-white/80 px-2 py-1 rounded text-xs font-medium">
                      {orientation.toUpperCase()}
                    </div>
                    
                    {/* Tilt indicator */}
                    <div className="absolute top-2 right-2 bg-white/80 px-2 py-1 rounded text-xs font-medium">
                      {tilt}° tilt
                    </div>
                  </div>
                  
                  {/* Legend */}
                  <div className="absolute bottom-4 left-4 bg-white/90 p-3 rounded-lg shadow-sm text-sm">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-4 h-4 bg-blue-500 rounded-sm"></div>
                      <span>Solar Panel</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-amber-200 border border-amber-300 rounded-sm"></div>
                      <span>Roof Surface</span>
                    </div>
                  </div>
                </div>
                
                {/* Results Summary */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-primary-50 p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-primary-600">{panelCount}</div>
                    <div className="text-sm text-gray-600">Panels</div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-green-600">{(panelCount * 0.4).toFixed(1)} kW</div>
                    <div className="text-sm text-gray-600">System Size</div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-blue-600">{coveragePercentage.toFixed(1)}%</div>
                    <div className="text-sm text-gray-600">Roof Coverage</div>
                  </div>
                </div>
                
                {/* Production Estimates */}
                <div className="mt-6 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg p-6 text-white">
                  <h3 className="text-lg font-semibold mb-4">Estimated Production</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold">{production.daily} kWh</div>
                      <div className="text-sm opacity-80">Daily</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">{production.monthly} kWh</div>
                      <div className="text-sm opacity-80">Monthly</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">{production.annual} kWh</div>
                      <div className="text-sm opacity-80">Annually</div>
                    </div>
                  </div>
                  <div className="mt-4 text-center text-sm opacity-90">
                    Based on {orientation.toUpperCase()} orientation, {tilt}° tilt, and {shadingFactor}% shading
                  </div>
                </div>
              </div>
              
              {/* Comparison Section */}
              <div className="bg-white rounded-xl shadow-card p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Structure Comparison</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center mb-3">
                      <Mountain className="w-5 h-5 text-primary-500 mr-2" />
                      <h3 className="font-medium text-gray-800">Ground Mounted</h3>
                    </div>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-center">
                        <Zap className="w-4 h-4 text-green-500 mr-2" />
                        <span>Optimal orientation possible</span>
                      </li>
                      <li className="flex items-center">
                        <Monitor className="w-4 h-4 text-green-500 mr-2" />
                        <span>Easy maintenance access</span>
                      </li>
                      <li className="flex items-center">
                        <Battery className="w-4 h-4 text-green-500 mr-2" />
                        <span>Higher efficiency potential</span>
                      </li>
                    </ul>
                    <div className="mt-3 text-primary-600 font-medium">
                      PKR {(panelCount * 0.4 * 18000).toLocaleString()} installation
                    </div>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center mb-3">
                      <Home className="w-5 h-5 text-primary-500 mr-2" />
                      <h3 className="font-medium text-gray-800">Rooftop Mounted</h3>
                    </div>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-center">
                        <Zap className="w-4 h-4 text-green-500 mr-2" />
                        <span>Utilizes existing space</span>
                      </li>
                      <li className="flex items-center">
                        <Monitor className="w-4 h-4 text-green-500 mr-2" />
                        <span>Reduced cable runs</span>
                      </li>
                      <li className="flex items-center">
                        <Battery className="w-4 h-4 text-green-500 mr-2" />
                        <span>Lower structural costs</span>
                      </li>
                    </ul>
                    <div className="mt-3 text-primary-600 font-medium">
                      PKR {(panelCount * 0.4 * 23000).toLocaleString()} installation
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default DesignToolsPage;