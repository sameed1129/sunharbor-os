'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Phone, MessageSquare, Mail, MapPin, Globe, Clock, Users, Building2, Send, CheckCircle } from 'lucide-react';
import { useState } from 'react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      value: '+92-335-3903791',
      description: 'Available 24/7 for urgent inquiries'
    },
    {
      icon: MessageSquare,
      title: 'WhatsApp',
      value: '+923039240414',
      description: 'Quick responses via WhatsApp'
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'info@thesunharbor.com',
      description: 'General inquiries and support'
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Pakistan',
      description: 'Serving customers globally'
    },
    {
      icon: Clock,
      title: 'Support Hours',
      value: '24/7',
      description: 'Round-the-clock assistance'
    },
    {
      icon: Globe,
      title: 'Website',
      value: 'thesunharbor.com',
      description: 'Learn more about our services'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    // Reset form after submission
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      setIsSubmitted(false);
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      <main className="flex-grow py-8">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16 rounded-2xl mb-12">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Contact SunHarbor
              </h1>
              <p className="text-xl text-primary-100 mb-8">
                Get in touch with our solar experts for personalized assistance with your solar project.
              </p>
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-8">Get in Touch</h2>
              
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start p-4 bg-white rounded-xl shadow-sm">
                    <div className="bg-primary-100 p-3 rounded-lg mr-4">
                      <info.icon className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{info.title}</h3>
                      <p className="text-primary-600 font-medium">{info.value}</p>
                      <p className="text-gray-600 text-sm">{info.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="mt-12">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Follow Us</h3>
                <div className="flex space-x-4">
                  {[
                    { name: 'Facebook', url: 'https://www.facebook.com/share/1H6nzkFay3/?mibextid=wwXIfr' },
                    { name: 'Instagram', url: 'https://instagram.com/sunharbor.energy' },
                    { name: 'LinkedIn', url: 'https://www.linkedin.com/company/109394659/admin/dashboard/' }
                  ].map((social, index) => (
                    <a 
                      key={index} 
                      href={social.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-primary-100 hover:bg-primary-200 p-3 rounded-lg transition-colors"
                    >
                      <span className="sr-only">{social.name}</span>
                      <div className="bg-gray-200 border-2 border-dashed rounded-xl w-6 h-6" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-8">Send Us a Message</h2>
              
              {isSubmitted ? (
                <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
                  <div className="flex justify-center mb-4">
                    <CheckCircle className="w-12 h-12 text-green-500" />
                  </div>
                  <h3 className="text-xl font-bold text-green-800 mb-2">Message Sent Successfully!</h3>
                  <p className="text-green-700">
                    Thank you for contacting us. Our team will get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-card p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="sunharbor-input"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="sunharbor-input"
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="sunharbor-input"
                        placeholder="Enter your phone number"
                      />
                    </div>
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                        Subject
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="sunharbor-input"
                        placeholder="What is this regarding?"
                      />
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="sunharbor-input"
                      placeholder="Tell us how we can help you with your solar project..."
                    ></textarea>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors"
                  >
                    <Send className="w-5 h-5" />
                    Send Message
                  </button>
                </form>
              )}

              {/* FAQ Section */}
              <div className="mt-12">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Frequently Asked Questions</h3>
                <div className="space-y-4">
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <h4 className="font-semibold text-gray-800 mb-2">How quickly will you respond to my inquiry?</h4>
                    <p className="text-gray-600">We typically respond within 2-4 hours during business hours. For urgent matters, please call us directly.</p>
                  </div>
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <h4 className="font-semibold text-gray-800 mb-2">Do you provide on-site consultations?</h4>
                    <p className="text-gray-600">Yes, we offer on-site consultations in Pakistan and can connect you with certified partners globally.</p>
                  </div>
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <h4 className="font-semibold text-gray-800 mb-2">Is there a fee for your consultation services?</h4>
                    <p className="text-gray-600">Our initial consultation and solar calculations are completely free. We only charge if you proceed with a solar installation project.</p>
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

export default ContactPage;