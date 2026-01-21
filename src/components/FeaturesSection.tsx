import { Calculator, Wrench, Grid3X3, Newspaper, Building, Users, Zap, Globe, Shield, TrendingUp } from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      icon: Calculator,
      title: "Professional Solar Calculator",
      description: "Advanced solar system sizing with regional accuracy, appliance-based calculations, and real-time pricing."
    },
    {
      icon: Wrench,
      title: "Roof Design Tool",
      description: "Interactive solar panel layout designer with shading analysis, tilt optimization, and visual system preview."
    },
    {
      icon: Grid3X3,
      title: "Global Product Database",
      description: "Comprehensive database of solar panels, inverters, batteries, and accessories with specs and pricing."
    },
    {
      icon: Newspaper,
      title: "Renewable News Center",
      description: "Curated renewable energy news from global sources with AI-powered summaries and insights."
    },
    {
      icon: Building,
      title: "Project Showcase",
      description: "Real-world solar installation examples from Pakistan and international markets with performance data."
    },
    {
      icon: Users,
      title: "Community Hub",
      description: "Connect with solar professionals, homeowners, and enthusiasts sharing experiences and advice."
    }
  ];

  const stats = [
    { value: "99%", label: "Accuracy Rate" },
    { value: "50+", label: "Countries Supported" },
    { value: "10K+", label: "Solar Projects Analyzed" },
    { value: "24/7", label: "Global Support" }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need for <span className="text-primary-600">Solar Success</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our platform combines cutting-edge technology with global intelligence to make solar decisions simple and accurate.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="sunharbor-card border border-gray-200 hover:border-primary-300 transition-all duration-300 group"
            >
              <div className="flex items-start mb-4">
                <div className="bg-primary-100 p-3 rounded-lg group-hover:bg-primary-200 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary-600" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Additional Benefits */}
        <div className="mt-20 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-8 md:p-12 text-white">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-2/3 mb-8 md:mb-0">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Trusted by Solar Professionals Worldwide</h3>
              <p className="text-primary-100 text-lg">
                Join thousands of solar professionals who rely on SunHarbor for accurate calculations, 
                project planning, and lead generation.
              </p>
            </div>
            <div className="md:w-1/3 flex justify-center md:justify-end">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((item) => (
                  <div key={item} className="w-12 h-12 rounded-full bg-white border-2 border-primary-300 flex items-center justify-center text-primary-600 font-bold">
                    {item}
                  </div>
                ))}
                <div className="w-12 h-12 rounded-full bg-primary-600 border-2 border-white flex items-center justify-center text-white font-bold">
                  +9k
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;