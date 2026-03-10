"use client";

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Clock, Star, Zap } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

export const ALL_COURSES = [
  {
    id: 'ai-karpathy',
    title: 'Neural Networks: Zero to Hero',
    mentor: 'Andrej Karpathy',
    mentorHandle: 'karpathy',
    category: 'Tech',
    duration: '20h',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&q=80'
  },
  {
    id: 'cs50-intro',
    title: 'CS50: Intro to Computer Science',
    mentor: 'David J. Malan',
    mentorHandle: 'davidjmalan',
    category: 'Tech',
    duration: '25h',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&q=80'
  },
  {
    id: 'math-linear-algebra',
    title: 'Essence of Linear Algebra',
    mentor: '3Blue1Brown',
    mentorHandle: '3blue1brown',
    category: 'Mindset',
    duration: '5h',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&q=80'
  },
  {
    id: 'wealth-101',
    title: 'The Psychology of Money',
    mentor: 'Naval Ravikant',
    mentorHandle: 'naval',
    category: 'Finance',
    duration: '2.5h',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=400&q=80'
  },
  {
    id: 'saas-fast',
    title: 'Build a SaaS in 24 Hours',
    mentor: 'SaaSBuilder',
    mentorHandle: 'saasbuilder',
    category: 'Business',
    duration: '4h',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&q=80'
  }
];

const Courses = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredCourses = ALL_COURSES.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.mentor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || course.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background pb-32">
      <header className="p-6 pt-12">
        <div className="flex items-center space-x-2 mb-2">
          <Zap className="text-primary fill-primary" size={16} />
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Master Intel Repository</span>
        </div>
        <h1 className="text-4xl font-black tracking-tighter mb-6">MISSION <br /><span className="text-primary neon-text">CATALOG</span></h1>
        
        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={20} />
          <Input 
            placeholder="Search masters or skills..." 
            className="pl-12 h-14 rounded-2xl bg-white/5 border-white/10 focus:border-primary transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex space-x-3 overflow-x-auto pb-4 hide-scrollbar">
          {['All', 'Tech', 'Business', 'Finance', 'Mindset'].map((cat) => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                activeCategory === cat 
                  ? 'bg-primary text-white neon-glow' 
                  : 'bg-white/5 text-white/40 border border-white/10 hover:border-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      <div className="px-6 grid gap-6">
        {filteredCourses.map((course) => (
          <Link key={course.id} to={`/course/${course.id}`} className="group">
            <div className="glass-card rounded-[2.5rem] overflow-hidden hover:border-primary/50 transition-all">
              <div className="relative h-48">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full flex items-center border border-white/10">
                  <Star size={12} className="mr-1 fill-yellow-400 text-yellow-400" />
                  <span className="text-[10px] font-black">{course.rating}</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                  <Badge variant="outline" className="text-[9px] font-black uppercase tracking-widest border-primary/30 text-primary">
                    {course.category}
                  </Badge>
                  <div className="flex items-center text-white/40 text-[10px] font-black">
                    <Clock size={12} className="mr-1" />
                    {course.duration}
                  </div>
                </div>
                <h3 className="text-xl font-black tracking-tight mb-1 group-hover:text-primary transition-colors">{course.title}</h3>
                <p className="text-sm text-white/40 font-medium">with {course.mentor}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
      <Navbar />
    </div>
  );
};

export default Courses;