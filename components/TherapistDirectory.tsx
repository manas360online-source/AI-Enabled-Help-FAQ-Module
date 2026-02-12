
import React, { useState, useMemo } from 'react';
import { THERAPISTS } from '../constants';
import { Therapist } from '../types';

const TherapistDirectory: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpec, setSelectedSpec] = useState('All');
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [selectedGender, setSelectedGender] = useState('All');

  const specializations = useMemo(() => {
    const specs = new Set<string>();
    THERAPISTS.forEach(t => t.specializations.forEach(s => specs.add(s)));
    return ['All', ...Array.from(specs)];
  }, []);

  const languages = useMemo(() => {
    const langs = new Set<string>();
    THERAPISTS.forEach(t => t.languages.forEach(l => langs.add(l)));
    return ['All', ...Array.from(langs)];
  }, []);

  const filteredTherapists = useMemo(() => {
    return THERAPISTS.filter(t => {
      const matchesSearch = t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          t.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSpec = selectedSpec === 'All' || t.specializations.includes(selectedSpec);
      const matchesLang = selectedLanguage === 'All' || t.languages.includes(selectedLanguage);
      const matchesGender = selectedGender === 'All' || t.gender === selectedGender;
      
      return matchesSearch && matchesSpec && matchesLang && matchesGender;
    });
  }, [searchTerm, selectedSpec, selectedLanguage, selectedGender]);

  return (
    <div id="therapists" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">Verified Expert Care</h2>
        <p className="text-slate-600 max-w-2xl mx-auto text-lg">
          Browse our directory of clinical psychologists, psychiatrists, and specialized counselors. All practitioners are verified by our clinical board.
        </p>
      </div>

      {/* Search and Filters Bar */}
      <div className="bg-white p-6 rounded-3xl shadow-xl shadow-slate-100 border border-slate-100 mb-12 flex flex-col lg:flex-row gap-4 items-end">
        <div className="w-full lg:flex-1">
          <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">Search by Name or Title</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
            <input 
              type="text" 
              placeholder="e.g. Dr. Sharma..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border-2 border-slate-50 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
            />
          </div>
        </div>

        <div className="w-full lg:w-48">
          <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">Specialization</label>
          <select 
            value={selectedSpec}
            onChange={(e) => setSelectedSpec(e.target.value)}
            className="w-full bg-slate-50 border-2 border-slate-50 rounded-2xl py-3 px-4 text-sm focus:outline-none focus:border-indigo-500 transition-all appearance-none cursor-pointer"
          >
            {specializations.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className="w-full lg:w-48">
          <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">Language</label>
          <select 
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
            className="w-full bg-slate-50 border-2 border-slate-50 rounded-2xl py-3 px-4 text-sm focus:outline-none focus:border-indigo-500 transition-all appearance-none cursor-pointer"
          >
            {languages.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>

        <div className="w-full lg:w-40">
          <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">Gender</label>
          <select 
            value={selectedGender}
            onChange={(e) => setSelectedGender(e.target.value)}
            className="w-full bg-slate-50 border-2 border-slate-50 rounded-2xl py-3 px-4 text-sm focus:outline-none focus:border-indigo-500 transition-all appearance-none cursor-pointer"
          >
            <option value="All">Any Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      {/* Results Grid */}
      {filteredTherapists.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredTherapists.map(t => (
            <div key={t.id} className="group bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-indigo-50 transition-all duration-300 flex flex-col">
              <div className="flex items-start gap-4 mb-6">
                <div className="relative">
                  <img src={t.photo} alt={t.name} className="w-20 h-20 rounded-2xl object-cover" />
                  {t.isVerified && (
                    <div className="absolute -bottom-2 -right-2 w-7 h-7 bg-indigo-600 rounded-full border-4 border-white flex items-center justify-center text-[10px] text-white" title="Verified Professional">
                      ✓
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{t.name}</h3>
                  <p className="text-sm font-medium text-slate-500 mb-2">{t.title}</p>
                  <div className="flex items-center gap-1">
                    <span className="text-amber-400">★</span>
                    <span className="text-sm font-bold text-slate-700">{t.rating}</span>
                    <span className="text-xs text-slate-400">({t.reviewCount} reviews)</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {t.specializations.slice(0, 3).map(s => (
                  <span key={s} className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-bold rounded-full uppercase tracking-wider">{s}</span>
                ))}
              </div>

              <div className="space-y-3 mb-8 flex-grow">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Experience</span>
                  <span className="font-bold text-slate-700">{t.experience}+ Years</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Languages</span>
                  <span className="font-bold text-slate-700">{t.languages.join(', ')}</span>
                </div>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-slate-50">
                  <span className="text-slate-400">Session Fee</span>
                  <span className="text-lg font-extrabold text-slate-900">₹{t.fees}</span>
                </div>
              </div>

              <button className="w-full py-4 bg-slate-900 group-hover:bg-indigo-600 text-white rounded-2xl font-bold text-sm transition-all shadow-lg shadow-slate-200 group-hover:shadow-indigo-200">
                Book Session
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-slate-50 rounded-[40px] border-2 border-dashed border-slate-200">
          <span className="text-5xl mb-4 block">🔎</span>
          <h3 className="text-xl font-bold text-slate-900 mb-2">No experts found</h3>
          <p className="text-slate-500">Try adjusting your filters or search term.</p>
          <button 
            onClick={() => {setSearchTerm(''); setSelectedSpec('All'); setSelectedLanguage('All'); setSelectedGender('All');}}
            className="mt-6 text-indigo-600 font-bold text-sm hover:underline"
          >
            Reset all filters
          </button>
        </div>
      )}
    </div>
  );
};

export default TherapistDirectory;
