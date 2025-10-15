import React, { useEffect, useMemo, useState } from 'react';
import { resourceAPI, appointmentAPI } from '../../services/api';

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

        {/* Resource Management */}
        <AdminResourceManager />

        {/* Availability Management */}
        <AdminAvailabilityManager />

        {/* Analytics Dashboard */}
        <AdminAnalytics />
      </div>
    </div>
  );
};

export default AdminDashboard;

const AdminResourceManager = () => {
  const [form, setForm] = useState({ title: '', description: '', type: 'article', category: '', language: 'English', link: '' });
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState('');
  const [resources, setResources] = useState([]);

  const loadResources = async () => {
    try {
      const res = await resourceAPI.list();
      setResources(res.data || []);
    } catch (e) {
      console.error('Load resources error', e);
    }
  };

  useEffect(() => { loadResources(); }, []);

  return (
    <div className="mt-8">
      <h2 className="text-xl font-semibold text-gray-800 mb-3">Resource Management</h2>
      <div className="bg-white border rounded-lg p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input className="border rounded px-3 py-2" placeholder="Title" value={form.title} onChange={(e)=>setForm({...form, title: e.target.value})} />
          <input className="border rounded px-3 py-2" placeholder="Category" value={form.category} onChange={(e)=>setForm({...form, category: e.target.value})} />
          <select className="border rounded px-3 py-2" value={form.type} onChange={(e)=>setForm({...form, type: e.target.value})}>
            <option value="article">Article</option>
            <option value="video">Video</option>
            <option value="audio">Audio</option>
          </select>
          <select className="border rounded px-3 py-2" value={form.language} onChange={(e)=>setForm({...form, language: e.target.value})}>
            <option>English</option>
            <option>Hindi</option>
          </select>
          <input className="border rounded px-3 py-2 md:col-span-2" placeholder="Link (URL)" value={form.link} onChange={(e)=>setForm({...form, link: e.target.value})} />
          <textarea className="border rounded px-3 py-2 md:col-span-2" placeholder="Description" rows={3} value={form.description} onChange={(e)=>setForm({...form, description: e.target.value})} />
        </div>
        <button
          className="mt-3 bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-4 rounded"
          disabled={saving}
          onClick={async ()=>{
            try {
              setSaving(true); setStatus('');
              if (!form.title || !form.description || !form.link || !form.category) {
                setStatus('Please fill all required fields');
                setSaving(false);
                return;
              }
              await resourceAPI.create(form);
              setForm({ title: '', description: '', type: 'article', category: '', language: 'English', link: '' });
              setStatus('Resource added');
              await loadResources();
            } catch (e) {
              console.error('Create resource error', e);
              setStatus('Failed to add resource');
            } finally {
              setSaving(false);
            }
          }}
        >
          {saving ? 'Saving...' : 'Add Resource'}
        </button>
        {status && (
          <div className="mt-2 text-sm text-gray-700">{status}</div>
        )}
      </div>

      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-2">All Resources</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {resources.map((r) => (
                <div key={r._id} className="p-4 rounded-lg border bg-gray-50">
                  <div className="flex items-center justify-between">
                    <a href={r.link} target="_blank" rel="noreferrer" className="font-semibold hover:underline">{r.title}</a>
                    <span className="text-xs px-2 py-1 rounded bg-gray-100 text-gray-700">{r.type}</span>
                  </div>
                  <div className="text-sm text-gray-600 mt-1">{r.category} • {r.language}</div>
                  <p className="text-sm text-gray-700 mt-2">{r.description}</p>
                  <div className="mt-3 flex justify-end">
                    <button
                      className="text-red-700 hover:text-red-800 text-sm"
                      onClick={async ()=>{
                        try {
                          await resourceAPI.remove(r._id);
                          await loadResources();
                        } catch (e) {
                          console.error('Delete resource error', e);
                        }
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
          {resources.length === 0 && (
            <div className="text-gray-500">No resources yet.</div>
          )}
        </div>
      </div>
    </div>
  );
};

const AdminAvailabilityManager = () => {
  const [form, setForm] = useState({ counselorId: '', dayOfWeek: 1, startTime: '10:00', endTime: '16:00', slotMinutes: 30 });
  const [creating, setCreating] = useState(false);
  const [items, setItems] = useState([]);

  const load = async () => {
    const res = await appointmentAPI.listAvailability();
    setItems(res.data || []);
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="mt-10">
      <h2 className="text-xl font-semibold text-gray-800 mb-3">Counselor Availability</h2>
      <div className="bg-white border rounded-lg p-4">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          <input className="border rounded px-3 py-2" placeholder="Counselor ID" value={form.counselorId} onChange={(e)=>setForm({...form, counselorId: e.target.value})} />
          <select className="border rounded px-3 py-2" value={form.dayOfWeek} onChange={(e)=>setForm({...form, dayOfWeek: Number(e.target.value)})}>
            <option value={1}>Mon</option>
            <option value={2}>Tue</option>
            <option value={3}>Wed</option>
            <option value={4}>Thu</option>
            <option value={5}>Fri</option>
            <option value={6}>Sat</option>
            <option value={0}>Sun</option>
          </select>
          <input className="border rounded px-3 py-2" type="time" value={form.startTime} onChange={(e)=>setForm({...form, startTime: e.target.value})} />
          <input className="border rounded px-3 py-2" type="time" value={form.endTime} onChange={(e)=>setForm({...form, endTime: e.target.value})} />
          <select className="border rounded px-3 py-2" value={form.slotMinutes} onChange={(e)=>setForm({...form, slotMinutes: Number(e.target.value)})}>
            <option value={30}>30m</option>
            <option value={45}>45m</option>
            <option value={60}>60m</option>
          </select>
        </div>
        <button
          className="mt-3 bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-4 rounded"
          disabled={creating}
          onClick={async ()=>{
            try {
              setCreating(true);
              await appointmentAPI.createAvailability(form);
              await load();
            } finally { setCreating(false); }
          }}
        >
          {creating ? 'Saving...' : 'Add Availability'}
        </button>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
        {items.map((it) => (
          <div key={it._id} className="border rounded p-3 bg-gray-50 text-sm">
            <div className="font-medium">Counselor: {it.counselorId}</div>
            <div>Day: {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][it.dayOfWeek]} • {it.startTime} - {it.endTime} • {it.slotMinutes}m</div>
          </div>
        ))}
        {items.length === 0 && <div className="text-gray-500">No availability set.</div>}
      </div>
    </div>
  );
};

const AdminAnalytics = () => {
  const [analytics, setAnalytics] = useState({ counts: {}, highRiskStudents: [], appointments: [] });
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const res = await appointmentAPI.getAnalytics();
      setAnalytics(res.data || { counts: {}, highRiskStudents: [], appointments: [] });
    } catch (e) {
      console.error('Analytics load error', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  if (loading) return <div className="mt-10 text-center">Loading analytics...</div>;

  return (
    <div className="mt-10">
      <h2 className="text-xl font-semibold text-gray-800 mb-3">Analytics Dashboard</h2>
      
      {/* Counts */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-blue-800">{analytics.counts.total || 0}</div>
          <div className="text-sm text-blue-600">Total Appointments</div>
        </div>
        <div className="bg-yellow-50 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-yellow-800">{analytics.counts.pending || 0}</div>
          <div className="text-sm text-yellow-600">Pending</div>
        </div>
        <div className="bg-green-50 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-green-800">{analytics.counts.confirmed || 0}</div>
          <div className="text-sm text-green-600">Confirmed</div>
        </div>
        <div className="bg-purple-50 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-purple-800">{analytics.counts.completed || 0}</div>
          <div className="text-sm text-purple-600">Completed</div>
        </div>
        <div className="bg-red-50 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-red-800">{analytics.counts.cancelled || 0}</div>
          <div className="text-sm text-red-600">Cancelled</div>
        </div>
      </div>

      {/* High Risk Students */}
      {analytics.highRiskStudents.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-red-800 mb-3">⚠️ High Risk Students</h3>
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="space-y-2">
              {analytics.highRiskStudents.map((student, idx) => (
                <div key={idx} className="flex items-center justify-between text-sm">
                  <div>
                    <span className="font-medium">{student.anonymousCode}</span>
                    <span className="text-gray-600 ml-2">({student.assessmentType}: {student.score})</span>
                  </div>
                  <span className="text-xs text-gray-500">{new Date(student.createdAt).toLocaleDateString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* All Appointments */}
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">All Appointments</h3>
        <div className="bg-white border rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left">Student Code</th>
                  <th className="px-4 py-2 text-left">Counselor</th>
                  <th className="px-4 py-2 text-left">Date & Time</th>
                  <th className="px-4 py-2 text-left">Status</th>
                  <th className="px-4 py-2 text-left">Concern</th>
                </tr>
              </thead>
              <tbody>
                {analytics.appointments.map((apt) => (
                  <tr key={apt._id} className="border-t">
                    <td className="px-4 py-2 font-medium">{apt.anonymousCode}</td>
                    <td className="px-4 py-2">{apt.counselorName}</td>
                    <td className="px-4 py-2">{new Date(apt.startsAt).toLocaleString()}</td>
                    <td className="px-4 py-2">
                      <span className={`px-2 py-1 rounded text-xs ${
                        apt.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        apt.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                        apt.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {apt.status}
                      </span>
                    </td>
                    <td className="px-4 py-2">{apt.concern || '—'}</td>
                  </tr>
                ))}
                {analytics.appointments.length === 0 && (
                  <tr>
                    <td colSpan="5" className="px-4 py-8 text-center text-gray-500">No appointments yet</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};