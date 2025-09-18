import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import StudentDashboard from '../components/Dashboard/StudentDashboard';
import CounselorDashboard from '../components/Dashboard/CounselorDashboard';
import AdminDashboard from '../components/Dashboard/AdminDashboard';

const Dashboard = () => {
  const { user } = useAuth();
  
  const renderDashboard = () => {
    switch (user.role) {
      case 'student':
        return <StudentDashboard />;
      case 'counselor':
        return <CounselorDashboard />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return (
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <h2 className="text-xl font-bold text-red-600 mb-2">Invalid User Role</h2>
            <p className="text-gray-600">
              Your account has an unrecognized role. Please contact support.
            </p>
          </div>
        );
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {renderDashboard()}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;