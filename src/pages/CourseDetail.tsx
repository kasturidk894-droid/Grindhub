"use client";

import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Play, CheckCircle2, Award, Circle, Zap, Target, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/layout/Navbar';
import { showSuccess } from '@/utils/toast';
import { Progress } from '@/components/ui/progress';

const MOCK_COURSE_DATA: Record<string, any> = {
  'ai-karpathy': {
    title: "NEURAL NETWORKS: ZERO TO HERO",
    mentor: "Andrej Karpathy",
    description: "The gold standard for learning AI. Build neural networks from scratch, understanding every single line of code.",
    lessons: [
      { id: 'k1', title: 'THE SPELLED-OUT BACKPROP', duration: '2:25:00', videoId: 'VMj-3S1tku0', task: 'Implement the Value class and manual backpropagation.' },
      { id: 'k2', title: 'BUILDING MAKEMORE (PART 1)', duration: '1:56:00', videoId: 'PaCmpygFfXo', task: 'Build a bigram character-level language model.' },
      { id: 'k3', title: 'BUILDING MAKEMORE (PART 2)', duration: '1:30:00', videoId: 'TCH_1BHY58I', task: 'Implement the MLP architecture from the Bengio et al. paper.' }
    ]
  },
  'cs50-intro': {
    title: "CS50: INTRO TO COMPUTER SCIENCE",
    mentor: "David J. Malan",
    description: "Harvard's legendary introduction to the intellectual enterprises of computer science and the art of programming.",
    lessons: [
      { id: 'c1', title: 'WEEK 0 - SCRATCH', duration: '2:15:00', videoId: '8mAITcNt730', task: 'Create a project in Scratch with at least 3 sprites.' },
      { id: 'c2', title: 'WEEK 1 - C', duration: '2:20:00', videoId: 'yoH_9966ho8', task: 'Implement the Mario pyramid challenge in C.' },
      { id: 'c3', title: 'WEEK 2 - ARRAYS', duration: '2:10:00', videoId: 'v9mG06_H69M', task: 'Build a Caesar cipher program.' }
    ]
  },
  'math-linear-algebra': {
    title: "ESSENCE OF LINEAR ALGEBRA",
    mentor: "3Blue1Brown",
    description: "Visualizing the core concepts of linear algebra. Essential for anyone serious about AI and Graphics.",
    lessons: [
      { id: 'm1', title: 'VECTORS, WHAT ARE THEY?', duration: '10:00', videoId: 'fNk_zzaMoSs', task: 'Visualize a 2D vector addition on paper.' },
      { id: 'm2', title: 'LINEAR TRANSFORMATIONS', duration: '11:00', videoId: 'k7RM-ot2NWY', task: 'Calculate the matrix for a 90-degree rotation.' },
      { id: 'm3', title: 'DETERMINANTS', duration: '10:00', videoId: 'Ip3X9LOh2dk', task: 'Explain the geometric meaning of a zero determinant.' }
    ]
  },
  'wealth-101': {
    title: "THE PSYCHOLOGY OF MONEY",
    mentor: "Naval Ravikant",
    description: "A practical deep dive into building wealth without getting lucky.",
    lessons: [
      { id: 'w1', title: 'UNDERSTANDING LEVERAGE', duration: '12:45', videoId: 'mS68A9H1V9k', task: 'Identify 3 forms of leverage in your current life.' },
      { id: 'w2', title: 'SPECIFIC KNOWLEDGE', duration: '15:20', videoId: 'dQw4w9WgXcQ', task: 'Write down what you do that feels like play to you.' }
    ]
  }
};

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeLessonIdx, setActiveLessonIdx] = useState(0);
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);

  const course = MOCK_COURSE_DATA[id as string] || MOCK_COURSE_DATA['ai-karpathy'];
  const activeLesson = course.lessons[activeLessonIdx];

  // Basic validation for videoId
  const videoId = /^[a-zA-Z0-9_-]{11}$/.test(activeLesson.videoId) ? activeLesson.videoId : 'dQw4w9WgXcQ';

  const toggleTask = (taskId: string) => {
    if (completedTasks.includes(taskId)) {
      setCompletedTasks(completedTasks.filter(id => id !== taskId));
    } else {
      setCompletedTasks([...completedTasks, taskId]);
      showSuccess("MISSION OBJECTIVE COMPLETE.");
    }
  };

  const progress = (completedTasks.length / course.lessons.length) * 100;

  return (
    <div className="min-h-screen bg-background pb-32">
      <div className="sticky top-0 z-30 bg-background">
        <div className="relative aspect-video w-full bg-black overflow-hidden">
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=0&modestbranding=1&rel=0`}
            title={activeLesson.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"
          />
          <button 
            onClick={() => navigate(-1)}
            className="absolute top-4 left-4 p-2 glass-card rounded-full text-white z-40"
          >
            <ChevronLeft size={20} />
          </button>
        </div>
        
        <div className="p-6 border-b border-white/5">
          <div className="flex items-center space-x-2 mb-2">
            <div className="bg-primary px-2 py-0.5 rounded text-[8px] font-black tracking-widest text-white neon-glow">
              MASTER INTEL
            </div>
            <span className="text-white/40 text-[10px] font-black uppercase tracking-widest">Lesson {activeLessonIdx + 1} of {course.lessons.length}</span>
          </div>
          <h1 className="text-2xl font-black tracking-tighter text-white">{activeLesson.title}</h1>
        </div>
      </div>

      <div className="p-6 space-y-10">
        <section className="glass-card p-6 rounded-[2rem] relative overflow-hidden">
          <div className="flex justify-between items-end mb-4">
            <div>
              <h2 className="text-xs font-black text-white/40 uppercase tracking-widest mb-1">Mission Progress</h2>
              <div className="text-3xl font-black text-primary neon-text">{Math.round(progress)}%</div>
            </div>
            <Target className="text-primary/20" size={48} />
          </div>
          <Progress value={progress} className="h-3 bg-white/5" />
        </section>

        <section className="space-y-6">
          <h2 className="text-xl font-black tracking-tighter mb-4 flex items-center">
            <Zap size={20} className="mr-2 text-primary fill-primary" />
            MISSION OBJECTIVES
          </h2>
          <div className="space-y-4">
            {course.lessons.map((lesson: any, idx: number) => (
              <div 
                key={lesson.id} 
                onClick={() => setActiveLessonIdx(idx)}
                className={`glass-card p-5 rounded-[2rem] group transition-all cursor-pointer ${
                  activeLessonIdx === idx ? 'border-primary/50 bg-primary/5' : 'hover:border-white/20'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black border transition-colors ${
                      activeLessonIdx === idx ? 'bg-primary text-white border-primary' : 'bg-white/5 text-white/40 border-white/10'
                    }`}>
                      0{idx + 1}
                    </div>
                    <div>
                      <h3 className={`font-black tracking-tight text-lg ${activeLessonIdx === idx ? 'text-white' : 'text-white/60'}`}>
                        {lesson.title}
                      </h3>
                      <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{lesson.duration} • VIDEO INTEL</span>
                    </div>
                  </div>
                  {activeLessonIdx === idx ? (
                    <div className="p-2 text-primary animate-pulse">
                      <Play size={20} fill="currentColor" />
                    </div>
                  ) : (
                    <Lock size={18} className="text-white/10 mt-2" />
                  )}
                </div>
                
                {activeLessonIdx === idx && (
                  <div 
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleTask(lesson.id);
                    }}
                    className={`rounded-2xl p-4 border transition-all ${
                      completedTasks.includes(lesson.id) 
                        ? 'bg-primary/10 border-primary shadow-[0_0_15px_rgba(168,85,247,0.2)]' 
                        : 'bg-white/5 border-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <Award size={14} className={completedTasks.includes(lesson.id) ? 'text-primary' : 'text-white/40'} />
                        <span className={`text-[9px] font-black uppercase tracking-[0.2em] ${
                          completedTasks.includes(lesson.id) ? 'text-primary' : 'text-white/40'
                        }`}>
                          PRACTICAL TASK
                        </span>
                      </div>
                      {completedTasks.includes(lesson.id) ? (
                        <CheckCircle2 size={18} className="text-primary neon-text" />
                      ) : (
                        <Circle size={18} className="text-white/20" />
                      )}
                    </div>
                    <p className={`text-sm font-bold leading-tight ${completedTasks.includes(lesson.id) ? 'text-white/40 line-through' : 'text-white'}`}>
                      {lesson.task}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        <Button className="w-full h-16 rounded-2xl text-xl font-black neon-glow bg-primary hover:bg-primary/90 transition-all active:scale-95">
          {completedTasks.length === course.lessons.length ? "MISSION COMPLETE" : "CONTINUE MISSION"}
        </Button>
      </div>
      <Navbar />
    </div>
  );
};

export default CourseDetail;