
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HelpCenter from './components/HelpCenter';
import FloatingHelpButton from './components/FloatingHelpButton';
import TherapistDirectory from './components/TherapistDirectory';
import MoodTracker from './components/MoodTracker';
import SoundTherapy from './components/SoundTherapy';
import LoginView from './components/LoginView';
import GetStartedView from './components/GetStartedView';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState('home');

  // Scroll to top when view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  const renderCurrentView = () => {
    switch (currentView) {
      case 'therapists':
        return (
          <div className="bg-white min-h-[80vh] animate-in fade-in duration-500">
            <TherapistDirectory />
          </div>
        );
      case 'mood':
        return (
          <div className="bg-white min-h-[80vh] animate-in fade-in duration-500">
            <MoodTracker />
          </div>
        );
      case 'sound':
        return (
          <div className="bg-white min-h-[80vh] animate-in fade-in duration-500">
            <SoundTherapy />
          </div>
        );
      case 'help':
        return (
          <div className="bg-slate-50 py-20 min-h-[80vh] animate-in fade-in duration-500" id="health-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">AI Health Center</h2>
                <p className="text-slate-600 max-w-xl mx-auto">
                  Our trained AI assistant is ready to help you with everything from booking to technical support and general wellness queries.
                </p>
              </div>
              <HelpCenter />
            </div>
          </div>
        );
      case 'login':
        return (
          <div className="min-h-[80vh] flex items-center justify-center bg-slate-50">
            <LoginView onSwitchToSignup={() => setCurrentView('signup')} />
          </div>
        );
      case 'signup':
        return (
          <div className="min-h-[80vh] flex items-center justify-center bg-slate-50">
            <GetStartedView onSwitchToLogin={() => setCurrentView('login')} />
          </div>
        );
      case 'home':
      default:
        return (
          <>
            {/* Hero Section */}
            <section className="relative pt-20 pb-24 overflow-hidden animate-in fade-in duration-700">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-gradient-to-b from-indigo-50 to-white -z-10"></div>
              
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold mb-8">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                  </span>
                  India's #1 Rated Mental Health Platform
                </div>
                
                <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 tracking-tight leading-[1.1]">
                  Your Journey to <br />
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-emerald-600">
                    Mental Wellbeing
                  </span> <br />
                  Starts Here.
                </h1>
                
                <p className="max-w-2xl mx-auto text-lg text-slate-600 mb-10 leading-relaxed">
                  Connect with verified experts, track your daily moods, and access 24/7 support—all tailored to your needs in English, Hindi, and more.
                </p>
                
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
                  <button 
                    onClick={() => setCurrentView('therapists')}
                    className="w-full sm:w-auto px-10 py-4 bg-indigo-600 text-white rounded-full font-bold shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all hover:scale-105 active:scale-95 text-center"
                  >
                    Find a Therapist
                  </button>
                  <button 
                    onClick={() => setCurrentView('help')}
                    className="w-full sm:w-auto px-10 py-4 bg-white text-slate-700 border-2 border-slate-100 rounded-full font-bold hover:border-indigo-200 transition-all hover:bg-slate-50 active:scale-95 text-center"
                  >
                    Explore AI Tools
                  </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto py-12 border-y border-slate-100">
                  <div>
                    <p className="text-3xl font-bold text-indigo-600">500+</p>
                    <p className="text-sm text-slate-500 font-medium">Verified Experts</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-indigo-600">50k+</p>
                    <p className="text-sm text-slate-500 font-medium">Happy Users</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-indigo-600">24/7</p>
                    <p className="text-sm text-slate-500 font-medium">Crisis Support</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-indigo-600">4.9/5</p>
                    <p className="text-sm text-slate-500 font-medium">User Rating</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Feature Highlights */}
            <section className="py-24 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="p-8 rounded-3xl bg-indigo-50/50 border border-indigo-100">
                      <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-sm">🔒</div>
                      <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">Private & Encrypted</h3>
                      <p className="text-slate-600 leading-relaxed text-sm">Your data is stored securely with 256-bit encryption. We prioritize your privacy above all.</p>
                    </div>
                    <div className="p-8 rounded-3xl bg-emerald-50/50 border border-emerald-100">
                      <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-sm">🇮🇳</div>
                      <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">Multilingual Care</h3>
                      <p className="text-slate-600 leading-relaxed text-sm">Express yourself in your mother tongue. Our platform supports Hindi, Kannada, Telugu, Tamil, and English.</p>
                    </div>
                    <div className="p-8 rounded-3xl bg-violet-50/50 border border-violet-100">
                      <div className="w-12 h-12 bg-violet-100 text-violet-600 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-sm">🆘</div>
                      <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">24/7 Crisis Response</h3>
                      <p className="text-slate-600 leading-relaxed text-sm">Connect instantly with verified helplines. Your safety is our absolute priority.</p>
                    </div>
                </div>
              </div>
            </section>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-indigo-100 selection:text-indigo-900">
      <Header currentView={currentView} onNavigate={setCurrentView} />
      
      <main className="flex-grow">
        {renderCurrentView()}
      </main>

      <Footer />
      
      <FloatingHelpButton />
    </div>
  );
};

export default App;
