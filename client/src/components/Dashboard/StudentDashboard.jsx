import React from 'react';

const StudentDashboard = () => {
  const features = [
    {
      id: 1,
      title: "AI Chat Support",
      description: "Chat with our AI assistant for immediate support and coping strategies.",
      status: "Available Now",
      bgColor: "bg-blue-50",
      textColor: "text-blue-800",
      contentColor: "text-blue-600",
      icon: "💬",
      statusColor: "bg-blue-100 text-blue-800"
    },
    {
      id: 2,
      title: "Book Appointment",
      description: "Schedule a session with a certified counselor for personalized support.",
      status: "Coming Soon",
      bgColor: "bg-green-50",
      textColor: "text-green-800",
      contentColor: "text-green-600",
      icon: "📅",
      statusColor: "bg-green-100 text-green-800"
    },
    {
      id: 3,
      title: "Resources Library",
      description: "Access articles, videos, and tools for mental wellness and self-care.",
      status: "Coming Soon",
      bgColor: "bg-purple-50",
      textColor: "text-purple-800",
      contentColor: "text-purple-600",
      icon: "📚",
      statusColor: "bg-purple-100 text-purple-800"
    },
    {
      id: 4,
      title: "Peer Support",
      description: "Connect with other students in a safe, moderated community space.",
      status: "Coming Soon",
      bgColor: "bg-yellow-50",
      textColor: "text-yellow-800",
      contentColor: "text-yellow-600",
      icon: "👥",
      statusColor: "bg-yellow-100 text-yellow-800"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6">
        {/* Header Section */}
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-3">
            Student Dashboard
          </h1>
          <p className="text-lg text-gray-600">
            Welcome to your mental health support dashboard. This is where you'll access all the resources
            and tools to support your wellbeing journey.
          </p>
        </header>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="bg-primary-600 hover:bg-primary-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200">
              Start Chat Session
            </button>
            <button className="bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200">
              Emergency Resources
            </button>
            <button className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200">
              Wellness Assessment
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-6">Support Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature) => (
              <div
                key={feature.id}
                className={`${feature.bgColor} p-5 rounded-xl border-l-4 ${feature.textColor.replace('text-', 'border-')} transition-all duration-300 hover:shadow-lg`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{feature.icon}</span>
                    <h3 className={`text-lg font-semibold ${feature.textColor}`}>
                      {feature.title}
                    </h3>
                  </div>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${feature.statusColor}`}>
                    {feature.status}
                  </span>
                </div>
                <p className={`${feature.contentColor} text-sm`}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Wellness Tips */}
        <div className="bg-gradient-to-r from-blue-100 to-indigo-100 p-5 rounded-xl">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">Daily Wellness Tip</h2>
          <p className="text-gray-700">
            "Take 5 minutes today to practice deep breathing. Inhale for 4 counts, hold for 4, exhale for 6. 
            This simple exercise can help reduce stress and improve focus."
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;