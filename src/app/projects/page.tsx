'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Building2, Factory, Home, Warehouse, Sun, Zap, TrendingUp, Users, Globe, Award, Calendar, MapPin, DollarSign, CheckCircle } from 'lucide-react';

const ProjectsPage = () => {
  const pakistanProjects = [
    {
      id: 1,
      name: 'ENSS Corporate Headquarters',
      location: 'Karachi, Pakistan',
      capacity: '500 kW',
      type: 'Commercial',
      status: 'Completed',
      commissionDate: '2023-06-15',
      annualProduction: '850,000 kWh',
      savings: 'PKR 21.25M annually',
      image: '/placeholder-pakistan-project1.jpg',
      description: 'Complete rooftop solar solution for ENSS headquarters featuring 1,250 solar panels with smart monitoring system.'
    },
    {
      id: 2,
      name: 'Lahore Shopping Mall',
      location: 'Lahore, Pakistan',
      capacity: '1.2 MW',
      type: 'Commercial',
      status: 'Completed',
      commissionDate: '2023-03-22',
      annualProduction: '2,100,000 kWh',
      savings: 'PKR 52.5M annually',
      image: '/placeholder-pakistan-project2.jpg',
      description: 'Large-scale commercial solar installation with hybrid inverter system and energy storage capabilities.'
    },
    {
      id: 3,
      name: 'Rawalpindi Industrial Complex',
      location: 'Rawalpindi, Pakistan',
      capacity: '2.5 MW',
      type: 'Industrial',
      status: 'Completed',
      commissionDate: '2023-09-10',
      annualProduction: '4,375,000 kWh',
      savings: 'PKR 109.4M annually',
      image: '/placeholder-pakistan-project3.jpg',
      description: 'Industrial solar solution for manufacturing facility with custom mounting structures and 3-phase inverters.'
    },
    {
      id: 4,
      name: 'Islamabad Residential Society',
      location: 'Islamabad, Pakistan',
      capacity: '300 kW',
      type: 'Residential',
      status: 'Completed',
      commissionDate: '2023-11-05',
      annualProduction: '525,000 kWh',
      savings: 'PKR 13.1M annually',
      image: '/placeholder-pakistan-project4.jpg',
      description: 'Community solar project for residential society with individual metering and net metering setup.'
    }
  ];

  const internationalProjects = [
    {
      id: 1,
      name: 'Silicon Valley Tech Campus',
      location: 'California, USA',
      capacity: '2.0 MW',
      type: 'Commercial',
      status: 'Completed',
      commissionDate: '2023-05-18',
      annualProduction: '3,200,000 kWh',
      savings: '$192,000 annually',
      image: '/placeholder-usa-project1.jpg',
      description: 'State-of-the-art solar installation with battery storage for tech campus achieving 95% energy independence.'
    },
    {
      id: 2,
      name: 'Toronto Hospital Complex',
      location: 'Ontario, Canada',
      capacity: '1.5 MW',
      type: 'Institutional',
      status: 'Completed',
      commissionDate: '2023-08-30',
      annualProduction: '1,800,000 kWh',
      savings: '$216,000 annually',
      image: '/placeholder-canada-project1.jpg',
      description: 'Critical infrastructure solar project with backup power capabilities for hospital operations.'
    },
    {
      id: 3,
      name: 'Sydney Shopping Centre',
      location: 'New South Wales, Australia',
      capacity: '1.8 MW',
      type: 'Commercial',
      status: 'Completed',
      commissionDate: '2023-12-12',
      annualProduction: '3,240,000 kWh',
      savings: '$324,000 annually',
      image: '/placeholder-australia-project1.jpg',
      description: 'Large commercial solar installation with smart grid integration and demand management system.'
    },
    {
      id: 4,
      name: 'London Office District',
      location: 'Greater London, UK',
      capacity: '800 kW',
      type: 'Commercial',
      status: 'Ongoing',
      commissionDate: '2024-03-15 (estimated)',
      annualProduction: '1,200,000 kWh',
      savings: '£180,000 annually',
      image: '/placeholder-uk-project1.jpg',
      description: 'Multi-building office complex solar rollout with innovative financing model for tenants.'
    }
  ];

  const projectStats = [
    { value: '50+', label: 'Projects Completed', icon: Building2 },
    { value: '25MW+', label: 'Total Capacity', icon: Sun },
    { value: '15+', label: 'Countries Served', icon: Globe },
    { value: '4.2M+', label: 'kWh Annually', icon: Zap },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      <main className="flex-grow py-8">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16 rounded-2xl mb-12">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Solar Projects Showcase
              </h1>
              <p className="text-xl text-primary-100 mb-8">
                Real-world solar installations demonstrating our expertise across diverse applications and geographies.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {projectStats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="flex justify-center mb-2">
                      <stat.icon className="w-8 h-8 text-primary-300" />
                    </div>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <div className="text-primary-200 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Pakistan Projects */}
          <section className="mb-16">
            <div className="flex items-center mb-8">
              <MapPin className="w-8 h-8 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-800">Pakistan Projects</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {pakistanProjects.map((project) => (
                <div key={project.id} className="bg-white rounded-xl shadow-card overflow-hidden">
                  <div className="h-48 bg-gradient-to-r from-blue-500 to-indigo-600 relative">
                    <div className="absolute top-4 right-4 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                      {project.status}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-bold text-gray-800">{project.name}</h3>
                      <span className="bg-primary-100 text-primary-800 px-2 py-1 rounded text-sm font-medium">
                        {project.capacity}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-4">{project.description}</p>
                    
                    <div className="flex items-center text-sm text-gray-500 mb-4">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span>{project.location}</span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2 text-gray-500" />
                        <span className="text-sm">Commissioned: {new Date(project.commissionDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center">
                        <Zap className="w-4 h-4 mr-2 text-gray-500" />
                        <span className="text-sm">{project.annualProduction}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <DollarSign className="w-4 h-4 mr-1 text-green-600" />
                        <span className="font-semibold text-green-700">{project.savings}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <TrendingUp className="w-4 h-4 mr-1" />
                        <span>Type: {project.type}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* International Projects */}
          <section>
            <div className="flex items-center mb-8">
              <Globe className="w-8 h-8 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-800">International Projects</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {internationalProjects.map((project) => (
                <div key={project.id} className="bg-white rounded-xl shadow-card overflow-hidden">
                  <div className="h-48 bg-gradient-to-r from-emerald-500 to-teal-600 relative">
                    <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-medium ${
                      project.status === 'Completed' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {project.status}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-bold text-gray-800">{project.name}</h3>
                      <span className="bg-primary-100 text-primary-800 px-2 py-1 rounded text-sm font-medium">
                        {project.capacity}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-4">{project.description}</p>
                    
                    <div className="flex items-center text-sm text-gray-500 mb-4">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span>{project.location}</span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2 text-gray-500" />
                        <span className="text-sm">
                          {project.status === 'Completed' 
                            ? `Commissioned: ${new Date(project.commissionDate).toLocaleDateString()}` 
                            : `Est. Completion: ${new Date(project.commissionDate).toLocaleDateString()}`
                          }
                        </span>
                      </div>
                      <div className="flex items-center">
                        <Zap className="w-4 h-4 mr-2 text-gray-500" />
                        <span className="text-sm">{project.annualProduction}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <DollarSign className="w-4 h-4 mr-1 text-green-600" />
                        <span className="font-semibold text-green-700">{project.savings}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <TrendingUp className="w-4 h-4 mr-1" />
                        <span>Type: {project.type}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* EPC Partners Section */}
          <section className="mt-16 bg-white rounded-xl shadow-card p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Our EPC Partners</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                We collaborate with leading Engineering, Procurement, and Construction companies worldwide to deliver exceptional solar projects.
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {['SunPower', 'First Solar', 'Canadian Solar', 'JinkoSolar', 'Trina Solar', 'Longi Solar', 'Enphase', 'SolarEdge'].map((partner, index) => (
                <div key={index} className="flex flex-col items-center p-6 border border-gray-200 rounded-lg hover:border-primary-300 transition-colors">
                  <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 mb-4" />
                  <h3 className="font-semibold text-gray-800">{partner}</h3>
                  <p className="text-sm text-gray-600 mt-1">Technology Partner</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ProjectsPage;