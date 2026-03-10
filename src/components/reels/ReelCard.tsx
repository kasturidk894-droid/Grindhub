"use client";

import React, { useState } from 'react';
import { Play, Pause, BookOpen, Share2, Heart, Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Reel } from '@/types';

interface ReelCardProps {
  reel: Reel;
  isActive: boolean;
}

const ReelCard = ({ reel, isActive }: ReelCardProps) => {
  const [isMuted, setIsMuted] = useState(true);

  // Extract YouTube ID if available, otherwise use placeholder
  let videoId = reel.videoUrl.includes('v=') ? reel.videoUrl.split('v=')[1] : 'dQw4w9WgXcQ';
  
  // Basic validation: YouTube IDs are typically 11 characters of alphanumeric, underscores, or hyphens
  const isValidId = /^[a-zA-Z0-9_-]{11}$/.test(videoId);
  if (!isValidId) {
    videoId = 'dQw4w9WgXcQ'; // Fallback to a safe default if invalid
  }

  return (
    <div className="relative h-full w-full bg-black flex items-center justify-center overflow-hidden snap-start">
      {/* Video Embed */}
      <div className="absolute inset-0 w-full h-full">
        {isActive ? (
          <iframe
            className="w-full h-full pointer-events-none"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=${isMuted ? 1 : 0}&controls=0&loop=1&playlist=${videoId}&modestbranding=1&rel=0`}
            title={reel.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"
          />
        ) : (
          <img 
            src={reel.thumbnail} 
            alt={reel.title} 
            className="w-full h-full object-cover opacity-50"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/80" />
      </div>

      {/* Controls */}
      <button 
        onClick={() => setIsMuted(!isMuted)}
        className="absolute top-6 right-6 p-3 bg-black/20 backdrop-blur-md rounded-full text-white z-10"
      >
        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </button>

      {/* Content Overlay */}
      <div className="absolute bottom-20 left-0 right-0 p-6 text-white z-10">
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center font-bold border-2 border-white overflow-hidden">
            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${reel.creator}`} alt={reel.creator} />
          </div>
          <span className="font-semibold text-lg">@{reel.creator}</span>
          <span className="bg-primary/20 backdrop-blur-md px-2 py-0.5 rounded text-xs border border-primary/30">
            {reel.category}
          </span>
        </div>
        <h3 className="text-xl font-bold mb-2">{reel.title}</h3>
        <p className="text-sm text-gray-300 line-clamp-2 mb-6">
          {reel.description}
        </p>

        <div className="flex items-center space-x-4">
          <Button asChild className="flex-1 bg-primary hover:bg-primary/90 text-white font-bold py-6 rounded-xl">
            <Link to={`/course/${reel.courseId}`}>
              <BookOpen className="mr-2 h-5 w-5" />
              Take the full course
            </Link>
          </Button>
          <button className="p-3 bg-white/10 backdrop-blur-md rounded-xl hover:bg-white/20 transition-colors">
            <Heart className="h-6 w-6" />
          </button>
          <button className="p-3 bg-white/10 backdrop-blur-md rounded-xl hover:bg-white/20 transition-colors">
            <Share2 className="h-6 w-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReelCard;