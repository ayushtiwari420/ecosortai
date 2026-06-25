import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Landing from './pages/Landing';
import Scanner from './pages/Scanner';
import Result from './pages/Result';
import ChatAssistant from './pages/ChatAssistant';
import Dashboard from './pages/Dashboard';
import AboutSDG from './pages/AboutSDG';
import Contact from './pages/Contact';

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <div className="min-h-screen bg-[#0d1117] text-gray-100 flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/scanner" element={<Scanner />} />
              <Route path="/result" element={<Result />} />
              <Route path="/chat" element={<ChatAssistant />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/sdg" element={<AboutSDG />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </AppProvider>
    </BrowserRouter>
  );
}
