'use client';

import { Plus } from 'lucide-react';

interface NewChatButtonProps {
  onClick: () => void;
}

export default function NewChatButton({ onClick }: NewChatButtonProps) {
  return (
    <div className="px-3 pb-2 flex-shrink-0">
      <button
        onClick={onClick}
        className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/10 hover:border-white/20 text-[#c5c5d2] hover:text-white transition-all duration-200 group"
      >
        <div className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0">
          <Plus size={17} strokeWidth={2} />
        </div>
        <span className="text-sm font-medium">New chat</span>
      </button>
    </div>
  );
}
