'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Users, MessageSquare, ThumbsUp, Eye, Calendar, User, Search, Filter, Star, Award, TrendingUp, Globe } from 'lucide-react';

const CommunityPage = () => {
  // Mock data for community sections
  const communityStats = [
    { value: '15K+', label: 'Active Members', icon: Users },
    { value: '8K+', label: 'Discussions', icon: MessageSquare },
    { value: '2.5M+', label: 'Views', icon: Eye },
    { value: '500+', label: 'Experts', icon: Award },
  ];

  const discussionTopics = [
    {
      id: 1,
      title: 'Solar Installation Cost Breakdown in Pakistan 2024',
      author: 'Ahmed Khan',
      replies: 24,
      views: 1240,
      lastActivity: '2 hours ago',
      category: 'Cost Analysis',
      isPinned: true
    },
    {
      id: 2,
      title: 'Best Solar Panel Brands for Pakistani Climate Conditions',
      author: 'Fatima Ali',
      replies: 18,
      views: 890,
      lastActivity: '5 hours ago',
      category: 'Product Recommendations'
    },
    {
      id: 3,
      title: 'Net Metering Process and Documentation Requirements',
      author: 'Sajid Mahmood',
      replies: 32,
      views: 2100,
      lastActivity: '1 day ago',
      category: 'Policy & Procedures'
    },
    {
      id: 4,
      title: 'DIY Solar Installation: What You Need to Know',
      author: 'Umer Farooq',
      replies: 15,
      views: 750,
      lastActivity: '1 day ago',
      category: 'Installation Tips'
    },
    {
      id: 5,
      title: 'Solar Battery Storage: Lithium vs Lead-Acid Comparison',
      author: 'Dr. Sarah Hassan',
      replies: 28,
      views: 1450,
      lastActivity: '2 days ago',
      category: 'Technology'
    },
    {
      id: 6,
      title: 'Calculating ROI for Solar Investment in Karachi',
      author: 'Bilal Ahmed',
      replies: 22,
      views: 980,
      lastActivity: '2 days ago',
      category: 'Financial Planning'
    }
  ];

  const activeMembers = [
    { id: 1, name: 'Dr. Sarah Hassan', role: 'Solar Engineer', posts: 124, reputation: 4.9 },
    { id: 2, name: 'Ahmed Khan', role: 'Installer', posts: 89, reputation: 4.7 },
    { id: 3, name: 'Fatima Ali', role: 'Homeowner', posts: 67, reputation: 4.8 },
    { id: 4, name: 'Sajid Mahmood', role: 'Consultant', posts: 156, reputation: 4.9 },
    { id: 5, name: 'Umer Farooq', role: 'DIY Enthusiast', posts: 43, reputation: 4.6 },
    { id: 6, name: 'Bilal Ahmed', role: 'Investor', posts: 32, reputation: 4.5 },
  ];

  const recentQuestions = [
    {
      id: 1,
      question: 'What is the best solar panel orientation for Lahore?',
      author: 'Ali Raza',
      timestamp: '10 mins ago',
      answers: 3
    },
    {
      id: 2,
      question: 'How much does solar installation cost for a 2000 sq ft house?',
      author: 'Maria Khan',
      timestamp: '25 mins ago',
      answers: 5
    },
    {
      id: 3,
      question: 'Can I install solar panels myself?',
      author: 'Kamran Shah',
      timestamp: '1 hour ago',
      answers: 8
    },
    {
      id: 4,
      question: 'Which inverter brand is most reliable for Pakistani conditions?',
      author: 'Hassan Ali',
      timestamp: '2 hours ago',
      answers: 4
    }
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
                Solar Community Hub
              </h1>
              <p className="text-xl text-primary-100 mb-8">
                Connect with solar professionals, homeowners, and enthusiasts sharing experiences and advice.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {communityStats.map((stat, index) => (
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

          {/* Discussion Forum */}
          <section className="mb-16">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800">Discussion Forum</h2>
              <button className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                Start New Discussion
              </button>
            </div>
            
            <div className="bg-white rounded-xl shadow-card overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div className="relative flex-grow">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="Search discussions..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  <div className="flex gap-3">
                    <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </button>
                    <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500">
                      <option>All Categories</option>
                      <option>Cost Analysis</option>
                      <option>Product Recommendations</option>
                      <option>Policy & Procedures</option>
                      <option>Installation Tips</option>
                      <option>Technology</option>
                      <option>Financial Planning</option>
                    </select>
                  </div>
                </div>
              </div>
              
              <div className="divide-y divide-gray-200">
                {discussionTopics.map((topic) => (
                  <div key={topic.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start">
                      {topic.isPinned && (
                        <div className="mr-4 mt-1 text-yellow-500">
                          <Award className="w-5 h-5" />
                        </div>
                      )}
                      <div className="flex-grow">
                        <div className="flex items-center mb-2">
                          <h3 className="text-lg font-semibold text-gray-800 mr-3">{topic.title}</h3>
                          <span className="bg-primary-100 text-primary-800 text-xs px-2 py-1 rounded">
                            {topic.category}
                          </span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600 mb-3">
                          <User className="w-4 h-4 mr-2" />
                          <span className="mr-4">{topic.author}</span>
                          <Calendar className="w-4 h-4 mr-2" />
                          <span>{topic.lastActivity}</span>
                        </div>
                        <div className="flex gap-6 text-sm text-gray-600">
                          <div className="flex items-center">
                            <MessageSquare className="w-4 h-4 mr-1" />
                            <span>{topic.replies} replies</span>
                          </div>
                          <div className="flex items-center">
                            <Eye className="w-4 h-4 mr-1" />
                            <span>{topic.views} views</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Active Members & Recent Questions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {/* Active Members */}
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Active Community Members</h2>
              <div className="bg-white rounded-xl shadow-card p-6">
                <div className="space-y-4">
                  {activeMembers.map((member) => (
                    <div key={member.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center">
                        <div className="bg-gray-200 border-2 border-dashed rounded-xl w-12 h-12 mr-4" />
                        <div>
                          <h3 className="font-semibold text-gray-800">{member.name}</h3>
                          <p className="text-sm text-gray-600">{member.role}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center mb-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                          <span className="font-medium">{member.reputation}</span>
                        </div>
                        <div className="text-sm text-gray-600">{member.posts} posts</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Questions */}
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Recent Questions</h2>
              <div className="bg-white rounded-xl shadow-card p-6">
                <div className="space-y-4">
                  {recentQuestions.map((question) => (
                    <div key={question.id} className="p-4 border border-gray-200 rounded-lg">
                      <h3 className="font-medium text-gray-800 mb-2">{question.question}</h3>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center text-sm text-gray-600">
                          <User className="w-4 h-4 mr-2" />
                          <span>{question.author}</span>
                          <Calendar className="w-4 h-4 ml-3 mr-2" />
                          <span>{question.timestamp}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <MessageSquare className="w-4 h-4 mr-1" />
                          <span>{question.answers} answers</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Expert Q&A Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Expert Q&A Sessions</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { 
                  title: 'Solar Installation Workshop', 
                  speaker: 'Dr. Sarah Hassan', 
                  date: 'Jan 25, 2024', 
                  time: '2:00 PM PKT',
                  participants: 120
                },
                { 
                  title: 'Net Metering Process Explained', 
                  speaker: 'Sajid Mahmood', 
                  date: 'Jan 28, 2024', 
                  time: '3:00 PM PKT',
                  participants: 85
                },
                { 
                  title: 'Solar Financing Options', 
                  speaker: 'Bilal Ahmed', 
                  date: 'Feb 2, 2024', 
                  time: '1:00 PM PKT',
                  participants: 65
                }
              ].map((session, index) => (
                <div key={index} className="bg-white rounded-xl shadow-card p-6">
                  <div className="flex items-center mb-4">
                    <div className="bg-primary-100 p-3 rounded-lg mr-4">
                      <Users className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{session.title}</h3>
                      <p className="text-sm text-gray-600">by {session.speaker}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span>{session.date}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <TrendingUp className="w-4 h-4 mr-2" />
                      <span>{session.time}</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-gray-600">
                      {session.participants} registered
                    </div>
                    <button className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                      Register
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Global Community */}
          <section className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-8 text-white">
            <div className="max-w-4xl mx-auto text-center">
              <Globe className="w-16 h-16 text-primary-200 mx-auto mb-6" />
              <h2 className="text-3xl font-bold mb-4">Join Our Global Community</h2>
              <p className="text-primary-100 text-xl mb-6">
                Connect with solar professionals and enthusiasts from around the world. Share experiences, ask questions, and learn from others' journeys.
              </p>
              
              <div className="flex flex-wrap justify-center gap-6 mb-8">
                <div className="flex items-center">
                  <Users className="w-5 h-5 mr-2" />
                  <span>15,000+ Members</span>
                </div>
                <div className="flex items-center">
                  <MessageSquare className="w-5 h-5 mr-2" />
                  <span>8,000+ Discussions</span>
                </div>
                <div className="flex items-center">
                  <Award className="w-5 h-5 mr-2" />
                  <span>500+ Experts</span>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold px-8 py-3 rounded-lg transition-colors">
                  Join Community
                </button>
                <button className="bg-transparent border-2 border-white hover:bg-white/10 font-semibold px-8 py-3 rounded-lg transition-colors">
                  Become an Expert
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default CommunityPage;