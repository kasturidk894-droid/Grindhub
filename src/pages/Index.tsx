"use client";

import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, TrendingUp, HeartPulse, Brain, Zap, ArrowRight, Trophy, Target, Flame } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { showSuccess } from '@/utils/toast';

const Index = () => {
  const categories = [
    { icon: Rocket, label: 'Startups', color: 'from-orange-500 to-red-500', count: '12 Courses' },
    { icon: TrendingUp, label: 'Trading', color: 'from-emerald-500 to-cyan-500', count: '8 Courses' },
    { icon: HeartPulse, label: 'Health', color: 'from-pink-500 to-rose-500', count: '15 Courses' },
    { icon: Brain, label: 'AI & Tech', color: 'from-violet-500 to-fuchsia-500', count: '20 Courses' },
  ];

  const handleClaimXP = () => {
    showSuccess("CHALLENGE INITIALIZED. GO SEND THOSE EMAILS!");
  };

  return (
    <div className="min-h-screen bg-background pb-32 overflow-x-hidden">
      {/* Hero Section */}
      <div className="relative p-6 pt-16 overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px] -mr-32 -mt-32" />
        
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-2 bg-white/5 px-4 py-2 rounded-full border border-white/10 backdrop-blur-md">
            <Zap className="text-primary fill-primary animate-pulse" size={16} />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/80">Elite Practicality</span>
          </div>
          <Link to="/leaderboard" className="flex items-center space-x-2 bg-yellow-400/10 px-4 py-2 rounded-full border border-yellow-400/20">
            <Flame size={16} className="text-yellow-400" />
            <span className="text-[10px] font-black text-yellow-400">12 DAY STREAK</span>
          </Link>
        </div>

        <h1 className="text-5xl font-black leading-[0.9] tracking-tighter mb-6">
          BUILD <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary neon-text">YOUR EMPIRE</span> <br />
          FROM ZERO.
        </h1>
        
        <p className="text-muted-foreground text-lg font-medium leading-tight mb-8 max-w-[280px]">
          No fluff. No degrees. Just the skills that actually pay.
        </p>
        
        <div className="flex space-x-4">
          <Button asChild className="flex-1 h-16 rounded-2xl font-black text-xl neon-glow bg-primary hover:bg-primary/90 transition-all active:scale-95">
            <Link to="/reels">START BUILDING</Link>
          </Button>
          <Button variant="outline" className="h-16 w-16 rounded-2xl border-2 border-white/10 bg-white/5 backdrop-blur-md">
            <Trophy className="text-yellow-400" />
          </Button>
        </div>
      </div>

      {/* Daily Challenge - Addictive Card */}
      <div className="px-6 mb-10">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative bg-black border border-white/10 p-8 rounded-[2.5rem] overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
                <span className="text-[10px] font-black uppercase tracking-widest text-red-500">Live Challenge</span>
              </div>
              <span className="text-[10px] font-black text-white/40">ENDS IN 4H 20M</span>
            </div>
            <h3 className="text-2xl font-black mb-2 leading-tight">Master the "Cold Email" Framework</h3>
            <p className="text-white/60 text-sm mb-6 font-medium">Send 5 personalized emails to potential mentors using the 'Value-First' template.</p>
            <Button 
              onClick={handleClaimXP}
              className="bg-white text-black hover:bg-white/90 rounded-xl font-black w-full h-12 tracking-tight"
            >
              CLAIM 1,000 XP
            </Button>
          </div>
        </div>
      </div>

      {/* Categories - Grid */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-black tracking-tighter">CHOOSE PATH</h2>
          <Link to="/courses" className="bg-white/5 p-2 rounded-full">
            <ArrowRight size={20} />
          </Link>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {categories.map((cat) => (
            <div key={cat.label} className="glass-card p-6 rounded-[2rem] hover:border-primary/50 transition-all group cursor-pointer active:scale-95">
              <div className={`bg-gradient-to-br ${cat.color} w-12 h-12 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg`}>
                <cat.icon size={24} strokeWidth={2.5} />
              </div>
              <h3 className="font-black text-lg leading-none mb-1">{cat.label}</h3>
              <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{cat.count}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Featured - High Contrast */}
      <div className="p-6">
        <div className="relative rounded-[2.5rem] overflow-hidden h-64 group cursor-pointer border border-white/10">
          <img 
            src="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80" 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-50"
            alt="Featured"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex flex-col justify-end p-8">
            <div className="flex items-center space-x-2 mb-2">
              <Badge className="bg-primary text-white font-black text-[10px] rounded-md">NEW DROP</Badge>
              <span className="text-[10px] font-black text-white/60 uppercase tracking-widest">By Alex Hormozi</span>
            </div>
            <h3 className="text-3xl font-black text-white leading-none mb-2">THE $100M OFFER</h3>
            <p className="text-white/60 text-sm font-medium">How to make offers so good people feel stupid saying no.</p>
          </div>
        </div>
      </div>

      <Navbar />
    </div>
  );
};

export default Index;