// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { AuthProvider, useAuth } from './contexts/AuthContext';
// import Header from './components/Layout/Header';
// import Footer from './components/Layout/Footer';
// import Home from './pages/Home';
// import AuthPage from './pages/AuthPage';
// import Dashboard from './pages/Dashboard';
// import './App.css';

// // Protected Route Component
// const ProtectedRoute = ({ children }) => {
//   const { user } = useAuth();
//   return user ? children : <Navigate to="/auth" />;
//   if (allowedRoles && !allowedRoles.includes(user.role)) {
//     return <Navigate to="/" />; // or maybe a 403 page
//   }
//   return children;
// };

// // Public Route Component (redirect to dashboard if logged in)
// const PublicRoute = ({ children }) => {
//   const { user } = useAuth();
//   return !user ? children : <Navigate to="/dashboard" />;
// };

// function AppContent() {
//   return (
//     <div className="App flex flex-col min-h-screen">
//       <Header />
//       <main className="flex-grow">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route
//             path="/auth"
//             element={
//               <PublicRoute>
//                 <AuthPage />
//               </PublicRoute>
//             }
//           />
//           <Route
//             path="/dashboard"
//             element={
//               <ProtectedRoute>
//                 <Dashboard />
//               </ProtectedRoute>
//             }
//           />
//           {/* Student Dashboard */}
//           <Route
//             path="/student-dashboard"
//             element={
//               <ProtectedRoute allowedRoles={["student"]}>
//                 <Dashboard type="student" />
//               </ProtectedRoute>
//             }
//           />

//           {/* Counselor Dashboard */}
//           <Route
//             path="/counselor-dashboard"
//             element={
//               <ProtectedRoute allowedRoles={["counselor"]}>
//                 <Dashboard type="counselor" />
//               </ProtectedRoute>
//             }
//           />

//           {/* Admin Dashboard */}
//           <Route
//             path="/admin-dashboard"
//             element={
//               <ProtectedRoute allowedRoles={["admin"]}>
//                 <Dashboard type="admin" />
//               </ProtectedRoute>
//             }
//           />

//           <Route path="*" element={<Navigate to="/" />} />
//         </Routes>
//       </main>
//       <Footer />
//     </div>
//   );
// }

// function App() {
//   return (
//     <Router>
//       <AuthProvider>
//         <AppContent />
//       </AuthProvider>
//     </Router>
//   );
// }

// export default App;
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Home from './pages/Home';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import './App.css';

// ✅ Protected Route with role support
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();

  // If not logged in → redirect to login
  if (!user) {
    return <Navigate to="/auth" />;
  }

  // If role restriction is set and user doesn't match → redirect
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" />; // or maybe a 403 page
  }

  return children;
};

// ✅ Public Route (if logged in → redirect to dashboard)
const PublicRoute = ({ children }) => {
  const { user } = useAuth();
  return !user ? children : <Navigate to="/dashboard" />;
};

function AppContent() {
  const { user } = useAuth();

  // Auto-redirect /dashboard → role-based dashboard
  const getDashboardRedirect = () => {
    if (!user) return "/auth"; // fallback
    if (user.role === "student") return "/student-dashboard";
    if (user.role === "counselor") return "/counselor-dashboard";
    if (user.role === "admin") return "/admin-dashboard";
    return "/"; // fallback
  };

  return (
    <div className="App flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />

          {/* Auth Page (public only) */}
          <Route
            path="/auth"
            element={
              <PublicRoute>
                <AuthPage />
              </PublicRoute>
            }
          />

          {/* Generic dashboard redirect */}
          <Route
            path="/dashboard"
            element={<Navigate to={getDashboardRedirect()} />}
          />

          {/* Student Dashboard */}
          <Route
            path="/student-dashboard"
            element={
              <ProtectedRoute allowedRoles={["student"]}>
                <Dashboard type="student" />
              </ProtectedRoute>
            }
          />

          {/* Counselor Dashboard */}
          <Route
            path="/counselor-dashboard"
            element={
              <ProtectedRoute allowedRoles={["counselor"]}>
                <Dashboard type="counselor" />
              </ProtectedRoute>
            }
          />

          {/* Admin Dashboard */}
          <Route
            path="/admin-dashboard"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <Dashboard type="admin" />
              </ProtectedRoute>
            }
          />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;
