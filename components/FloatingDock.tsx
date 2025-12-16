import React, { ReactNode } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export interface DockItem {
  title: string;
  icon: ReactNode;
  href: string;
}

interface FloatingDockProps {
  items: DockItem[];
}

export const FloatingDock: React.FC<FloatingDockProps> = ({ items }) => {
  const [isExpanded, setIsExpanded] = React.useState(false);

  return (
    <motion.div
      className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      <motion.div
        className="flex items-center gap-2 bg-white dark:bg-gray-900 rounded-full px-6 py-4 shadow-2xl border border-gray-200 dark:border-gray-700 backdrop-blur-md bg-opacity-80 dark:bg-opacity-80"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
        {items.map((item, index) => (
          <Link key={index} href={item.href}>
            <motion.div
              className="relative w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white cursor-pointer hover:shadow-lg transition-shadow group"
              whileHover={{ scale: 1.2, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="text-xl">{item.icon}</div>
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-gray-900 dark:bg-gray-800 text-white text-xs rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                {item.title}
              </div>
            </motion.div>
          </Link>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default FloatingDock;
