
import React, { useState } from 'react';
import { MoodLog } from '../types';

const MOODS = [
  { label: 'Awful', icon: '😫', color: 'bg-red-100 text-red-600 border-red-200' },
  { label: 'Sad', icon: '😔', color: 'bg-orange-100 text-orange-600 border-orange-200' },
  { label: 'Okay', icon: '😐', color: 'bg-yellow-100 text-yellow-600 border-yellow-200' },
  { label: 'Good', icon: '🙂', color: 'bg-emerald-100 text-emerald-600 border-emerald-200' },
  { label: 'Great', icon: '🤩', color: 'bg-blue-100 text-blue-600 border-blue-200' },
];

const MoodTracker: React.FC = () => {
  const [selectedMood, setSelectedMood] = useState<MoodLog['mood'] | null>(null);
  const [logs, setLogs] = useState<MoodLog[]>([]);
  const [note, setNote] = useState('');

  const handleLog = () => {
    if (!selectedMood) return;
    const newLog: MoodLog = {
      id: Date.now().toString(),
      date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      mood: selectedMood,
      note: note
    };
    setLogs([newLog, ...logs]);
    setSelectedMood(null);
    setNote('');
  };

  return (
    <div id="mood-tracker" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-t border-slate-100">
      <div className="flex flex-col lg:flex-row gap-16 items-start">
        <div className="lg:w-1/2">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            How are you feeling <br /><span className="text-indigo-600">right now?</span>
          </h2>
          <p className="text-slate-600 mb-10 text-lg">
            Track your emotional journey and discover patterns. Regular mood check-ins help our AI provide better insights for your wellbeing.
          </p>
          
          <div className="bg-white p-8 rounded-[40px] shadow-2xl shadow-slate-100 border border-slate-100">
            <div className="grid grid-cols-5 gap-4 mb-8">
              {MOODS.map((m) => (
                <button
                  key={m.label}
                  onClick={() => setSelectedMood(m.label as MoodLog['mood'])}
                  className={`flex flex-col items-center gap-2 p-4 rounded-3xl transition-all border-2 ${
                    selectedMood === m.label 
                      ? `${m.color} scale-105 border-current ring-4 ring-indigo-50` 
                      : 'bg-slate-50 border-transparent hover:border-slate-200 text-slate-400 grayscale hover:grayscale-0'
                  }`}
                >
                  <span className="text-3xl">{m.icon}</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest">{m.label}</span>
                </button>
              ))}
            </div>

            <textarea
              placeholder="What's on your mind? (Optional)"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full bg-slate-50 border-2 border-slate-100 rounded-3xl p-6 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all min-h-[120px] mb-6"
            />

            <button
              onClick={handleLog}
              disabled={!selectedMood}
              className="w-full py-5 bg-indigo-600 disabled:bg-slate-200 text-white rounded-2xl font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95"
            >
              Log Entry
            </button>
          </div>
        </div>

        <div className="lg:w-1/2 w-full">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-slate-800">Recent Logs</h3>
            <span className="text-xs font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-full">TODAY</span>
          </div>

          <div className="space-y-4">
            {logs.length > 0 ? (
              logs.map((log) => {
                const moodData = MOODS.find(m => m.label === log.mood);
                return (
                  <div key={log.id} className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex gap-4 animate-in slide-in-from-right-4 duration-300">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl ${moodData?.color}`}>
                      {moodData?.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-bold text-slate-800">{log.mood}</span>
                        <span className="text-[10px] text-slate-400 font-medium uppercase tracking-tighter">{log.date}</span>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed italic">
                        {log.note || "No notes added for this check-in."}
                      </p>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="py-20 text-center border-2 border-dashed border-slate-100 rounded-[40px]">
                <div className="w-16 h-16 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">📝</div>
                <p className="text-slate-400 font-medium">Your mood logs will appear here.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MoodTracker;
