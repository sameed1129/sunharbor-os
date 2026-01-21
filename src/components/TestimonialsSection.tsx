import { Star, Users, Building, Home, Factory } from 'lucide-react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      quote: "SunHarbor's calculator helped me size my solar system perfectly. I'm saving 70% on electricity bills and the payback period was exactly as predicted.",
      author: "Ahmed Khan",
      role: "Homeowner",
      location: "Karachi, Pakistan",
      rating: 5,
      type: "home"
    },
    {
      quote: "As a solar installer, I recommend SunHarbor to my clients. The accuracy of calculations and professional presentation builds trust and closes deals faster.",
      author: "Sarah Johnson",
      role: "Solar Installation Manager",
      location: "California, USA",
      rating: 5,
      type: "business"
    },
    {
      quote: "Our factory's energy costs dropped by 85% after installing a system sized with SunHarbor. The industrial load calculations were spot-on.",
      author: "Muhammad Ali",
      role: "Factory Owner",
      location: "Lahore, Pakistan",
      rating: 5,
      type: "industrial"
    },
    {
      quote: "The roof design tool saved us hours of work. We can now present professional layouts to clients with accurate production estimates.",
      author: "David Chen",
      role: "Solar EPC Consultant",
      location: "Toronto, Canada",
      rating: 5,
      type: "professional"
    },
    {
      quote: "I compared multiple solar calculators and SunHarbor was the most accurate. Their appliance-based approach makes sense for Pakistani homes.",
      author: "Fatima Ahmed",
      role: "Architect",
      location: "Islamabad, Pakistan",
      rating: 5,
      type: "home"
    },
    {
      quote: "The community forum connected me with other solar adopters. Sharing experiences and tips accelerated my learning process.",
      author: "Robert Smith",
      role: "Business Owner",
      location: "Sydney, Australia",
      rating: 5,
      type: "business"
    }
  ];

  const propertyTypes = [
    { icon: Home, label: "Residential", count: "50K+" },
    { icon: Building, label: "Commercial", count: "15K+" },
    { icon: Factory, label: "Industrial", count: "5K+" },
    { icon: Users, label: "Community", count: "100K+" }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Trusted by <span className="text-primary-600">Solar Adopters</span> Worldwide
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real feedback from homeowners, businesses, and professionals who've transformed their energy usage with SunHarbor.
          </p>
        </div>

        {/* Property Types Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {propertyTypes.map((item, index) => (
            <div key={index} className="bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 rounded-lg mb-4">
                <item.icon className="w-6 h-6 text-primary-600" />
              </div>
              <div className="text-2xl font-bold text-gray-800 mb-1">{item.count}</div>
              <div className="text-gray-600">{item.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100"
            >
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <p className="text-gray-700 mb-6 italic">"{testimonial.quote}"</p>
              
              <div>
                <div className="font-semibold text-gray-800">{testimonial.author}</div>
                <div className="text-sm text-gray-600">{testimonial.role}, {testimonial.location}</div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Ready to Transform Your Energy Usage?</h3>
          <p className="text-primary-100 text-lg mb-6 max-w-2xl mx-auto">
            Join thousands of satisfied users who've made the switch to solar with confidence using SunHarbor's professional tools.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="/calculator" 
              className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg inline-block transition-colors"
            >
              Calculate Your Solar Potential
            </a>
            <a 
              href="/contact" 
              className="bg-transparent border-2 border-white hover:bg-white/10 font-semibold py-3 px-8 rounded-lg inline-block transition-colors"
            >
              Contact Our Experts
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;