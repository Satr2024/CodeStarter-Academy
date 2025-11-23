import React, { useState, useEffect } from 'react';
import { MemoryRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Courses } from './pages/Courses';
import { Lesson } from './pages/Lesson';
import { Projects } from './pages/Projects';
import { Dashboard } from './pages/Dashboard';
import { Login } from './pages/Login';

const AppContent: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentPath, setCurrentPath] = useState('home');

  useEffect(() => {
    // Sync internal state with router path for highlighting header
    const path = location.pathname.substring(1) || 'home';
    setCurrentPath(path.split('/')[0]); // Handle nested routes like course/:id
  }, [location]);

  const handleNavigate = (page: string) => {
    navigate(page === 'home' ? '/' : `/${page}`);
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Header onNavigate={handleNavigate} activePage={currentPath} />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home onNavigate={handleNavigate} />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/lesson/:courseId/:lessonId" element={<Lesson />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}