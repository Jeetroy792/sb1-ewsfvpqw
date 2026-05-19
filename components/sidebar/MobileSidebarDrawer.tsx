'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from './Sidebar';

interface MobileSidebarDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileSidebarDrawer({ isOpen, onClose }: MobileSidebarDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            key="drawer"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
            className="fixed top-0 left-0 z-50 h-full w-[260px] shadow-2xl"
          >
            <Sidebar
              isOpen={true}
              onToggle={onClose}
              isMobile
              isMobileOpen={isOpen}
              onMobileClose={onClose}
            />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
