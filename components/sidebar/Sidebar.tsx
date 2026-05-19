'use client';

import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import SidebarHeader from './SidebarHeader';
import NewChatButton from './NewChatButton';
import ConversationList from './ConversationList';
import UserProfile from './UserProfile';
import { Conversation } from '@/types/chat';

const MOCK_CONVERSATIONS: Conversation[] = [
  { id: '1', title: 'React Server Components deep dive', preview: '', timestamp: new Date(), group: 'today' },
  { id: '2', title: 'Tailwind CSS grid layout help', preview: '', timestamp: new Date(), group: 'today' },
  { id: '3', title: 'Fix TypeScript generic constraints', preview: '', timestamp: new Date(), group: 'today' },
  { id: '4', title: 'Next.js App Router migration', preview: '', timestamp: new Date(), group: 'yesterday' },
  { id: '5', title: 'PostgreSQL query optimization', preview: '', timestamp: new Date(), group: 'yesterday' },
  { id: '6', title: 'Building a REST API with Hono', preview: '', timestamp: new Date(), group: 'yesterday' },
  { id: '7', title: 'Framer Motion animation patterns', preview: '', timestamp: new Date(), group: 'previous7days' },
  { id: '8', title: 'Docker Compose multi-service setup', preview: '', timestamp: new Date(), group: 'previous7days' },
  { id: '9', title: 'Supabase RLS policy examples', preview: '', timestamp: new Date(), group: 'previous7days' },
  { id: '10', title: 'OpenAI function calling guide', preview: '', timestamp: new Date(), group: 'previous7days' },
  { id: '11', title: 'Zustand vs Redux Toolkit comparison', preview: '', timestamp: new Date(), group: 'previous7days' },
];

const SIDEBAR_WIDTH = 260;

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  onMobileClose?: () => void;
  isMobile?: boolean;
  isMobileOpen?: boolean;
}

export default function Sidebar({
  isOpen,
  onToggle,
  onMobileClose,
  isMobile = false,
  isMobileOpen = false,
}: SidebarProps) {
  const [activeId, setActiveId] = useState<string | null>('1');
  const [conversations] = useState<Conversation[]>(MOCK_CONVERSATIONS);

  const handleToggle = useCallback(() => {
    if (isMobile && onMobileClose) {
      onMobileClose();
    } else {
      onToggle();
    }
  }, [isMobile, onMobileClose, onToggle]);

  const handleNewChat = useCallback(() => {
    setActiveId(null);
    if (isMobile && onMobileClose) onMobileClose();
  }, [isMobile, onMobileClose]);

  const handleSelect = useCallback((id: string) => {
    setActiveId(id);
    if (isMobile && onMobileClose) onMobileClose();
  }, [isMobile, onMobileClose]);

  const effectiveOpen = isMobile ? true : isOpen;

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#0d0d0d]">
      <SidebarHeader
        isOpen={effectiveOpen}
        onToggle={handleToggle}
        onNewChat={handleNewChat}
      />
      {effectiveOpen && (
        <>
          <NewChatButton onClick={handleNewChat} />
          <ConversationList
            conversations={conversations}
            activeId={activeId}
            onSelect={handleSelect}
          />
          <UserProfile />
        </>
      )}
    </div>
  );

  if (isMobile) {
    return sidebarContent;
  }

  return (
    <motion.div
      animate={{ width: isOpen ? SIDEBAR_WIDTH : 52 }}
      transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
      className="relative h-full flex-shrink-0 border-r border-white/[0.08] overflow-hidden"
      style={{ minWidth: isOpen ? SIDEBAR_WIDTH : 52 }}
    >
      {sidebarContent}
    </motion.div>
  );
}
