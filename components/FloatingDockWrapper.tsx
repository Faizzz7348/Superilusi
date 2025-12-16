'use client';

import React from 'react';
import FloatingDock, { DockItem } from './FloatingDock';
import { Home, Calendar, Table2, Settings, Github } from 'lucide-react';

export default function FloatingDockWrapper() {
  const dockItems: DockItem[] = [
    {
      title: 'Home',
      icon: <Home className="w-5 h-5" />,
      href: '/',
    },
    {
      title: 'Function Table',
      icon: <Table2 className="w-5 h-5" />,
      href: '/',
    },
    {
      title: 'Calendar',
      icon: <Calendar className="w-5 h-5" />,
      href: '/calendar',
    },
    {
      title: 'Settings',
      icon: <Settings className="w-5 h-5" />,
      href: '#',
    },
    {
      title: 'GitHub',
      icon: <Github className="w-5 h-5" />,
      href: 'https://github.com/Faizzz7348/Superilusi',
    },
  ];

  return <FloatingDock items={dockItems} />;
}
