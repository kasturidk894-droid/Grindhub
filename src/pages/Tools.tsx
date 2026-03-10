"use client";

import React from 'react';
import { Link } from 'react-router-dom';
import { Wrench, Cpu, Globe, Code, Layout, Zap, ExternalLink } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const TOOLS = [
  {
    name: 'ChatGPT / Claude',
    category: 'AI Assistant',
    description: 'Your 24/7 mentor for coding, writing, and brainstorming business ideas.',
    icon: Cpu,
    link: 'https://chat.openai.com',
    isFree: true
  },
  {
    name: 'Vercel / Netlify',
    category: 'Hosting',
    description: 'Publish your websites and apps to the world for free in seconds.',
    icon: Globe,
    link: 'https://vercel.com',
    isFree: true
  },
  {
    name: 'Cursor / VS Code',
    category: 'Development',
    description: 'The best tools to write code, now powered by AI to help you build faster.',
    icon: Code,
    link: 'https://cursor.sh',
    isFree: true
  },
  {
    name: 'Figma',
    category: 'Design',
    description: 'Professional design tool to prototype your startup ideas before building.',
    icon: Layout,
    link: 'https://figma.com',
    isFree: true
  },
  {
    name: 'Supabase',
    category: 'Backend',
    description: 'The open-source Firebase alternative. Database, Auth, and Storage for free.',
    icon: Zap,
    link: 'https://supabase.com',
    isFree: true
  }
];

const Tools = () => {
  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="p-6 pt-12 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="flex items-center space-x-2 mb-2">
          <Wrench className="text-primary" size={20} />
          <span className="text-xs font-bold uppercase tracking-widest text-primary">Resource Treasure</span>
        </div>
        <h1 className="text-3xl font-black mb-2">Free Build Tools</h1>
        <p className="text-muted-foreground">Everything you need to build a $1M startup with $0 expenditure.</p>
      </header>

      <div className="px-6 space-y-4">
        {TOOLS.map((tool) => (
          <div key={tool.name} className="bg-card border border-border p-5 rounded-3xl hover:border-primary/50 transition-all group">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                <tool.icon size={24} />
              </div>
              <Badge variant="secondary" className="bg-green-500/10 text-green-600 border-green-500/20">
                FREE
              </Badge>
            </div>
            <h3 className="text-xl font-bold mb-1">{tool.name}</h3>
            <p className="text-sm text-muted-foreground mb-4">{tool.description}</p>
            <Button asChild variant="outline" className="w-full rounded-xl border-2 group-hover:bg-primary group-hover:text-white transition-colors">
              <a href={tool.link} target="_blank" rel="noopener noreferrer">
                Access Tool <ExternalLink size={14} className="ml-2" />
              </a>
            </Button>
          </div>
        ))}
      </div>
      <Navbar />
    </div>
  );
};

export default Tools;