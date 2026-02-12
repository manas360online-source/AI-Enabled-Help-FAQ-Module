
import React from 'react';

const LoginView: React.FC<{ onSwitchToSignup: () => void }> = ({ onSwitchToSignup }) => {
  return (
    <div className="max-w-md mx-auto py-20 px-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-10 rounded-[40px] shadow-2xl shadow-slate-200 border border-slate-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Welcome Back</h2>
          <p className="text-slate-500 text-sm">Sign in to continue your wellness journey</p>
        </div>
        
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">Email Address</label>
            <input 
              type="email" 
              placeholder="name@example.com"
              className="w-full bg-slate-50 border-2 border-slate-50 rounded-2xl py-4 px-6 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">Password</label>
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full bg-slate-50 border-2 border-slate-50 rounded-2xl py-4 px-6 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
            />
          </div>
          <div className="text-right">
            <a href="#" className="text-xs font-bold text-indigo-600 hover:underline">Forgot password?</a>
          </div>
          <button className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95">
            Sign In
          </button>
        </form>
        
        <div className="mt-8 pt-8 border-t border-slate-50 text-center">
          <p className="text-sm text-slate-500">
            Don't have an account? {' '}
            <button onClick={onSwitchToSignup} className="text-indigo-600 font-bold hover:underline">Create one</button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginView;
