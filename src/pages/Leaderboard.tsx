"use client";

import React from 'react';
import { Trophy, Medal, Flame, Target, Crown } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

const TOP_LEARNERS = [
  { id: '1', name: 'SARAH K.', points: 12500, streak: 15, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah', rank: 1 },
  { id: '2', name: 'MIKE R.', points: 11200, streak: 8, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike', rank: 2 },
  { id: '3', name: 'ALEX J.', points: 10800, streak: 22, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex', rank: 3 },
];

const Leaderboard = () => {
  return (
    <div className="min-h-screen bg-background pb-32">
      <header className="p-8 pt-16 bg-gradient-to-b from-primary/20 to-transparent rounded-b-[3rem]">
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-4xl font-black tracking-tighter">HALL OF <br /><span className="text-primary neon-text">FAME</span></h1>
          <div className="bg-white/5 p-4 rounded-3xl border border-white/10">
            <Trophy className="text-yellow-400 neon-glow" size={32} />
          </div>
        </div>
        
        <div className="flex justify-around items-end pb-4">
          {/* Rank 2 */}
          <div className="flex flex-col items-center space-y-3">
            <div className="relative">
              <Avatar className="w-20 h-20 border-4 border-gray-400/30 shadow-xl">
                <AvatarImage src={TOP_LEARNERS[1].avatar} />
                <AvatarFallback>MR</AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-gray-400 text-black text-[10px] font-black px-3 py-1 rounded-full">2ND</div>
            </div>
            <span className="font-black text-xs tracking-widest">{TOP_LEARNERS[1].name}</span>
          </div>
          
          {/* Rank 1 */}
          <div className="flex flex-col items-center space-y-3">
            <div className="relative">
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-yellow-400 animate-bounce">
                <Crown size={32} fill="currentColor" />
              </div>
              <Avatar className="w-28 h-28 border-4 border-yellow-400 shadow-2xl shadow-yellow-400/20">
                <AvatarImage src={TOP_LEARNERS[0].avatar} />
                <AvatarFallback>SK</AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-black text-xs font-black px-4 py-1.5 rounded-full neon-glow">1ST</div>
            </div>
            <span className="font-black text-lg tracking-widest">{TOP_LEARNERS[0].name}</span>
          </div>
          
          {/* Rank 3 */}
          <div className="flex flex-col items-center space-y-3">
            <div className="relative">
              <Avatar className="w-20 h-20 border-4 border-orange-500/30 shadow-xl">
                <AvatarImage src={TOP_LEARNERS[2].avatar} />
                <AvatarFallback>AJ</AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-orange-500 text-white text-[10px] font-black px-3 py-1 rounded-full">3RD</div>
            </div>
            <span className="font-black text-xs tracking-widest">{TOP_LEARNERS[2].name}</span>
          </div>
        </div>
      </header>

      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-black tracking-widest uppercase">Top Builders</h2>
          <Badge variant="outline" className="border-primary text-primary font-black px-4 py-1 rounded-full">GLOBAL</Badge>
        </div>

        {[...TOP_LEARNERS, ...TOP_LEARNERS].map((learner, idx) => (
          <div key={idx} className="glass-card p-5 rounded-[2rem] flex items-center justify-between hover:border-primary/50 transition-all active:scale-95">
            <div className="flex items-center space-x-5">
              <span className="text-white/20 font-black text-xl w-6">{idx + 1}</span>
              <Avatar className="w-14 h-14 border-2 border-white/10">
                <AvatarImage src={learner.avatar} />
                <AvatarFallback>{learner.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-black tracking-tight">{learner.name}</h3>
                <div className="flex items-center text-[10px] font-black text-orange-500 uppercase tracking-widest">
                  <Flame size={12} className="mr-1 fill-orange-500" />
                  {learner.streak} DAY STREAK
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-black text-xl text-primary neon-text">{learner.points.toLocaleString()}</div>
              <div className="text-[9px] font-black uppercase text-white/40 tracking-widest">XP POINTS</div>
            </div>
          </div>
        ))}
      </div>
      <Navbar />
    </div>
  );
};

export default Leaderboard;