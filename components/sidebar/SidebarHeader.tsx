'use client';

import { SquarePen, PanelLeftClose, PanelLeft } from 'lucide-react';

interface SidebarHeaderProps {
  isOpen: boolean;
  onToggle: () => void;
  onNewChat: () => void;
}

export default function SidebarHeader({ isOpen, onToggle, onNewChat }: SidebarHeaderProps) {
  return (
    <div className="flex items-center justify-between px-3 py-3 flex-shrink-0">
      <button
        onClick={onToggle}
        className="p-2 rounded-lg text-[#8e8ea0] hover:text-white hover:bg-white/10 transition-all duration-200 flex-shrink-0"
        aria-label={isOpen ? 'Close sidebar' : 'Open sidebar'}
      >
        {isOpen ? (
          <PanelLeftClose size={18} strokeWidth={1.75} />
        ) : (
          <PanelLeft size={18} strokeWidth={1.75} />
        )}
      </button>

      {isOpen && (
        <button
          onClick={onNewChat}
          className="p-2 rounded-lg text-[#8e8ea0] hover:text-white hover:bg-white/10 transition-all duration-200"
          aria-label="New chat"
        >
          <SquarePen size={18} strokeWidth={1.75} />
        </button>
      )}
    </div>
  );
}
