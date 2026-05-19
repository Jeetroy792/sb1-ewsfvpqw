'use client';

import { Settings, Zap, User } from 'lucide-react';

export default function UserProfile() {
  return (
    <div className="flex-shrink-0 border-t border-white/10 p-3 space-y-1">
      <button className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-[#c5c5d2] hover:bg-white/[0.07] hover:text-white transition-all duration-150 group">
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center flex-shrink-0">
          <User size={14} strokeWidth={2} className="text-white" />
        </div>
        <div className="flex-1 text-left min-w-0">
          <p className="text-sm font-medium text-white truncate leading-tight">Alex Johnson</p>
          <p className="text-xs text-[#8e8ea0] truncate leading-tight">alex@example.com</p>
        </div>
        <span className="flex-shrink-0 flex items-center gap-1 bg-amber-500/15 border border-amber-500/30 text-amber-400 text-[10px] font-semibold px-2 py-0.5 rounded-full">
          <Zap size={9} strokeWidth={2.5} />
          PRO
        </span>
      </button>

      <button className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-[#8e8ea0] hover:bg-white/[0.07] hover:text-white transition-all duration-150">
        <Settings size={16} strokeWidth={1.75} className="flex-shrink-0" />
        <span className="text-sm">Settings</span>
      </button>
    </div>
  );
}
