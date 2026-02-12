
import React from 'react';

const GetStartedView: React.FC<{ onSwitchToLogin: () => void }> = ({ onSwitchToLogin }) => {
  return (
    <div className="max-w-md mx-auto py-20 px-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-10 rounded-[40px] shadow-2xl shadow-slate-200 border border-slate-100">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl text-2xl mb-4">✨</div>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Join MANAS360</h2>
          <p className="text-slate-500 text-sm">Start your personalized mental healthcare today</p>
        </div>
        
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">First Name</label>
              <input type="text" className="w-full bg-slate-50 border-2 border-slate-50 rounded-2xl py-4 px-6 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">Last Name</label>
              <input type="text" className="w-full bg-slate-50 border-2 border-slate-50 rounded-2xl py-4 px-6 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">Email Address</label>
            <input type="email" placeholder="name@example.com" className="w-full bg-slate-50 border-2 border-slate-50 rounded-2xl py-4 px-6 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">Create Password</label>
            <input type="password" placeholder="Min. 8 characters" className="w-full bg-slate-50 border-2 border-slate-50 rounded-2xl py-4 px-6 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all" />
          </div>
          
          <div className="flex items-start gap-3 py-2">
            <input type="checkbox" className="mt-1 w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300" id="terms" />
            <label htmlFor="terms" className="text-xs text-slate-500 leading-relaxed">
              I agree to the <a href="#" className="text-indigo-600 hover:underline">Terms of Service</a> and <a href="#" className="text-indigo-600 hover:underline">Privacy Policy</a>.
            </label>
          </div>

          <button className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95">
            Create Account
          </button>
        </form>
        
        <div className="mt-8 pt-8 border-t border-slate-50 text-center">
          <p className="text-sm text-slate-500">
            Already have an account? {' '}
            <button onClick={onSwitchToLogin} className="text-indigo-600 font-bold hover:underline">Sign in</button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default GetStartedView;
