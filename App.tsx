/* src/App.tsx - Fixed version
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { NewsProvider } from './context/NewsContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Language, UserRole } from './types/index';

// Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatBot from './pages/ChatBot';

// Public Pages
import Home from './pages/Home';
import Tracking from './pages/Tracking';
import Products from './pages/Products';
import RatesSchedules from './pages/RatesSchedules';
import Resources from './pages/Resources';
import Contact from './pages/Contact';
import AboutPage from './pages/about';
import Login from './pages/Login';

// Agent Pages
import AgentDashboard from './pages/AgentDashboard';
import Booking from './pages/Booking';

// Admin Pages
import AdminDashboard from './pages/AdminDashboard';
import { NewsManagement } from './components/admin/NewsManagement';
import { NewsForm } from './components/admin/NewsForm';

// Categories for news form
const categories = [
  { en: 'Service Update', sw: 'Sasisho la Huduma' },
  { en: 'Operations', sw: 'Uendeshaji' },
  { en: 'Technology', sw: 'Teknolojia' },
  { en: 'Announcement', sw: 'Tangazo' },
  { en: 'Corporate', sw: 'Kumiliki' }
];

// Main App Content - has access to auth context
const AppContent: React.FC = () => {
  const [lang, setLang] = useState<Language>(Language.EN);
  // FIX: Destructure logout from useAuth() along with other properties
  const { isAuthenticated, user, logout } = useAuth();

  const toggleLanguage = () => {
    console.log('Toggling language from:', lang, 'to:', lang === Language.EN ? Language.SW : Language.EN);
    setLang(prev => prev === Language.EN ? Language.SW : Language.EN);
    
  };

  return (
    <NewsProvider>
      <div className="flex flex-col min-h-screen">
        <Navbar 
          lang={lang} 
          toggleLang={toggleLanguage} 
          user={user} 
          onLogout={logout} // Now logout is defined
        />
        <main className="flex-grow pt-20">
          <ChatBot lang={lang} />
          
          <Routes>
            {/* ========== PUBLIC ROUTES ========== 
            <Route path="/" element={<Home lang={lang} />} />
            <Route path="/tracking" element={<Tracking lang={lang} />} />
            <Route path="/products" element={<Products lang={lang} />} />
            <Route path="/rates" element={<RatesSchedules lang={lang} />} />
            <Route path="/resources" element={<Resources lang={lang} />} />
            <Route path="/contact" element={<Contact lang={lang} />} />
            <Route path="/about" element={<AboutPage lang={lang} />} />
            <Route path="/login" element={<Login />} />
            
            {/* ========== AGENT ROUTES ========== *
            <Route element={<ProtectedRoute allowedRoles={[UserRole.AGENT]} />}>
              <Route path="/dashboard" element={<AgentDashboard />} />
              <Route path="/booking" element={<Booking lang={lang} user={user!} />} />
              <Route path="/invoices" element={<div>Invoices Page</div>} />
              <Route path="/schedules" element={<RatesSchedules lang={lang} />} />
            </Route>

            {/* ========== ADMIN ROUTES ========== *
            <Route element={<ProtectedRoute allowedRoles={[UserRole.ADMIN, UserRole.SUPER_ADMIN]} />}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/news" element={<NewsManagement />} />
              <Route 
                path="/admin/news/create" 
                element={
                  <NewsForm 
                    onClose={() => window.history.back()} 
                    categories={categories} 
                  />
                } 
              />
              <Route 
                path="/admin/news/edit/:id" 
                element={
                  <NewsForm 
                    onClose={() => window.history.back()} 
                    categories={categories} 
                  />
                } 
              />
              <Route path="/admin/users" element={<div>User Management</div>} />
              <Route path="/admin/settings" element={<div>Settings</div>} />
            </Route>

            {/* ========== LEGACY/COMPATIBILITY ROUTES ========== *
            <Route 
              path="/cms" 
              element={
                <ProtectedRoute allowedRoles={[UserRole.ADMIN, UserRole.SUPER_ADMIN]}>
                  <Navigate to="/admin/news" replace />
                </ProtectedRoute>
              } 
            />

            {/* ========== FALLBACK ROUTE ========== *
            <Route 
              path="*" 
              element={
                isAuthenticated ? (
                  user?.role === UserRole.AGENT ? <Navigate to="/dashboard" replace /> :
                  user?.role === UserRole.ADMIN || user?.role === UserRole.SUPER_ADMIN ? <Navigate to="/admin" replace /> :
                  <Navigate to="/" replace />
                ) : (
                  <Navigate to="/" replace />
                )
              } 
            />
          </Routes>
        </main>
        <Footer lang={lang} />
      </div>
    </NewsProvider>
  );
};

// Root App Component - Wraps everything with AuthProvider
const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <AppContent />
      </HashRouter>
    </AuthProvider>
  );
};

export default App;


import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { NewsProvider } from './context/NewsContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Language, UserRole } from './types/index';

// Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatBot from './pages/ChatBot';

// Public Pages
import Home from './pages/Home';
import Tracking from './pages/Tracking';
import Products from './pages/Products';
import RatesSchedules from './pages/RatesSchedules';
import Resources from './pages/Resources';
import Contact from './pages/Contact';
import AboutPage from './pages/about';
import Login from './pages/Login';

// Agent Pages
import AgentDashboard from './pages/AgentDashboard';
import Booking from './pages/Booking';

// Admin Pages
import AdminDashboard from './pages/AdminDashboard';
import { NewsManagement } from './components/admin/NewsManagement';
import { NewsForm } from './components/admin/NewsForm';


// Categories for news form
const categories = [
  { en: 'Service Update', sw: 'Sasisho la Huduma' },
  { en: 'Operations', sw: 'Uendeshaji' },
  { en: 'Technology', sw: 'Teknolojia' },
  { en: 'Announcement', sw: 'Tangazo' },
  { en: 'Corporate', sw: 'Kumiliki' }
];

// Main App Content - has access to auth context
const AppContent: React.FC = () => {
  const [lang, setLang] = useState<Language>(Language.EN);
  // FIX: Destructure logout from useAuth() along with other properties
  const { isAuthenticated, user, logout } = useAuth();

  const toggleLanguage = () => {
    console.log('Toggling language from:', lang, 'to:', lang === Language.EN ? Language.SW : Language.EN);
    setLang(prev => prev === Language.EN ? Language.SW : Language.EN);
    
  };

  return (
    <NewsProvider>
      <div className="flex flex-col min-h-screen">
        <Navbar 
          lang={lang} 
          toggleLang={toggleLanguage} 
          user={user} 
          onLogout={logout} 
        />
        <main className="flex-grow pt-20">
         <ChatBot lang={lang} />
         
           <Routes>
            {/* ========== PUBLIC ROUTES ==========*
            <Route path="/" element={<Home lang={lang} />} />
            <Route path="/tracking" element={<Tracking lang={lang} />} />
            <Route path="/products" element={<Products lang={lang} />} />
            <Route path="/rates" element={<RatesSchedules lang={lang} />} />
            <Route path="/resources" element={<Resources lang={lang} />} />
            <Route path="/contact" element={<Contact lang={lang} />} />
            <Route path="/about" element={<AboutPage lang={lang} />} />
            <Route path="/login" element={<Login />} />
            
            {/* ========== AGENT ROUTES ========== *
            <Route element={<ProtectedRoute allowedRoles={[UserRole.AGENT]} />}>
              <Route path="/dashboard" element={<AgentDashboard />} />
              <Route path="/booking" element={<Booking lang={lang} user={user!} />} />
              <Route path="/invoices" element={<div>Invoices Page</div>} />
              <Route path="/schedules" element={<RatesSchedules lang={lang} />} />
            </Route>

            {/* ========== ADMIN ROUTES ========== *
            <Route element={<ProtectedRoute allowedRoles={[UserRole.ADMIN, UserRole.SUPER_ADMIN]} />}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/news" element={<NewsManagement />} />
              <Route 
                path="/admin/news/create" 
                element={
                  <NewsForm 
                    onClose={() => window.history.back()} 
                    categories={categories} 
                  />
                } 
              />
              <Route 
                path="/admin/news/edit/:id" 
                element={
                  <NewsForm 
                    onClose={() => window.history.back()} 
                    categories={categories} 
                  />
                } 
              />
              <Route path="/admin/users" element={<div>User Management</div>} />
              <Route path="/admin/settings" element={<div>Settings</div>} />
            </Route>

            {/* ========== LEGACY/COMPATIBILITY ROUTES ========== *
            <Route 
              path="/cms" 
              element={
                <ProtectedRoute allowedRoles={[UserRole.ADMIN, UserRole.SUPER_ADMIN]}>
                  <Navigate to="/admin/news" replace />
                </ProtectedRoute>
              } 
            />

            {/* ========== FALLBACK ROUTE ========== *
            <Route 
              path="*" 
              element={
                isAuthenticated ? (
                  user?.role === UserRole.AGENT ? <Navigate to="/dashboard" replace /> :
                  user?.role === UserRole.ADMIN || user?.role === UserRole.SUPER_ADMIN ? <Navigate to="/admin" replace /> :
                  <Navigate to="/" replace />
                ) : (
                  <Navigate to="/" replace />
                )
              } 
            />
          </Routes>
           </main>
        <Footer lang={lang} />
      </div>
      </NewsProvider>
       );
};

// Root App Component - Wraps everything with AuthProvider
const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <AppContent />
      </HashRouter>
    </AuthProvider>
  );
};


export default App;
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Tracking from './pages/Tracking';
import Booking from './pages/Booking';
import Products from './pages/Products';
import Dashboard from './pages/Dashboard';
import RatesSchedules from './pages/RatesSchedules';
import Resources from './pages/Resources';
import Contact from './pages/Contact';
import Login from './pages/Login';
import AboutPage from './pages/about';
import { Language, User } from './types';
import ChatBot from './pages/ChatBot';
import { NewsProvider } from './context/NewsContext';
import { NewsManagement } from './components/admin/NewsManagement';
import { NewsForm } from './components/admin/NewsForm'; 



const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(Language.EN);
  const [user, setUser] = useState<User | null>(null);

  const toggleLanguage = () => {
    setLang(prev => prev === Language.EN ? Language.SW : Language.EN);
  };

  const handleLogin = (userData: User) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar 
          lang={lang} 
          toggleLang={toggleLanguage} 
          user={user} 
          onLogout={handleLogout} 
        />
        <main className="flex-grow pt-20">
         <ChatBot lang={lang} />
         <NewsProvider>
          <Routes>
          <Route path="/" element={<Home lang={lang} />} />
          <Route path="/tracking" element={<Tracking lang={lang} />} />
          <Route path="/booking" element={user ? <Booking lang={lang} user={user} /> : <Navigate to="/login" />} />
          <Route path="/products" element={<Products lang={lang} />} />
          <Route path="/rates" element={<RatesSchedules lang={lang} />} />
          <Route path="/resources" element={<Resources lang={lang} />} />
          <Route path="/contact" element={<Contact lang={lang} />} />
          <Route path="/about" element={<AboutPage lang={lang} />} />
          <Route path="/dashboard" element={user ? <Dashboard lang={lang} user={user} /> : <Navigate to="/login" />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
        
          <Route path="/admin/news" element={<NewsManagement />} />
          <Route path="/admin/news/create" element={<NewsForm onClose={() => {}} categories={[]} />} />
          <Route path="/admin/news/edit/:id" element={<NewsForm onClose={() => {}} categories={[]} />} />
        </Routes>
        </NewsProvider>
        </main>
        <Footer lang={lang} />
      </div>
    </HashRouter>
  );
};

export default App;*/



