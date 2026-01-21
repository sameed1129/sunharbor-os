'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Users, Globe, Sun, Zap, Award, Building2, MapPin, Phone, Mail, Calendar, Star } from 'lucide-react';

const AboutPage = () => {
  const teamMembers = [
    {
      id: 1,
      name: 'Muhammad Ahmed',
      role: 'Founder & CEO',
      bio: 'Solar energy expert with 15+ years in renewable energy sector. Led multiple large-scale solar projects across Pakistan.',
      image: '/placeholder-ceo.jpg'
    },
    {
      id: 2,
      name: 'Dr. Fatima Khan',
      role: 'CTO & Technical Director',
      bio: 'PhD in Renewable Energy Engineering. Specialized in solar system optimization and grid integration technologies.',
      image: '/placeholder-cto.jpg'
    },
    {
      id: 3,
      name: 'Sajid Mahmood',
      role: 'Head of Operations',
      bio: 'Former senior executive at National Electric Power Regulatory Authority with expertise in energy policy and regulations.',
      image: '/placeholder-head-ops.jpg'
    },
    {
      id: 4,
      name: 'Umer Farooq',
      role: 'Lead Developer',
      bio: 'Software architect specializing in energy management systems and IoT solutions for renewable energy.',
      image: '/placeholder-lead-dev.jpg'
    }
  ];

  const companyStats = [
    { value: '2020', label: 'Founded', icon: Calendar },
    { value: '50K+', label: 'Users Served', icon: Users },
    { value: '50+', label: 'Countries', icon: Globe },
    { value: '100%', label: 'Accuracy Rate', icon: Award },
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
                About SunHarbor
              </h1>
              <p className="text-xl text-primary-100 mb-8">
                The world's most trusted solar decision platform combining professional-grade solar calculations with global renewable energy intelligence.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {companyStats.map((stat, index) => (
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

          {/* Mission Statement */}
          <section className="mb-16">
            <div className="bg-white rounded-xl shadow-card p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  At SunHarbor, we're on a mission to democratize solar energy decisions. We believe that everyone deserves 
                  access to accurate, reliable information about solar energy systems, regardless of their technical background 
                  or location.
                </p>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  Our platform empowers homeowners, businesses, and solar professionals with professional-grade tools that were 
                  previously only available to large corporations. Through our comprehensive suite of services, we aim to accelerate 
                  the adoption of solar energy worldwide by making the decision-making process transparent, accurate, and accessible.
                </p>
                <p className="text-gray-700 text-lg leading-relaxed">
                  We're committed to providing unbiased information, connecting people with reliable solar professionals, and 
                  contributing to a sustainable future powered by renewable energy.
                </p>
              </div>
            </div>
          </section>

          {/* Our Story */}
          <section className="mb-16">
            <div className="bg-white rounded-xl shadow-card p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h2>
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-700 text-lg leading-relaxed mb-4">
                  SunHarbor was founded in 2020 by a team of renewable energy experts and software engineers who recognized a 
                  critical gap in the solar industry. Traditional solar calculators were either too simplistic to provide accurate 
                  results or too complex for average consumers to use effectively.
                </p>
                <p className="text-gray-700 text-lg leading-relaxed mb-4">
                  Starting from Pakistan, we set out to create the world's most accurate and user-friendly solar decision platform. 
                  Our initial focus was on developing calculators that could account for Pakistan's unique climate conditions, 
                  electrical systems, and appliance usage patterns.
                </p>
                <p className="text-gray-700 text-lg leading-relaxed mb-4">
                  As word spread about our accurate calculations and user-friendly interface, we expanded our platform to serve 
                  customers across South Asia, then globally. Today, SunHarbor serves over 50,000 users across 50+ countries, 
                  maintaining our commitment to accuracy and accessibility.
                </p>
                <p className="text-gray-700 text-lg leading-relaxed">
                  Our success is measured not just in users served, but in the successful solar installations we've helped 
                  facilitate. Each system sized with SunHarbor contributes to reducing carbon emissions and advancing sustainable 
                  energy adoption worldwide.
                </p>
              </div>
            </div>
          </section>

          {/* Our Values */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-card p-6">
                <div className="bg-primary-100 p-3 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                  <Sun className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Accuracy First</h3>
                <p className="text-gray-600">
                  We prioritize precision in every calculation, ensuring our users make informed decisions based on reliable data.
                </p>
              </div>
              <div className="bg-white rounded-xl shadow-card p-6">
                <div className="bg-primary-100 p-3 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Accessibility</h3>
                <p className="text-gray-600">
                  We make professional-grade solar tools available to everyone, regardless of their technical background.
                </p>
              </div>
              <div className="bg-white rounded-xl shadow-card p-6">
                <div className="bg-primary-100 p-3 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                  <Globe className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Global Impact</h3>
                <p className="text-gray-600">
                  We're committed to accelerating renewable energy adoption worldwide through our platform.
                </p>
              </div>
            </div>
          </section>

          {/* Leadership Team */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Leadership Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {teamMembers.map((member) => (
                <div key={member.id} className="bg-white rounded-xl shadow-card overflow-hidden">
                  <div className="h-48 bg-gradient-to-r from-blue-500 to-indigo-600 relative">
                    <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-full" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800">{member.name}</h3>
                    <p className="text-primary-600 font-medium mb-2">{member.role}</p>
                    <p className="text-gray-600 text-sm">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Company Recognition */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Recognition & Achievements</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-card p-6 border border-yellow-200">
                <div className="flex items-center mb-4">
                  <Award className="w-8 h-8 text-yellow-500 mr-3" />
                  <h3 className="text-lg font-bold text-gray-800">Top Solar App 2023</h3>
                </div>
                <p className="text-gray-600 text-sm">Recognized by Renewable Energy Association for excellence in solar education tools.</p>
              </div>
              <div className="bg-white rounded-xl shadow-card p-6 border border-green-200">
                <div className="flex items-center mb-4">
                  <Star className="w-8 h-8 text-green-500 mr-3" />
                  <h3 className="text-lg font-bold text-gray-800">4.9/5 Rating</h3>
                </div>
                <p className="text-gray-600 text-sm">Based on 5,000+ verified customer reviews across platforms.</p>
              </div>
              <div className="bg-white rounded-xl shadow-card p-6 border border-blue-200">
                <div className="flex items-center mb-4">
                  <Globe className="w-8 h-8 text-blue-500 mr-3" />
                  <h3 className="text-lg font-bold text-gray-800">50+ Countries</h3>
                </div>
                <p className="text-gray-600 text-sm">Serving solar professionals and homeowners worldwide since 2020.</p>
              </div>
            </div>
          </section>

          {/* Contact Information */}
          <section className="bg-white rounded-xl shadow-card p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Get in Touch</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex items-start">
                <MapPin className="w-6 h-6 text-primary-600 mr-4 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Location</h3>
                  <p className="text-gray-600">Pakistan</p>
                </div>
              </div>
              <div className="flex items-start">
                <Phone className="w-6 h-6 text-primary-600 mr-4 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Phone</h3>
                  <p className="text-gray-600">+92-335-3903791</p>
                </div>
              </div>
              <div className="flex items-start">
                <Mail className="w-6 h-6 text-primary-600 mr-4 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Email</h3>
                  <p className="text-gray-600">info@thesunharbor.com</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default AboutPage;