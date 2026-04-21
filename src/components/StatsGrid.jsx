import { CircleCheck, CircleDot, Zap } from 'lucide-react';
import React from 'react'

const StatsGrid = () => {
  let totalTodos = 10;
  let activeTodos = 4;
  let completedTodos = 3;

  return (
    <div className="grid grid-cols-3 gap-3 py-3">
      <div className="backdrop-blur-2xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 rounded-2xl border border-violet-400/30 p-4 hover:scale-105 transition-transform duration-300 cursor-pointer">
        <div className="flex items-center gap-2">
          <Zap size={16} className="text-violet-400" />
          <span className="text-violet-300 text-xs font-semibold">Total</span>
        </div>
        <div className="text-2xl font-black text-white ">{totalTodos}</div>
      </div>

      <div className="backdrop-blur-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl border border-blue-400/30 p-4 hover:scale-105 transition-transform duration-300 cursor-pointer">
        <div className="flex items-center gap-2">
          <CircleDot size={16} className="text-blue-400" />
          <span className="text-blue-300 text-xs font-semibold">Active</span>
        </div>
        <div className="text-2xl font-black text-white ">{activeTodos}</div>
      </div>

      <div className="backdrop-blur-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-2xl border border-emerald-400/30 p-4 hover:scale-105 transition-transform duration-300 cursor-pointer">
        <div className="flex items-center gap-2">
          <CircleCheck size={16} className="text-emerald-400" />
          <span className="text-emerald-300 text-xs font-semibold">Done</span>
        </div>
        <div className="text-2xl font-black text-white ">{completedTodos}</div>
      </div>
    </div>
  );
}

export default StatsGrid
