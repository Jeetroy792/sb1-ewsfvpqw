'use client';

import { useState } from 'react';
import { MoveHorizontal as MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import { Conversation } from '@/types/chat';

interface ConversationItemProps {
  conversation: Conversation;
  isActive: boolean;
  onClick: (id: string) => void;
}

export default function ConversationItem({
  conversation,
  isActive,
  onClick,
}: ConversationItemProps) {
  const [showMenu, setShowMenu] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div
      className={`group relative flex items-center gap-2 px-3 py-2 mx-1 rounded-lg cursor-pointer transition-all duration-150 ${
        isActive
          ? 'bg-white/10 text-white'
          : 'text-[#c5c5d2] hover:bg-white/[0.07] hover:text-white'
      }`}
      onClick={() => onClick(conversation.id)}
      onMouseEnter={() => setShowMenu(true)}
      onMouseLeave={() => {
        setShowMenu(false);
        setMenuOpen(false);
      }}
    >
      <span className="flex-1 text-sm truncate leading-5 select-none">
        {conversation.title}
      </span>

      {(showMenu || isActive) && (
        <div className="relative flex-shrink-0">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen((prev) => !prev);
            }}
            className="p-1 rounded-md text-[#8e8ea0] hover:text-white hover:bg-white/10 transition-all duration-150"
            aria-label="More options"
          >
            <MoreHorizontal size={15} strokeWidth={1.75} />
          </button>

          {menuOpen && (
            <div
              className="absolute right-0 top-full mt-1 z-50 w-40 rounded-xl border border-white/10 bg-[#1a1a1a] shadow-2xl py-1 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button className="flex items-center gap-2.5 w-full px-3 py-2 text-sm text-[#c5c5d2] hover:bg-white/10 hover:text-white transition-colors">
                <Pencil size={14} strokeWidth={1.75} />
                Rename
              </button>
              <button className="flex items-center gap-2.5 w-full px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors">
                <Trash2 size={14} strokeWidth={1.75} />
                Delete
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
