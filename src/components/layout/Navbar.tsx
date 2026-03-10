"use client";

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, PlayCircle, MessageSquare, User, Wrench } from 'lucide-react';
import { cn } from '@/lib/utils';

const Navbar = () => {
  const location = useLocation();
  
  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: PlayCircle, label: 'Reels', path: '/reels' },
    { icon: Wrench, label: 'Tools', path: '/tools' },
    { icon: MessageSquare, label: 'Insights', path: '/tweets' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <div className="fixed bottom-6 left-0 right-0 z-50 px-6">
      <nav className="max-w-md mx-auto glass-card rounded-[2rem] px-2 py-2 shadow-2xl shadow-black/50">
        <div className="flex justify-between items-center h-14">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "relative flex flex-col items-center justify-center flex-1 transition-all duration-300",
                  isActive ? "text-primary scale-110" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {isActive && (
                  <div className="absolute -top-1 w-1 h-1 bg-primary rounded-full neon-glow" />
                )}
                <Icon size={22} strokeWidth={isActive ? 2.5 : 2} className={isActive ? "neon-text" : ""} />
                <span className={cn(
                  "text-[9px] font-black uppercase tracking-tighter mt-1",
                  isActive ? "opacity-100" : "opacity-0"
                )}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default Navbar;