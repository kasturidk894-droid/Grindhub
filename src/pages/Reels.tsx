"use client";

import React from 'react';
import ReelCard from '@/components/reels/ReelCard';
import Navbar from '@/components/layout/Navbar';
import { Reel } from '@/types';

const MOCK_REELS: Reel[] = [
  {
    id: '1',
    videoUrl: 'https://www.youtube.com/watch?v=mS68A9H1V9k',
    thumbnail: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=800&q=80',
    creator: 'NavalQuotes',
    title: 'The Psychology of Money',
    description: 'Stop trading time for money. Learn how to build wealth through leverage and specific knowledge.',
    courseId: 'wealth-101',
    category: 'finance'
  },
  {
    id: '2',
    videoUrl: 'https://www.youtube.com/watch?v=PaCmpygFfXo',
    thumbnail: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80',
    creator: 'AndrejKarpathy',
    title: 'Building Neural Networks',
    description: 'A deep dive into how neural networks actually work under the hood. No fluff, just code.',
    courseId: 'ai-karpathy',
    category: 'tech'
  },
  {
    id: '3',
    videoUrl: 'https://www.youtube.com/watch?v=8mAITcNt730',
    thumbnail: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80',
    creator: 'HarvardCS50',
    title: 'The Art of Programming',
    description: 'Introduction to the intellectual enterprises of computer science and the art of programming.',
    courseId: 'cs50-intro',
    category: 'tech'
  },
  {
    id: '4',
    videoUrl: 'https://www.youtube.com/watch?v=fNk_zzaMoSs',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
    creator: '3Blue1Brown',
    title: 'Visualizing Linear Algebra',
    description: 'The geometric meaning of vectors and matrices. Essential for AI and graphics.',
    courseId: 'math-linear-algebra',
    category: 'mindset'
  }
];

const Reels = () => {
  return (
    <div className="h-screen w-full bg-black overflow-y-scroll snap-y snap-mandatory hide-scrollbar">
      {MOCK_REELS.map((reel, index) => (
        <ReelCard key={reel.id} reel={reel} isActive={index === 0} />
      ))}
      <Navbar />
    </div>
  );
};

export default Reels;