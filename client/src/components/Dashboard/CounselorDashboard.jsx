import React from 'react';

const CounselorDashboard = () => {
  const features = [
    {
      id: 1,
      title: "Appointment Management",
      description: "View and manage your appointments (feature coming soon).",
      bgColor: "bg-blue-50",
      textColor: "text-blue-800",
      contentColor: "text-blue-600",
      icon: "📅"
    },
    {
      id: 2,
      title: "Client Overview",
      description: "Access information about your clients (feature coming soon).",
      bgColor: "bg-green-50",
      textColor: "text-green-800",
      contentColor: "text-green-600",
      icon: "👥"
    },
    {
      id: 3,
      title: "Calendar",
      description: "Manage your availability (feature coming soon).",
      bgColor: "bg-purple-50",
      textColor: "text-purple-800",
      contentColor: "text-purple-600",
      icon: "📆"
    },
    {
      id: 4,
      title: "Session Notes",
      description: "Record and access session notes (feature coming soon).",
      bgColor: "bg-yellow-50",
      textColor: "text-yellow-800",
      contentColor: "text-yellow-600",
      icon: "📝"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Counselor Dashboard
          </h1>
          <p className="text-gray-600">
            Welcome to the counselor dashboard. Here you can manage appointments and support students.
          </p>
        </header>
        
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((feature) => (
              <div
                key={feature.id}
                className={`${feature.bgColor} p-4 rounded-lg border-l-4 ${feature.textColor.replace('text-', 'border-')} transition-all duration-300 hover:shadow-md`}
              >
                <div className="flex items-start space-x-3">
                  <span className="text-2xl">{feature.icon}</span>
                  <div>
                    <h3 className={`text-lg font-semibold ${feature.textColor} mb-1`}>
                      {feature.title}
                    </h3>
                    <p className={`${feature.contentColor} text-sm`}>
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats Section */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Quick Stats</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gray-50 p-3 rounded-lg text-center">
              <div className="text-2xl font-bold text-gray-800">0</div>
              <div className="text-sm text-gray-600">Upcoming Appointments</div>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg text-center">
              <div className="text-2xl font-bold text-gray-800">0</div>
              <div className="text-sm text-gray-600">Active Clients</div>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg text-center">
              <div className="text-2xl font-bold text-gray-800">0</div>
              <div className="text-sm text-gray-600">Pending Requests</div>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg text-center">
              <div className="text-2xl font-bold text-gray-800">0</div>
              <div className="text-sm text-gray-600">Messages</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CounselorDashboard;