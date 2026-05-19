'use client';

import { Conversation, ChatGroup } from '@/types/chat';
import ConversationItem from './ConversationItem';

interface ConversationListProps {
  conversations: Conversation[];
  activeId: string | null;
  onSelect: (id: string) => void;
}

const GROUP_LABELS: Record<ChatGroup, string> = {
  today: 'Today',
  yesterday: 'Yesterday',
  previous7days: 'Previous 7 Days',
};

const GROUP_ORDER: ChatGroup[] = ['today', 'yesterday', 'previous7days'];

export default function ConversationList({
  conversations,
  activeId,
  onSelect,
}: ConversationListProps) {
  const grouped = GROUP_ORDER.reduce<Record<ChatGroup, Conversation[]>>(
    (acc, g) => {
      acc[g] = conversations.filter((c) => c.group === g);
      return acc;
    },
    { today: [], yesterday: [], previous7days: [] }
  );

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden py-2 scrollbar-thin">
      {GROUP_ORDER.map((group) => {
        const items = grouped[group];
        if (!items.length) return null;
        return (
          <div key={group} className="mb-4">
            <p className="px-4 py-1.5 text-xs font-medium text-[#8e8ea0] uppercase tracking-wider select-none">
              {GROUP_LABELS[group]}
            </p>
            <div className="flex flex-col gap-0.5">
              {items.map((conv) => (
                <ConversationItem
                  key={conv.id}
                  conversation={conv}
                  isActive={conv.id === activeId}
                  onClick={onSelect}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
