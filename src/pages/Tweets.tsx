"use client";

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import { MessageCircle, Heart, Repeat2, Share, Verified, Zap, ShieldCheck } from 'lucide-react';

const MOCK_TWEETS = [
  {
    id: '1',
    author: 'NAVAL',
    handle: 'naval',
    content: 'Specific knowledge is found by pursuing your genuine curiosity and passion rather than whatever is hot right now.',
    timestamp: '2H',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=naval'
  },
  {
    id: '2',
    author: 'PAUL GRAHAM',
    handle: 'paulg',
    content: 'The best way to learn is to build something. Don\'t read about it, do it. Practicality beats theory every single time.',
    timestamp: '5H',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=pg'
  },
  {
    id: '3',
    author: 'ALEX HORMOZI',
    handle: 'AlexHormozi',
    content: 'You don’t become confident by shouting affirmations in the mirror. You become confident by having a stack of undeniable proof that you are who you say you are.',
    timestamp: '1H',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=hormozi'
  },
  {
    id: '4',
    author: 'SAM ALTMAN',
    handle: 'sama',
    content: 'The most successful people I know are the ones who just keep going. Persistence is the ultimate competitive advantage in the age of AI.',
    timestamp: '12H',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sama'
  }
];

const Tweets = () => {
  return (
    <div className="min-h-screen bg-background pb-32">
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-white/10 p-6 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary border border-primary/30">
            <Zap size={20} fill="currentColor" />
          </div>
          <h1 className="text-2xl font-black tracking-tighter">SECRET <span className="text-primary neon-text">INTEL</span></h1>
        </div>
        <ShieldCheck size={24} className="text-white/20" />
      </header>

      <div className="divide-y divide-white/5">
        {MOCK_TWEETS.map((tweet) => (
          <div key={tweet.id} className="p-6 hover:bg-white/[0.02] transition-colors group">
            <div className="flex space-x-4">
              <div className="relative">
                <img src={tweet.avatar} className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10" alt={tweet.author} />
                <div className="absolute -bottom-1 -right-1 bg-primary rounded-full p-0.5 border-2 border-background">
                  <Verified size={12} className="text-white" />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center space-x-1">
                    <span className="font-black tracking-tight text-white">{tweet.author}</span>
                    <span className="text-white/40 text-[10px] font-black uppercase tracking-widest">@{tweet.handle}</span>
                  </div>
                  <span className="text-white/20 text-[10px] font-black">{tweet.timestamp}</span>
                </div>
                <p className="text-[15px] font-medium leading-relaxed text-white/90">
                  {tweet.content}
                </p>
                <div className="flex justify-between mt-6 text-white/40 max-w-xs">
                  <button className="flex items-center space-x-2 hover:text-primary transition-colors">
                    <MessageCircle size={18} />
                    <span className="text-[10px] font-black">24</span>
                  </button>
                  <button className="flex items-center space-x-2 hover:text-emerald-500 transition-colors">
                    <Repeat2 size={18} />
                    <span className="text-[10px] font-black">12</span>
                  </button>
                  <button className="flex items-center space-x-2 hover:text-red-500 transition-colors">
                    <Heart size={18} />
                    <span className="text-[10px] font-black">156</span>
                  </button>
                  <button className="flex items-center space-x-2 hover:text-primary transition-colors">
                    <Share size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Navbar />
    </div>
  );
};

export default Tweets;