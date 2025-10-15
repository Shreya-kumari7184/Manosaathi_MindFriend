import React, { useEffect, useMemo, useState } from 'react';
import { appointmentAPI } from '../../services/api';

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

  const [today, setToday] = useState([]);
  const [upcoming, setUpcoming] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const stored = localStorage.getItem('user');
        const user = stored ? JSON.parse(stored) : null;
        if (!user?._id) return;
        const res = await appointmentAPI.listByCounselor(user._id);
        const all = res.data || [];
        const now = new Date();
        const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const tomorrow = new Date(todayStart.getTime() + 24*60*60*1000);
        setToday(all.filter(a => new Date(a.startsAt) >= todayStart && new Date(a.startsAt) < tomorrow));
        setUpcoming(all.filter(a => new Date(a.startsAt) >= tomorrow));
      } catch (e) { /* noop */ }
    })();
  }, []);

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
              <div className="text-2xl font-bold text-gray-800">{upcoming.length}</div>
              <div className="text-sm text-gray-600">Upcoming Appointments</div>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg text-center">
              <div className="text-2xl font-bold text-gray-800">0</div>
              <div className="text-sm text-gray-600">Active Clients</div>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg text-center">
              <div className="text-2xl font-bold text-gray-800">{today.length}</div>
              <div className="text-sm text-gray-600">Pending Requests</div>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg text-center">
              <div className="text-2xl font-bold text-gray-800">0</div>
              <div className="text-sm text-gray-600">Messages</div>
            </div>
          </div>
        </div>

        {/* Pending Requests */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-3">Pending Requests</h2>
          <div className="space-y-2">
            {[...today, ...upcoming].filter(a => a.status === 'pending').map(a => (
              <div key={a._id} className="border rounded p-3 text-sm bg-yellow-50">
                <div className="font-medium">{new Date(a.startsAt).toLocaleString()}</div>
                <div className="text-gray-700">Student: {a.anonymousCode}</div>
                <div className="text-gray-600">Concern: {a.concern || '—'}</div>
                <div className="mt-2 flex gap-2">
                  <button 
                    className="px-3 py-1 rounded bg-green-600 text-white text-xs"
                    onClick={async () => {
                      await appointmentAPI.updateStatus(a._id, 'confirmed');
                      const r = await appointmentAPI.listByCounselor(JSON.parse(localStorage.getItem('user'))._id);
                      const all = r.data || [];
                      const now = new Date();
                      const ts = new Date(now.getFullYear(), now.getMonth(), now.getDate());
                      const tm = new Date(ts.getTime() + 24*60*60*1000);
                      setToday(all.filter(x => new Date(x.startsAt) >= ts && new Date(x.startsAt) < tm));
                      setUpcoming(all.filter(x => new Date(x.startsAt) >= tm));
                    }}
                  >
                    Confirm
                  </button>
                  <button 
                    className="px-3 py-1 rounded bg-red-600 text-white text-xs"
                    onClick={async () => {
                      await appointmentAPI.updateStatus(a._id, 'cancelled');
                      const r = await appointmentAPI.listByCounselor(JSON.parse(localStorage.getItem('user'))._id);
                      const all = r.data || [];
                      const now = new Date();
                      const ts = new Date(now.getFullYear(), now.getMonth(), now.getDate());
                      const tm = new Date(ts.getTime() + 24*60*60*1000);
                      setToday(all.filter(x => new Date(x.startsAt) >= ts && new Date(x.startsAt) < tm));
                      setUpcoming(all.filter(x => new Date(x.startsAt) >= tm));
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ))}
            {[...today, ...upcoming].filter(a => a.status === 'pending').length === 0 && 
              <div className="text-gray-500">No pending requests.</div>}
          </div>
        </div>

        {/* Confirmed Appointments */}
        <div className="mt-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-3">Confirmed Appointments</h2>
          <div className="space-y-2">
            {[...today, ...upcoming].filter(a => a.status === 'confirmed').map(a => (
              <div key={a._id} className="border rounded p-3 text-sm bg-green-50">
                <div className="font-medium">{new Date(a.startsAt).toLocaleString()}</div>
                <div className="text-gray-700">Student: {a.anonymousCode}</div>
                <div className="text-gray-600">Concern: {a.concern || '—'}</div>
                <div className="mt-2">
                  <button 
                    className="px-3 py-1 rounded bg-primary-600 text-white text-xs"
                    onClick={async () => {
                      await appointmentAPI.complete(a._id);
                      const r = await appointmentAPI.listByCounselor(JSON.parse(localStorage.getItem('user'))._id);
                      const all = r.data || [];
                      const now = new Date();
                      const ts = new Date(now.getFullYear(), now.getMonth(), now.getDate());
                      const tm = new Date(ts.getTime() + 24*60*60*1000);
                      setToday(all.filter(x => new Date(x.startsAt) >= ts && new Date(x.startsAt) < tm));
                      setUpcoming(all.filter(x => new Date(x.startsAt) >= tm));
                    }}
                  >
                    Mark Completed
                  </button>
                </div>
              </div>
            ))}
            {[...today, ...upcoming].filter(a => a.status === 'confirmed').length === 0 && 
              <div className="text-gray-500">No confirmed appointments.</div>}
          </div>
        </div>

        {/* Past Appointments */}
        <div className="mt-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-3">Past Appointments</h2>
          <div className="space-y-2">
            {[...today, ...upcoming].filter(a => ['completed', 'cancelled'].includes(a.status)).map(a => (
              <div key={a._id} className="border rounded p-3 text-sm bg-gray-50">
                <div className="font-medium">{new Date(a.startsAt).toLocaleString()}</div>
                <div className="text-gray-700">Student: {a.anonymousCode}</div>
                <div className="text-gray-600">Concern: {a.concern || '—'}</div>
                <div className="text-xs text-gray-500 mt-1">
                  Status: <span className={`font-medium ${a.status === 'completed' ? 'text-green-600' : 'text-red-600'}`}>
                    {a.status}
                  </span>
                </div>
              </div>
            ))}
            {[...today, ...upcoming].filter(a => ['completed', 'cancelled'].includes(a.status)).length === 0 && 
              <div className="text-gray-500">No past appointments.</div>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CounselorDashboard;