import React from 'react';

const AdminDashboard = () => {
  const features = [
    {
      title: "Analytics",
      description: "View system usage statistics (feature coming soon).",
      bgColor: "bg-blue-50",
      textColor: "text-blue-800",
      contentColor: "text-blue-600"
    },
    {
      title: "User Management",
      description: "Manage counselors and volunteers (feature coming soon).",
      bgColor: "bg-green-50",
      textColor: "text-green-800",
      contentColor: "text-green-600"
    },
    {
      title: "Content Management",
      description: "Manage resources and content (feature coming soon).",
      bgColor: "bg-purple-50",
      textColor: "text-purple-800",
      contentColor: "text-purple-600"
    },
    {
      title: "System Settings",
      description: "Configure system settings (feature coming soon).",
      bgColor: "bg-yellow-50",
      textColor: "text-yellow-800",
      contentColor: "text-yellow-600"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Admin Dashboard</h1>
        <p className="text-gray-600">
          Welcome to the admin dashboard. Here you can manage the system and view analytics.
        </p>
        
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className={`${feature.bgColor} p-4 rounded-lg transition-transform duration-200 hover:scale-105`}
            >
              <h2 className={`text-lg font-semibold ${feature.textColor}`}>
                {feature.title}
              </h2>
              <p className={`${feature.contentColor} mt-2`}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;