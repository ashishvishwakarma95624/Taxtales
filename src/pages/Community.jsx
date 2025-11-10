import { useState } from "react";
import { 
  FaUsers, 
  FaCalendarAlt, 
  FaComments, 
  FaBook, 
  FaHandshake, 
  FaChartLine,
  FaSearch,
  FaArrowRight,
  FaStar,
  FaUserPlus,
  FaQuestionCircle,
  FaLightbulb
} from "react-icons/fa";

export default function Community() {
  const [activeTab, setActiveTab] = useState('events');
  const [searchQuery, setSearchQuery] = useState('');

  // Community Events Data
  const events = [
    {
      id: 1,
      title: "Tax Planning Workshop 2024",
      date: "2024-03-15",
      time: "6:00 PM EST",
      type: "virtual",
      attendees: 45,
      description: "Learn advanced tax strategies for small business owners",
      speaker: "Gurinder Singh, CPA",
      image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 2,
      title: "Small Business Networking Mixer",
      date: "2024-03-22",
      time: "7:00 PM EST",
      type: "virtual",
      location: "Toronto Downtown",
      attendees: 30,
      description: "Connect with fellow entrepreneurs and share experiences",
      image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 3,
      title: "Q&A: GST/HST Filing Updates",
      date: "2024-04-05",
      time: "5:30 PM EST",
      type: "virtual",
      attendees: 62,
      description: "Get your questions answered about recent tax changes",
      speaker: "TaxTales Expert Team",
      image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=500&q=80"
    }
  ];

  // Discussion Topics
  const discussions = [
    {
      id: 1,
      title: "Best accounting software for restaurants?",
      author: "Maria's Cafe",
      replies: 24,
      views: 156,
      lastActivity: "2 hours ago",
      category: "Software"
    },
    {
      id: 2,
      title: "How to handle contractor payments efficiently?",
      author: "FreelanceDesigner",
      replies: 18,
      views: 89,
      lastActivity: "5 hours ago",
      category: "Payroll"
    },
    {
      id: 3,
      title: "Tax deductions for home-based businesses",
      author: "HomeBizOwner",
      replies: 32,
      views: 210,
      lastActivity: "1 day ago",
      category: "Tax Tips"
    },
    {
      id: 4,
      title: "QuickBooks vs FreshBooks - Your experiences?",
      author: "StartupFounder",
      replies: 41,
      views: 187,
      lastActivity: "1 day ago",
      category: "Software"
    }
  ];

  // Success Stories
  const successStories = [
    {
      id: 1,
      name: "Sarah Chen",
      business: "Boutique Bakery",
      story: "TaxTales helped me save over $8,000 in taxes through proper expense tracking and deductions I didn't know existed!",
      image: "👩‍🍳",
      savings: "$8,200"
    },
    {
      id: 2,
      name: "Mike Rodriguez",
      business: "Digital Marketing Agency",
      story: "The payroll management system saved me 10+ hours per month. Now I can focus on growing my business!",
      image: "👨‍💻",
      savings: "15 hours/month"
    },
    {
      id: 3,
      name: "Emily Watson",
      business: "Consulting Firm",
      story: "Their tax planning advice helped me structure my business optimally, reducing my tax liability by 25%.",
      image: "👩‍💼",
      savings: "25% reduction"
    }
  ];

  // Resources
  const resources = [
    {
      title: "Small Business Tax Guide 2024",
      type: "ebook",
      icon: <FaBook className="text-2xl text-blue-600" />,
      description: "Comprehensive guide to tax deductions and compliance"
    },
    {
      title: "Payroll Setup Checklist",
      type: "template",
      icon: <FaChartLine className="text-2xl text-green-600" />,
      description: "Step-by-step payroll implementation guide"
    },
    {
      title: "Expense Tracking Template",
      type: "template",
      icon: <FaChartLine className="text-2xl text-purple-600" />,
      description: "Free Excel template for expense management"
    },
    {
      title: "GST/HST Filing Calendar",
      type: "tool",
      icon: <FaCalendarAlt className="text-2xl text-orange-600" />,
      description: "Never miss a filing deadline again"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-indigo-800 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">TaxTales Community</h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
            Connect, Learn, and Grow with Fellow Entrepreneurs and Tax Professionals
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold px-8 py-4 rounded-lg transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2">
              <FaUserPlus />
              <span>Join Community</span>
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-gray-900 font-semibold px-8 py-4 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2">
              <FaCalendarAlt />
              <span>View Events</span>
            </button>
          </div>
        </div>
      </section>

      {/* Community Stats */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "1,200+", label: "Community Members", icon: <FaUsers className="text-3xl text-blue-600 mx-auto mb-4" /> },
              { number: "45+", label: "Events Hosted", icon: <FaCalendarAlt className="text-3xl text-green-600 mx-auto mb-4" /> },
              { number: "2,500+", label: "Discussions", icon: <FaComments className="text-3xl text-purple-600 mx-auto mb-4" /> },
              { number: "98%", label: "Satisfaction Rate", icon: <FaStar className="text-3xl text-yellow-600 mx-auto mb-4" /> }
            ].map((stat, index) => (
              <div key={index} className="p-6 rounded-2xl bg-gray-50 hover:shadow-lg transition-shadow duration-300">
                {stat.icon}
                <h3 className="text-3xl font-bold text-gray-800 mb-2">{stat.number}</h3>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Tabs */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center mb-12 border-b border-gray-200">
            {[
              { id: 'events', label: 'Events & Workshops', icon: <FaCalendarAlt /> },
              { id: 'discussions', label: 'Discussions', icon: <FaComments /> },
              { id: 'stories', label: 'Success Stories', icon: <FaHandshake /> },
              { id: 'resources', label: 'Resources', icon: <FaBook /> }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-4 font-semibold border-b-2 transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'border-yellow-500 text-yellow-600 bg-yellow-50'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search community discussions, events, and resources..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Tab Content */}
          <div className="max-w-7xl mx-auto">
            {/* Events Tab */}
            {activeTab === 'events' && (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {events.map((event) => (
                  <div key={event.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                    <img 
                      src={event.image} 
                      alt={event.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          event.type === 'virtual' 
                            ? 'bg-blue-100 text-blue-800' 
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {event.type === 'virtual' ? 'Virtual' : 'In-Person'}
                        </span>
                        <span className="text-sm text-gray-500">{event.attendees} attending</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-800 mb-3">{event.title}</h3>
                      <p className="text-gray-600 mb-4">{event.description}</p>
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center text-gray-600">
                          <FaCalendarAlt className="mr-3 text-yellow-500" />
                          <span>{new Date(event.date).toLocaleDateString()} • {event.time}</span>
                        </div>
                        {event.location && (
                          <div className="flex items-center text-gray-600">
                            <span className="mr-3">📍</span>
                            <span>{event.location}</span>
                          </div>
                        )}
                        {event.speaker && (
                          <div className="flex items-center text-gray-600">
                            <span className="mr-3">👨‍💼</span>
                            <span>{event.speaker}</span>
                          </div>
                        )}
                      </div>
                      <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-semibold py-3 rounded-lg transition-colors duration-300 flex items-center justify-center space-x-2">
                        <span>Register Now</span>
                        <FaArrowRight />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Discussions Tab */}
            {activeTab === 'discussions' && (
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="p-6 border-b border-gray-200">
                  <button className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-semibold px-6 py-3 rounded-lg transition-colors duration-300 flex items-center space-x-2">
                    <FaComments />
                    <span>Start New Discussion</span>
                  </button>
                </div>
                <div className="divide-y divide-gray-100">
                  {discussions.map((topic) => (
                    <div key={topic.id} className="p-6 hover:bg-gray-50 transition-colors duration-200">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-800 mb-2 hover:text-yellow-600 cursor-pointer">
                            {topic.title}
                          </h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span>By {topic.author}</span>
                            <span>{topic.replies} replies</span>
                            <span>{topic.views} views</span>
                            <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs">
                              {topic.category}
                            </span>
                          </div>
                        </div>
                        <div className="text-right text-sm text-gray-500">
                          {topic.lastActivity}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Success Stories Tab */}
            {activeTab === 'stories' && (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {successStories.map((story) => (
                  <div key={story.id} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                    <div className="text-4xl mb-4">{story.image}</div>
                    <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold inline-block mb-4">
                      Saved {story.savings}
                    </div>
                    <p className="text-gray-700 italic mb-6 text-lg leading-relaxed">
                      "{story.story}"
                    </p>
                    <div>
                      <h4 className="font-bold text-gray-800 text-lg">{story.name}</h4>
                      <p className="text-gray-600">{story.business}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Resources Tab */}
            {activeTab === 'resources' && (
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {resources.map((resource, index) => (
                  <div key={index} className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                    <div className="bg-gray-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      {resource.icon}
                    </div>
                    <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full mb-4 inline-block">
                      {resource.type.toUpperCase()}
                    </span>
                    <h3 className="font-bold text-gray-800 mb-3 text-lg">{resource.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{resource.description}</p>
                    <button className="text-yellow-600 hover:text-yellow-700 font-semibold text-sm flex items-center justify-center space-x-1 mx-auto">
                      <span>Download</span>
                      <FaArrowRight className="text-xs" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}