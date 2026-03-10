"use client";

import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ChevronLeft, Verified, Users, BookOpen, Star, Twitter, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/layout/Navbar';
import { Badge } from '@/components/ui/badge';

const MentorProfile = () => {
  const { handle } = useParams();
  const navigate = useNavigate();

  // Mock data
  const mentor = {
    name: "Naval Ravikant",
    handle: "naval",
    bio: "Entrepreneur and investor. Co-founder of AngelList. Author of The Almanack of Naval Ravikant. Focuses on wealth, health, and happiness through practical wisdom.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=naval",
    followers: "2.4M",
    coursesCount: 5,
    rating: 4.9,
    courses: [
      { id: 'wealth-101', title: 'The Psychology of Money', category: 'Finance', duration: '2.5h', rating: 4.9, image: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=400&q=80' },
      { id: 'happiness-1', title: 'The Art of Happiness', category: 'Mindset', duration: '3h', rating: 4.8, image: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=400&q=80' }
    ]
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="relative h-48 bg-gradient-to-r from-blue-600 to-indigo-600">
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 p-2 bg-black/20 backdrop-blur-md rounded-full text-white z-10"
        >
          <ChevronLeft size={24} />
        </button>
      </div>

      <div className="px-6 -mt-16 relative z-10">
        <div className="flex justify-between items-end mb-4">
          <div className="relative">
            <div className="w-32 h-32 rounded-[2.5rem] bg-background p-1 shadow-xl">
              <img src={mentor.avatar} className="w-full h-full rounded-[2.2rem] bg-muted border-4 border-background" alt={mentor.name} />
            </div>
            <div className="absolute bottom-2 right-2 bg-primary text-white p-1.5 rounded-full border-4 border-background">
              <Verified size={16} />
            </div>
          </div>
          <div className="flex space-x-2 pb-2">
            <Button variant="outline" size="icon" className="rounded-xl border-2">
              <Twitter size={20} />
            </Button>
            <Button variant="outline" size="icon" className="rounded-xl border-2">
              <Globe size={20} />
            </Button>
            <Button className="rounded-xl font-bold px-6">Follow</Button>
          </div>
        </div>

        <div className="mb-6">
          <h1 className="text-3xl font-black flex items-center">
            {mentor.name}
          </h1>
          <p className="text-muted-foreground font-medium">@{mentor.handle}</p>
        </div>

        <p className="text-muted-foreground leading-relaxed mb-6">
          {mentor.bio}
        </p>

        <div className="flex space-x-6 mb-8">
          <div className="flex flex-col">
            <span className="text-xl font-black">{mentor.followers}</span>
            <span className="text-[10px] font-bold uppercase text-muted-foreground">Followers</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black">{mentor.coursesCount}</span>
            <span className="text-[10px] font-bold uppercase text-muted-foreground">Courses</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black">{mentor.rating}</span>
            <span className="text-[10px] font-bold uppercase text-muted-foreground">Avg Rating</span>
          </div>
        </div>

        <h2 className="text-xl font-bold mb-4">Practical Courses</h2>
        <div className="grid gap-4">
          {mentor.courses.map((course) => (
            <Link key={course.id} to={`/course/${course.id}`} className="bg-card border border-border p-4 rounded-3xl flex space-x-4 hover:border-primary/50 transition-all group">
              <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                <img src={course.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={course.title} />
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <Badge variant="outline" className="w-fit text-[10px] uppercase font-bold mb-1 border-primary/30 text-primary">
                  {course.category}
                </Badge>
                <h3 className="font-bold text-lg leading-tight mb-1">{course.title}</h3>
                <div className="flex items-center text-xs text-muted-foreground">
                  <Star size={12} className="mr-1 fill-yellow-400 text-yellow-400" />
                  {course.rating} • {course.duration}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <Navbar />
    </div>
  );
};

export default MentorProfile;