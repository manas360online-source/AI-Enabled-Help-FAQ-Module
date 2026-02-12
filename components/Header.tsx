
import React from 'react';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, onNavigate }) => {
  const navItems = [
    { id: 'therapists', label: 'Find Therapist' },
    { id: 'mood', label: 'Mood Tracker' },
    { id: 'sound', label: 'Sound Therapy' },
    { id: 'help', label: 'Help Center' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <button 
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-200">
            M
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
            MANAS360
          </span>
        </button>
        
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`text-sm font-medium transition-colors ${
                currentView === item.id 
                  ? 'text-indigo-600 font-bold' 
                  : 'text-slate-600 hover:text-indigo-600'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => onNavigate('login')}
            className={`hidden sm:block text-sm font-medium px-4 py-2 rounded-full transition-colors ${
              currentView === 'login' ? 'bg-slate-100 text-indigo-600' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Login
          </button>
          <button 
            onClick={() => onNavigate('signup')}
            className="bg-indigo-600 text-white text-sm font-semibold px-6 py-2 rounded-full hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100 active:scale-95"
          >
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
