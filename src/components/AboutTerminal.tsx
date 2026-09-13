import { useState } from 'react'

export default function AboutTerminal() {
  const [activeTab, setActiveTab] = useState<'profile' | 'tech' | 'infrastructure'>('profile')

  return (
    <div className="rounded-2xl sm:rounded-3xl border border-slate-800/90 bg-slate-950/90 p-4 sm:p-6 shadow-2xl backdrop-blur-xl transition-all duration-300">
      {/* Terminal Top HUD Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4 mb-4">
        {/* Terminal Window Control Dots */}
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-red-500/80"></div>
          <div className="h-3 w-3 rounded-full bg-yellow-500/80"></div>
          <div className="h-3 w-3 rounded-full bg-emerald-500/80"></div>
          <span className="ml-2 text-xs font-mono font-bold text-slate-400">
            SYS://RIDDHI_PADSALA_TERMINAL_v4.2
          </span>
        </div>

        {/* Status Pills */}
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-cyan-500/10 border border-cyan-500/30 px-2.5 py-0.5 text-[10px] font-mono font-semibold text-cyan-300">
            CORE_SYS: ONLINE
          </span>
          <span className="hidden sm:inline-block rounded-full bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 text-[10px] font-mono font-semibold text-emerald-400">
            GPS: SURAT, GUJARAT
          </span>
        </div>
      </div>

      {/* Terminal Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-800/60 pb-3 mb-5 font-mono text-xs">
        <button
          onClick={() => setActiveTab('profile')}
          className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-bold transition-all ${
            activeTab === 'profile'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <span>[01] PROFILE_INIT</span>
        </button>
        <button
          onClick={() => setActiveTab('tech')}
          className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-bold transition-all ${
            activeTab === 'tech'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <span>[02] TECH_STACK_CORE</span>
        </button>
        <button
          onClick={() => setActiveTab('infrastructure')}
          className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-bold transition-all ${
            activeTab === 'infrastructure'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <span>[03] INFRASTRUCTURE_METRICS</span>
        </button>
      </div>

      {/* Tab Content Display */}
      {activeTab === 'profile' && (
        <div className="space-y-4 font-mono text-xs sm:text-sm text-slate-300 leading-relaxed animate-in fade-in duration-300">
          <div className="flex items-center gap-2 text-cyan-400 font-bold">
            <span>&gt;</span>
            <span>INITIALIZING PROFILE_INIT DATA PACKETET...</span>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2.5">
            <p><span className="text-cyan-400 font-bold">NAME:</span> Riddhi Padsala</p>
            <p><span className="text-cyan-400 font-bold">ROLE:</span> Full Stack Laravel Developer</p>
            <p><span className="text-cyan-400 font-bold">LOCATION:</span> Surat, Gujarat, India</p>
            <p><span className="text-cyan-400 font-bold">EDUCATION:</span> BCA @ Sutex Bank College (8.6+ CGPA)</p>
            <p><span className="text-cyan-400 font-bold">CURRENT_STATUS:</span> 🟢 Available for Full-Time Roles & High-Impact Projects</p>
          </div>

          <p className="text-slate-400 text-xs font-sans">
            Specializing in creating robust RESTful APIs with Laravel, scalable MySQL database architecture, and responsive React.js frontend interfaces.
          </p>
        </div>
      )}

      {activeTab === 'tech' && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <div className="flex items-center gap-2 font-mono text-xs sm:text-sm text-cyan-400 font-bold">
            <span>&gt;</span>
            <span>LOADING TECH_STACK_CORE METRICS...</span>
          </div>

          {/* Animated Capabilities Progress Bars */}
          <div className="space-y-3 pt-1">
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                <span>Laravel REST APIs & Backend Architecture</span>
                <span className="text-cyan-400 font-mono">95%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-900 border border-slate-800 overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-600 w-[95%] transition-all duration-1000"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                <span>React.js & Frontend UI Components</span>
                <span className="text-cyan-400 font-mono">90%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-900 border border-slate-800 overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 w-[90%] transition-all duration-1000"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                <span>MySQL & Database Relational Modeling</span>
                <span className="text-cyan-400 font-mono">92%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-900 border border-slate-800 overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-purple-400 to-indigo-500 w-[92%] transition-all duration-1000"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                <span>Node.js / Express & Supabase Integrations</span>
                <span className="text-cyan-400 font-mono">88%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-900 border border-slate-800 overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 w-[88%] transition-all duration-1000"></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'infrastructure' && (
        <div className="space-y-4 font-mono text-xs sm:text-sm animate-in fade-in duration-300">
          <div className="flex items-center gap-2 text-cyan-400 font-bold">
            <span>&gt;</span>
            <span>CHECKING INFRASTRUCTURE_METRICS & TELEMETRY...</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-center">
              <p className="text-[10px] text-slate-400 uppercase">API Response Time</p>
              <p className="text-lg font-black text-cyan-300 mt-1">&lt; 45 ms</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-center">
              <p className="text-[10px] text-slate-400 uppercase">System Uptime</p>
              <p className="text-lg font-black text-emerald-400 mt-1">99.9 %</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-center">
              <p className="text-[10px] text-slate-400 uppercase">Code Quality</p>
              <p className="text-lg font-black text-cyan-300 mt-1">99.8 %</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-center">
              <p className="text-[10px] text-slate-400 uppercase">Security Auth</p>
              <p className="text-lg font-black text-purple-300 mt-1">Role JWT</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
