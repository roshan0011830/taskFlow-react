import { Sparkle, Sparkles, TrendingUp } from 'lucide-react'
import React from 'react'

const Header = () => {
  let activeTodos = 4;
  let progress = 50;

  return (
    <div className="max-w-3xl mx-auto backdrop-blur-2xl bg-white/5 rounded-3xl border border-white/10 p-6">
      <div className="flex items-center justify-between mb-4">
        {/* left-side-Header */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-12 h-12 bg-gradient-to-br from-violet-500 via-purple-500 to-fuchsia-500 flex justify-center items-center rounded-xl shadow-lg">
              <Sparkles size={24} className="text-white" />
            </div>
            <div className="bubble absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full animate-ping"></div>
          </div>

          <div>
            <h1 className="text-3xl font-black text-white tracking-tight">
              TaskFlow
            </h1>
            <p className="text-purple-300 text-xs font-medium">
              Productivity Reimagined
            </p>
          </div>
        </div>

        {/* Right-side-Header */}
        <div className="flex justify-between items-center gap-2 px-4 py-2 bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 border border-violet-400/30 rounded-full">
          <TrendingUp size={16} className="text-emerald-400" />
          <span className="text-white font-bold text-sm">
            {activeTodos} Active
          </span>
        </div>
      </div>

      {/* header-bottom-Progress Bar */}
      <div className="relative">
        <div className="flex justify-between items-center mb-2">
          <span className="text-white/70 text-xs font-semibold">Progress</span>
          <span className="text-white text-xs font-semibold">
            {Math.round(progress)}%
          </span>
        </div>

        <div className="relative w-full h-2 bg-white/10 rounded-full overflow-hidden">
          <div
            className="absolute bg-gradient-to-br from-emerald-400 via-teal-400 to-cyan-400 h-2 rounded-full transition-all duration-700 ease-out shadow-lg"
            style={{ width: progress + "%" }}
          ></div>

          <div
            className="absolute h-2 w-60 bg-gradient-to-br from-transparent via-white/30 to-transparent rounded-full animate-shimmer"
          ></div>


        </div>
      </div>
    </div>
  );
}

export default Header
