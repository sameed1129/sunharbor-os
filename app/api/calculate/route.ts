import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Extract parameters from request
    const {
      monthlyBill,
      roofArea,
      location,
      appliances,
      buildingType,
      energyConsumption,
      investmentAmount,
      systemSize
    } = body;

    // Perform solar calculation based on input parameters
    let calculationResult: any = {};

    if (monthlyBill && roofArea) {
      // Quick calculation mode
      const systemSizeKw = monthlyBill * 0.0015;
      const panelCount = Math.round(systemSizeKw * 4);
      const inverterSize = systemSizeKw;
      const estimatedCost = systemSizeKw * 3000;
      const roi = (estimatedCost / (monthlyBill * 12)) * 0.8;
      const co2Savings = systemSizeKw * 1.2;

      calculationResult = {
        systemSize: systemSizeKw.toFixed(2),
        panelCount,
        inverterSize: inverterSize.toFixed(2),
        estimatedCost: estimatedCost.toFixed(2),
        roi: roi.toFixed(1),
        co2Savings: co2Savings.toFixed(2),
        annualProduction: (systemSizeKw * 1500).toFixed(0),
        monthlyProduction: (systemSizeKw * 125).toFixed(0),
        calculationMode: 'quick'
      };
    } else if (appliances) {
      // Appliance-based calculation
      let totalPower = 0;
      appliances.forEach((appliance: any) => {
        const dailyUsage = parseFloat(appliance.power || 0) * parseFloat(appliance.hours || 0);
        totalPower += dailyUsage;
      });
      
      const monthlyConsumption = totalPower * 30;
      const systemSizeKw = monthlyConsumption / 125; // Assuming 125 kWh per kW per month
      const panelCount = Math.round(systemSizeKw * 4);
      const inverterSize = systemSizeKw;
      const estimatedCost = systemSizeKw * 3000;
      const roi = (estimatedCost / (monthlyConsumption / 30 * 0.12 * 12)) * 0.8; // Assuming $0.12/kWh
      const co2Savings = systemSizeKw * 1.2;

      calculationResult = {
        systemSize: systemSizeKw.toFixed(2),
        panelCount,
        inverterSize: inverterSize.toFixed(2),
        estimatedCost: estimatedCost.toFixed(2),
        roi: roi.toFixed(1),
        co2Savings: co2Savings.toFixed(2),
        annualProduction: (systemSizeKw * 1500).toFixed(0),
        monthlyProduction: (systemSizeKw * 125).toFixed(0),
        calculationMode: 'appliance'
      };
    } else if (buildingType && energyConsumption) {
      // Installer/EPC calculation
      const annualConsumption = parseFloat(energyConsumption);
      const systemSizeKw = annualConsumption / 1500; // Assuming 1500 kWh per kW per year
      const panelCount = Math.round(systemSizeKw * 4);
      const inverterSize = systemSizeKw;
      const estimatedCost = systemSizeKw * 2800; // Lower cost for larger systems
      const roi = (estimatedCost / (annualConsumption * 0.12)) * 0.8; // Assuming $0.12/kWh
      const co2Savings = systemSizeKw * 1.2;

      calculationResult = {
        systemSize: systemSizeKw.toFixed(2),
        panelCount,
        inverterSize: inverterSize.toFixed(2),
        estimatedCost: estimatedCost.toFixed(2),
        roi: roi.toFixed(1),
        co2Savings: co2Savings.toFixed(2),
        annualProduction: (systemSizeKw * 1500).toFixed(0),
        monthlyProduction: (systemSizeKw * 125).toFixed(0),
        calculationMode: 'installer'
      };
    } else if (investmentAmount) {
      // Investor ROI calculation
      const invAmount = parseFloat(investmentAmount);
      const sysSize = invAmount / 2500; // Assuming $2500/kW for investor-grade systems
      const panelCount = Math.round(sysSize * 4);
      const inverterSize = sysSize;
      const annualRevenue = sysSize * 1500 * 0.10; // 10 cents per kWh
      const roiPercent = (annualRevenue / invAmount) * 100;

      calculationResult = {
        systemSize: sysSize.toFixed(2),
        panelCount,
        inverterSize: inverterSize.toFixed(2),
        estimatedCost: invAmount.toFixed(2),
        roi: roiPercent.toFixed(1),
        co2Savings: (sysSize * 1.2).toFixed(2),
        annualProduction: (sysSize * 1500).toFixed(0),
        monthlyProduction: (sysSize * 125).toFixed(0),
        calculationMode: 'investor'
      };
    }

    return NextResponse.json({
      success: true,
      data: calculationResult
    });
  } catch (error) {
    console.error('Solar calculation error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to perform solar calculation'
    }, { status: 500 });
  }
}