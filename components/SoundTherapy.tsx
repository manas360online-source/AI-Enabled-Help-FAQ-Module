
import React, { useState, useRef, useEffect } from 'react';
import { SOUND_TRACKS } from '../constants';
import { SoundTrack } from '../types';

const SoundTherapy: React.FC = () => {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [volume, setVolume] = useState(0.5);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isLooping, setIsLooping] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playPromiseRef = useRef<Promise<void> | null>(null);

  const activeTrack = SOUND_TRACKS.find(t => t.id === playingId);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
    }
    
    const audio = audioRef.current;
    
    const handleTimeUpdate = () => {
      setProgress((audio.currentTime / audio.duration) * 100 || 0);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
      setIsLoading(false);
    };

    const handleWaiting = () => setIsLoading(true);
    const handlePlaying = () => setIsLoading(false);

    const handleEnded = () => {
      if (!isLooping) {
        setPlayingId(null);
        setProgress(0);
      }
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('playing', handlePlaying);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('playing', handlePlaying);
      audio.pause();
    };
  }, [isLooping]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.playbackRate = playbackRate;
      audioRef.current.loop = isLooping;
    }
  }, [volume, playbackRate, isLooping]);

  const togglePlay = async (track: SoundTrack) => {
    const audio = audioRef.current;
    if (!audio) return;

    // Handle existing play promise to avoid interruption errors
    if (playPromiseRef.current) {
      try {
        await playPromiseRef.current;
      } catch (e) {
        // Ignore AbortError from previous interruptions
      }
    }

    if (playingId === track.id) {
      audio.pause();
      setPlayingId(null);
    } else {
      setIsLoading(true);
      setPlayingId(track.id);
      
      if (audio.src !== track.url) {
        audio.src = track.url;
        audio.load();
      }

      try {
        const promise = audio.play();
        playPromiseRef.current = promise;
        await promise;
      } catch (error: any) {
        console.error("Playback failed", error);
        if (error.name !== 'AbortError') {
          setPlayingId(null);
          setIsLoading(false);
        }
      }
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    if (audioRef.current && audioRef.current.duration) {
      audioRef.current.currentTime = (val / 100) * audioRef.current.duration;
      setProgress(val);
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time) || !isFinite(time)) return "0:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div id="sound-therapy" className="bg-slate-900 py-24 min-h-[80vh] overflow-hidden relative flex flex-col">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[120px] -z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full mb-32">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-4">Aural Healing</div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">Soundscapes for Calm</h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Immerse yourself in high-fidelity sound therapy. Scientifically backed frequencies to help you relax, focus, or fall asleep.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOUND_TRACKS.map((track) => (
            <div 
              key={track.id} 
              className={`p-1 rounded-[32px] transition-all duration-500 ${
                playingId === track.id 
                  ? 'bg-gradient-to-br from-indigo-500 to-violet-600 shadow-2xl shadow-indigo-500/20' 
                  : 'bg-slate-800/50 hover:bg-slate-800'
              }`}
            >
              <div className="bg-slate-900 h-full rounded-[30px] p-8 flex flex-col items-center text-center">
                <div className={`w-20 h-20 rounded-full flex items-center justify-center text-4xl mb-6 transition-all relative ${
                  playingId === track.id ? 'bg-indigo-500/20 scale-110' : 'bg-slate-800'
                }`}>
                  {track.icon}
                  {playingId === track.id && !isLoading && (
                    <div className="absolute inset-0 border-2 border-indigo-500/30 rounded-full animate-ping"></div>
                  )}
                  {playingId === track.id && isLoading && (
                    <div className="absolute inset-0 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin"></div>
                  )}
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2">{track.name}</h3>
                <p className="text-sm text-slate-400 mb-6 leading-relaxed line-clamp-2">{track.description}</p>
                
                <div className="mt-auto w-full flex items-center justify-between border-t border-slate-800 pt-6">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{track.duration === 'Infinity' ? 'Continuous' : `${track.duration} MINS`}</span>
                  <button 
                    onClick={() => togglePlay(track)}
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                      playingId === track.id 
                        ? 'bg-red-500 text-white hover:bg-red-600' 
                        : 'bg-white text-slate-900 hover:bg-indigo-50'
                    }`}
                  >
                    {playingId === track.id ? (isLoading ? '⋯' : '⏸') : '▶'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Audio Player Control Panel */}
      {playingId && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 w-[95%] max-w-3xl z-50 animate-in slide-in-from-bottom-10 duration-500">
          <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[40px] p-6 shadow-2xl shadow-black/60">
            <div className="flex flex-col gap-6">
              {/* Top Row: Track Info, Volume, Settings */}
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="flex items-center gap-4 flex-1">
                  <div className={`w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center text-3xl shadow-lg ${isLoading ? 'animate-pulse' : ''}`}>
                    {activeTrack?.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg">{activeTrack?.name}</h4>
                    <p className="text-indigo-400 text-xs font-bold uppercase tracking-widest">{activeTrack?.category}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 bg-black/20 px-6 py-3 rounded-3xl border border-white/5">
                  <div className="flex items-center gap-3">
                    <span className="text-xs">🔈</span>
                    <input 
                      type="range" min="0" max="1" step="0.01" 
                      value={volume} 
                      onChange={(e) => setVolume(parseFloat(e.target.value))}
                      className="w-24 h-1.5 bg-slate-700 rounded-full appearance-none cursor-pointer accent-indigo-500"
                    />
                    <span className="text-xs">🔊</span>
                  </div>
                  
                  <div className="h-6 w-px bg-white/10"></div>

                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => setIsLooping(!isLooping)}
                      className={`text-xs font-bold px-3 py-1.5 rounded-xl transition-all ${isLooping ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
                      title="Loop Track"
                    >
                      🔁
                    </button>
                    <select 
                      value={playbackRate} 
                      onChange={(e) => setPlaybackRate(parseFloat(e.target.value))}
                      className="bg-transparent text-white text-xs font-bold focus:outline-none cursor-pointer hover:text-indigo-400 transition-colors"
                    >
                      <option value="0.5" className="bg-slate-900">0.5x</option>
                      <option value="1" className="bg-slate-900">1.0x</option>
                      <option value="1.5" className="bg-slate-900">1.5x</option>
                      <option value="2" className="bg-slate-900">2.0x</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Progress Slider */}
              <div className="space-y-2">
                <div className="relative group">
                  <input 
                    type="range" min="0" max="100" 
                    value={progress} 
                    onChange={handleSeek}
                    className="w-full h-2 bg-slate-700 rounded-full appearance-none cursor-pointer accent-indigo-500"
                  />
                  <div 
                    className="absolute top-0 left-0 h-2 bg-indigo-500 rounded-full pointer-events-none transition-all duration-100" 
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-[11px] text-slate-400 font-bold font-mono uppercase tracking-tighter">
                  <span>{formatTime(audioRef.current?.currentTime || 0)}</span>
                  <span>{activeTrack?.duration === 'Infinity' ? '∞' : formatTime(duration)}</span>
                </div>
              </div>

              {/* Playback Controls */}
              <div className="flex justify-center gap-8 items-center">
                 <button className="text-2xl text-slate-500 hover:text-white transition-colors">⏮</button>
                 <button 
                  onClick={() => activeTrack && togglePlay(activeTrack)}
                  className="w-16 h-16 bg-white text-slate-900 rounded-full flex items-center justify-center text-2xl hover:scale-110 active:scale-95 transition-all shadow-2xl shadow-indigo-500/20"
                 >
                   {isLoading ? '⋯' : (playingId ? '⏸' : '▶')}
                 </button>
                 <button className="text-2xl text-slate-500 hover:text-white transition-colors">⏭</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        input[type='range']::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 16px;
          height: 16px;
          background: #fff;
          cursor: pointer;
          border-radius: 50%;
          border: 3px solid #6366f1;
          box-shadow: 0 0 10px rgba(99, 102, 241, 0.4);
        }
        input[type='range']::-moz-range-thumb {
          width: 16px;
          height: 16px;
          background: #fff;
          cursor: pointer;
          border-radius: 50%;
          border: 3px solid #6366f1;
        }
      `}</style>
    </div>
  );
};

export default SoundTherapy;
