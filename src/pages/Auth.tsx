"use client";

import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Zap, ArrowRight, Loader2, AlertTriangle } from 'lucide-react';
import { showSuccess, showError } from '@/utils/toast';
import { supabase } from '@/lib/supabase';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!supabase) {
      showError("SYSTEM OFFLINE: Supabase integration required.");
      return;
    }

    setLoading(true);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        showSuccess("ACCESS GRANTED. WELCOME BACK.");
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        });
        if (error) throw error;
        showSuccess("ACCOUNT CREATED. CHECK YOUR EMAIL FOR VERIFICATION.");
      }
      navigate(from, { replace: true });
    } catch (error: any) {
      showError(error.message || "AUTHENTICATION FAILED.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    if (!supabase) {
      showError("SYSTEM OFFLINE: Supabase integration required.");
      return;
    }

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin + from
        }
      });
      if (error) throw error;
    } catch (error: any) {
      showError(error.message || "GOOGLE AUTH FAILED.");
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/20 rounded-full blur-[120px]" />
      </div>

      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full space-y-10 relative z-10">
        <div className="text-center space-y-4">
          <div className="inline-flex p-5 glass-card rounded-[2rem] text-primary mb-4 neon-glow">
            <Zap size={40} fill="currentColor" />
          </div>
          <h1 className="text-5xl font-black tracking-tighter leading-none">
            {isLogin ? "WELCOME" : "JOIN THE"} <br />
            <span className="text-primary neon-text">{isLogin ? "BACK" : "REVOLUTION"}</span>
          </h1>
          
          {!supabase && (
            <div className="mt-4 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-2xl flex items-center space-x-3 text-yellow-500">
              <AlertTriangle size={20} />
              <p className="text-[10px] font-black uppercase tracking-widest text-left">
                Integration Required: Please connect Supabase to enable authentication.
              </p>
            </div>
          )}

          <p className="text-white/40 font-black uppercase tracking-[0.2em] text-[10px]">
            {isLogin 
              ? "Continue your journey to financial freedom" 
              : "Start building practical skills for the new age"}
          </p>
        </div>

        <div className="space-y-4">
          <Button 
            variant="outline" 
            onClick={handleGoogleLogin}
            className="w-full h-16 rounded-2xl border-2 border-white/10 bg-white/5 flex items-center justify-center space-x-3 group hover:border-primary/50 transition-all"
          >
            <img src="https://www.svgrepo.com/show/355037/google.svg" className="w-6 h-6" alt="Google" />
            <span className="font-black tracking-tight">CONTINUE WITH GOOGLE</span>
          </Button>

          <div className="relative py-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-[10px] uppercase">
              <span className="bg-background px-4 text-white/20 font-black tracking-[0.3em]">OR ENCRYPTED EMAIL</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">IDENTIFIER</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="name@example.com" 
                  className="h-14 rounded-2xl bg-white/5 border-white/10 focus:border-primary transition-all" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">ACCESS KEY</Label>
                <Input 
                  id="password" 
                  type="password" 
                  className="h-14 rounded-2xl bg-white/5 border-white/10 focus:border-primary transition-all" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
              </div>
            </div>
            <Button 
              type="submit" 
              disabled={loading}
              className="w-full h-16 rounded-2xl font-black text-xl neon-glow bg-primary hover:bg-primary/90 transition-all active:scale-95"
            >
              {loading ? <Loader2 className="animate-spin" /> : (
                <>
                  {isLogin ? "INITIALIZE ACCESS" : "CREATE IDENTITY"}
                  <ArrowRight className="ml-2" size={20} />
                </>
              )}
            </Button>
          </form>
        </div>

        <p className="text-center text-[10px] font-black uppercase tracking-widest text-white/40">
          {isLogin ? "NEW TO THE ELITE?" : "ALREADY A MEMBER?"}{" "}
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-primary hover:underline ml-1"
          >
            {isLogin ? "REGISTER NOW" : "LOGIN HERE"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Auth;