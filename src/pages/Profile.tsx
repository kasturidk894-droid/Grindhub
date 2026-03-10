"use client";

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, Award, Clock, BookOpen, LogOut, ChevronRight, Zap, Shield, Flame } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth } from '@/contexts/AuthContext';
import { showSuccess } from '@/utils/toast';

const Profile = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    showSuccess("MISSION ABORTED. SIGNED OUT.");
    navigate('/auth');
  };

  const stats = [
    { label: 'COURSES', value: '04', icon: BookOpen, color: 'text-blue-500' },
    { label: 'SKILLS', value: '12', icon: Award, color: 'text-primary' },
    { label: 'HOURS', value: '24', icon: Clock, color: 'text-emerald-500' },
  ];

  const activeCourses = [
    { title: 'PSYCHOLOGY OF MONEY', progress: 65, mentor: 'NAVAL' },
    { title: 'SAAS IN 24 HOURS', progress: 30, mentor: 'SAASBUILDER' },
  ];

  return (
    <div className="min-h-screen bg-background pb-32">
      <div className="p-6 pt-16">
        <div className="flex justify-between items-start mb-10">
          <div className="flex items-center space-x-5">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-[2rem] blur opacity-50"></div>
              <Avatar className="w-24 h-24 rounded-[1.8rem] border-4 border-background relative z-10">
                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.email}`} />
                <AvatarFallback>{user?.email?.substring(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-2 -right-2 bg-primary text-white p-2 rounded-xl border-4 border-background z-20 shadow-xl">
                <Shield size={16} fill="currentColor" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tighter truncate max-w-[200px]">
                {user?.email?.split('@')[0].toUpperCase()}
              </h1>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-black text-primary uppercase tracking-widest">Level 12 Builder</span>
                <div className="w-1 h-1 bg-white/20 rounded-full" />
                <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Elite Tier</span>
              </div>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="glass-card rounded-2xl w-12 h-12">
            <Settings size={24} />
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-10">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-card p-5 rounded-[2rem] text-center group hover:border-primary/50 transition-all">
              <stat.icon size={20} className={`${stat.color} mx-auto mb-3`} />
              <div className="text-2xl font-black tracking-tighter mb-1">{stat.value}</div>
              <div className="text-[8px] font-black uppercase text-white/40 tracking-[0.2em]">{stat.label}</div>
            </div>
          ))}
        </div>

        <section className="mb-10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-black tracking-tighter flex items-center">
              <Flame size={20} className="mr-2 text-orange-500 fill-orange-500" />
              ACTIVE MISSIONS
            </h2>
            <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">2 IN PROGRESS</span>
          </div>
          <div className="space-y-4">
            {activeCourses.map((course) => (
              <div key={course.title} className="glass-card p-6 rounded-[2rem] group hover:border-primary/50 transition-all">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h3 className="font-black tracking-tight text-lg">{course.title}</h3>
                    <p className="text-[10px] font-black text-primary uppercase tracking-widest">WITH {course.mentor}</p>
                  </div>
                  <div className="text-xl font-black text-primary neon-text">{course.progress}%</div>
                </div>
                <Progress value={course.progress} className="h-2 bg-white/5" />
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <Button variant="outline" className="w-full justify-between h-16 rounded-2xl border-2 border-white/10 bg-white/5 px-6 group hover:border-primary/50 transition-all">
            <span className="font-black tracking-tight">MY CERTIFICATES</span>
            <ChevronRight size={20} className="text-white/40 group-hover:text-primary transition-colors" />
          </Button>
          <Button 
            variant="outline" 
            onClick={handleSignOut}
            className="w-full justify-between h-16 rounded-2xl border-2 border-white/10 bg-white/5 px-6 text-red-500 hover:bg-red-500/10 hover:border-red-500/50 transition-all"
          >
            <span className="font-black tracking-tight">ABORT MISSION (SIGN OUT)</span>
            <LogOut size={20} />
          </Button>
        </section>
      </div>
      <Navbar />
    </div>
  );
};

export default Profile;