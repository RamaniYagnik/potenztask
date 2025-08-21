import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider, useAuth } from './context/Authcontext'; // Import useAuth
import Header from './component/header/Header';
import LoginForm from './pages/login/Login';
import SignupForm from './pages/signup/Signup';
import JobApplicationForm from './pages/jobapplicationform/Jobform';
import MyApplications from './pages/userappliactions/Userapplications';
import ProtectedRoute from './component/protectedroutes/Protectedroutes';

function PublicRoute({ children }) {
  const { isLoggedIn } = useAuth();
  return !isLoggedIn ? children : <Navigate to="/" replace />;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Header />
          <main>
            <Routes>
              <Route 
                path="/login" 
                element={
                  <PublicRoute>
                    <LoginForm />
                  </PublicRoute>
                } 
              />
              <Route 
                path="/signup" 
                element={
                  <PublicRoute>
                    <SignupForm />
                  </PublicRoute>
                } 
              />

              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <JobApplicationForm />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/userapplication"
                element={
                  <ProtectedRoute>
                    <MyApplications />
                  </ProtectedRoute>
                }
              />
              
              {/* Add a catch-all route to redirect to home */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
          />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;