//app.tsx
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Tracking from './pages/Tracking';
import Booking from './pages/Booking';
import Products from './pages/Products';
import Dashboard from './pages/Dashboard';
import RatesSchedules from './pages/RatesSchedules';
import Resources from './pages/Resources';
import Contact from './pages/Contact';
import Login from './pages/Login';
import AboutPage from './pages/about';
import { Language, User } from './types';
import ChatBot from './pages/ChatBot';



const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(Language.EN);
  const [user, setUser] = useState<User | null>(null);

  const toggleLanguage = () => {
    setLang(prev => prev === Language.EN ? Language.SW : Language.EN);
  };

  const handleLogin = (userData: User) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar 
          lang={lang} 
          toggleLang={toggleLanguage} 
          user={user} 
          onLogout={handleLogout} 
        />
        <main className="flex-grow pt-20">
         <ChatBot lang={lang} />
       
          <Routes>
          <Route path="/" element={<Home lang={lang} />} />
          <Route path="/tracking" element={<Tracking lang={lang} />} />
          <Route path="/booking" element={user ? <Booking lang={lang} user={user} /> : <Navigate to="/login" />} />
          <Route path="/products" element={<Products lang={lang} />} />
          <Route path="/rates" element={<RatesSchedules lang={lang} />} />
          <Route path="/resources" element={<Resources lang={lang} />} />
          <Route path="/contact" element={<Contact lang={lang} />} />
          <Route path="/about" element={<AboutPage lang={lang} />} />
          <Route path="/dashboard" element={user ? <Dashboard lang={lang} user={user} /> : <Navigate to="/login" />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          
        </Routes>
        
        </main>
        <Footer lang={lang} />
      </div>
    </HashRouter>
  );
};

export default App;
