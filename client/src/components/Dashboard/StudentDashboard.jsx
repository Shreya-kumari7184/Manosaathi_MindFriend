
import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { resourceAPI, appointmentAPI, usersAPI } from '../../services/api';
import ChatWidget from '../Chat/ChatWidget';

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

  const navigate = useNavigate();

  const [resources, setResources] = useState([]);
  const [typeFilter, setTypeFilter] = useState('');
  const [languageFilter, setLanguageFilter] = useState('');
  const [booking, setBooking] = useState({ counselorId: '', date: '', time: '', duration: 30, notes: '', concern: '' });
  const [myAppointments, setMyAppointments] = useState([]);
  const [counselors, setCounselors] = useState([]);
  const [bookingStatus, setBookingStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    (async () => {
      try {
        const res = await resourceAPI.list();
        setResources(res.data || []);
      } catch (e) {
        console.error('Resource load error', e);
      }
    })();
    // Load my appointments
    try {
      const stored = localStorage.getItem('user');
      const user = stored ? JSON.parse(stored) : null;
      if (user?._id) {
        appointmentAPI.listByStudent(user._id).then((r)=> setMyAppointments(r.data || []));
        // Load counselors for dropdown
        usersAPI.listCounselors().then((r)=> setCounselors(r.data || []));
      }
    } catch {}
  }, []);

  const filtered = useMemo(() => {
    return resources.filter((r) =>
      (!typeFilter || r.type === typeFilter) && (!languageFilter || r.language === languageFilter)
    );
  }, [resources, typeFilter, languageFilter]);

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
            <button 
              className="bg-primary-600 hover:bg-primary-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200"
              onClick={() => navigate('/peer-support')}
            >
              Start Peer Chat 
            </button>
            <button className="bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200">
              Emergency Resources
            </button>
            <button
              className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200"
              onClick={() => navigate('/assessment')}
            >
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

        {/* Appointment Booking */}
        <div className="mb-8 bg-white rounded-xl shadow p-5">
          <h2 className="text-xl font-semibold text-gray-700 mb-3">Book an Appointment</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            <select className="border rounded px-3 py-2" value={booking.counselorId} onChange={(e)=>setBooking({...booking, counselorId: e.target.value})}>
              <option value="">Select Counselor</option>
              {counselors.map(c => (
                <option key={c._id} value={c._id}>{c.name}</option>
              ))}
            </select>
            <input type="date" className="border rounded px-3 py-2" value={booking.date} onChange={(e)=>setBooking({...booking, date: e.target.value})} />
            <input type="time" className="border rounded px-3 py-2" value={booking.time} onChange={(e)=>setBooking({...booking, time: e.target.value})} />
            <select className="border rounded px-3 py-2" value={booking.duration} onChange={(e)=>setBooking({...booking, duration: Number(e.target.value)})}>
              <option value={30}>30 min</option>
              <option value={45}>45 min</option>
              <option value={60}>60 min</option>
            </select>
            <input type="text" placeholder="Notes (optional)" className="border rounded px-3 py-2" value={booking.notes} onChange={(e)=>setBooking({...booking, notes: e.target.value})} />
            <input type="text" placeholder="Concern (optional)" className="border rounded px-3 py-2 md:col-span-2" value={booking.concern} onChange={(e)=>setBooking({...booking, concern: e.target.value})} />
          </div>
          <button
            className="mt-3 bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-4 rounded"
            onClick={async () => {
              try {
                const stored = localStorage.getItem('user');
                const user = stored ? JSON.parse(stored) : null;
                if (!user?._id) {
                  setBookingStatus({ type: 'error', message: 'Not authenticated' });
                  return;
                }
                if (!booking.counselorId) {
                  setBookingStatus({ type: 'error', message: 'Please select a counselor' });
                  return;
                }
                if (!booking.date || !booking.time) {
                  setBookingStatus({ type: 'error', message: 'Please select date and time' });
                  return;
                }
                const startsAt = new Date(`${booking.date}T${booking.time}:00`);
                const endsAt = new Date(startsAt.getTime() + booking.duration * 60000);
                const resp = await appointmentAPI.book({ studentId: user._id, counselorId: booking.counselorId, startsAt, endsAt, concern: booking.concern });
                setBookingStatus({ type: 'success', message: 'Appointment booked' });
                const r = await appointmentAPI.listByStudent(user._id);
                setMyAppointments(r.data || []);
                setBooking({ counselorId: '', date: '', time: '', duration: 30, notes: '', concern: '' });
              } catch (e) {
                console.error('Booking error', e?.response?.data || e?.message || e);
                setBookingStatus({ type: 'error', message: e?.response?.data?.message || 'Booking failed' });
              }
            }}
          >
            Book
          </button>

          {bookingStatus.message && (
            <div className={`mt-2 text-sm ${bookingStatus.type === 'success' ? 'text-green-700' : 'text-red-700'}`}>
              {bookingStatus.message}
            </div>
          )}

          <div className="mt-4">
            <h3 className="font-semibold text-gray-700 mb-2">Upcoming Appointments</h3>
            {myAppointments.length === 0 ? (
              <div className="text-sm text-gray-500">No upcoming appointments yet.</div>
            ) : (
              <div className="space-y-2">
                {myAppointments.map((a)=> (
                  <div key={a._id} className={`border rounded p-3 text-sm flex items-center justify-between ${
                    a.status === 'pending' ? 'bg-yellow-50 border-yellow-200' :
                    a.status === 'confirmed' ? 'bg-green-50 border-green-200' :
                    a.status === 'completed' ? 'bg-blue-50 border-blue-200' :
                    'bg-red-50 border-red-200'
                  }`}>
                    <div>
                      <div className="font-medium">{new Date(a.startsAt).toLocaleString()} - {new Date(a.endsAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                      <div className="text-gray-600">Concern: {a.concern || '—'}</div>
                      <div className="text-gray-600">Location: {a.location}</div>
                    </div>
                    <div className="text-right">
                      <div className={`text-xs px-2 py-1 rounded font-medium ${
                        a.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        a.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                        a.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {a.status.toUpperCase()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Resource Hub */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-700">Resource Hub</h2>
            <div className="flex gap-2">
              <select className="border rounded px-2 py-1" value={typeFilter} onChange={(e)=>setTypeFilter(e.target.value)}>
                <option value="">All Types</option>
                <option value="article">Articles</option>
                <option value="video">Videos</option>
                <option value="audio">Audio</option>
              </select>
              <select className="border rounded px-2 py-1" value={languageFilter} onChange={(e)=>setLanguageFilter(e.target.value)}>
                <option value="">All Languages</option>
                <option value="English">English</option>
                <option value="Hindi">Hindi</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((res) => (
              <a key={res._id} href={res.link} target="_blank" rel="noreferrer" className="block p-4 rounded-xl bg-white border hover:shadow transition">
                <div className="flex items-center justify-between">
                  <div className="text-lg font-semibold text-gray-800">{res.title}</div>
                  <span className="text-xs px-2 py-1 rounded bg-gray-100 text-gray-700">{res.type}</span>
                </div>
                <p className="mt-2 text-sm text-gray-600">{res.description}</p>
                <div className="mt-2 text-xs text-gray-500">{res.category} • {res.language}</div>
              </a>
            ))}
            {filtered.length === 0 && (
              <div className="text-gray-500">No resources found.</div>
            )}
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
      
      {/* AI Chatbot Widget */}
      <ChatWidget />
    </div>
  );
};

export default StudentDashboard;