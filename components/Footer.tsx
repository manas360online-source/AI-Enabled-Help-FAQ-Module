
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                M
              </div>
              <span className="text-lg font-bold text-white">MANAS360</span>
            </div>
            <p className="text-sm text-slate-400">
              India's comprehensive digital mental health platform.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Find a Therapist</a></li>
              <li><a href="#" className="hover:text-white">Psychiatry</a></li>
              <li><a href="#" className="hover:text-white">Mood Analytics</a></li>
              <li><a href="#" className="hover:text-white">Crisis Support</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Help & Support</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#help" className="hover:text-white">Help Center</a></li>
              <li><a href="#" className="hover:text-white">Contact Us</a></li>
              <li><a href="#" className="hover:text-white">FAQs</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Immediate Help</h4>
            <div className="p-4 bg-red-900/20 border border-red-900/50 rounded-xl">
              <p className="text-xs text-red-400 mb-1 font-bold">CRISIS LINE 24/7</p>
              <p className="text-sm text-white font-bold mb-1">AASRA: 9820466726</p>
              <p className="text-xs text-slate-400 leading-tight">If you're in danger, please contact local emergency services immediately.</p>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
          &copy; {new Date().getFullYear()} MANAS360. All rights reserved. Registered in India.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
