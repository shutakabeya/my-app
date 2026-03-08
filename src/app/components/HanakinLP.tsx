'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { MapPin, ArrowRight } from 'lucide-react';

const FRIDAY_BG_IMAGE = 'https://images.unsplash.com/photo-1540959733332-e94e270b2d42?auto=format&fit=crop&q=80&w=2000';

export default function HanakinLP() {
  const [isFriday, setIsFriday] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [inviteCode, setInviteCode] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });
  const [userRevealedFriday, setUserRevealedFriday] = useState(false);
  const [sparkle, setSparkle] = useState<{ x: number; y: number } | null>(null);

  const showFridayStyle = isFriday || userRevealedFriday;

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);

      const day = now.getDay();
      const hour = now.getHours();

      const active = (day === 5 && hour >= 20) || (day === 6 && hour < 4);
      setIsFriday(active);

      let nextFriday = new Date(now);
      nextFriday.setDate(now.getDate() + ((5 - now.getDay() + 7) % 7));
      nextFriday.setHours(20, 0, 0, 0);
      if (now > nextFriday) {
        nextFriday.setDate(nextFriday.getDate() + 7);
      }

      const diff = nextFriday.getTime() - now.getTime();
      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        mins: Math.floor((diff / (1000 * 60)) % 60),
        secs: Math.floor((diff / 1000) % 60),
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (inviteCode.toUpperCase() === 'TOKYO2026') {
      setIsUnlocked(true);
    }
  };

  const handleRevealClick = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (userRevealedFriday) return;
    const isTouch = 'touches' in e;
    const x = isTouch ? (e as React.TouchEvent).touches[0]?.clientX ?? 0 : (e as React.MouseEvent).clientX;
    const y = isTouch ? (e as React.TouchEvent).touches[0]?.clientY ?? 0 : (e as React.MouseEvent).clientY;
    setSparkle({ x, y });
    setTimeout(() => {
      setUserRevealedFriday(true);
      setSparkle(null);
    }, 600);
  }, [userRevealedFriday]);

  const handleRevealTouchEnd = useCallback((e: React.TouchEvent) => {
    if (userRevealedFriday) return;
    const touch = e.changedTouches[0];
    if (touch) {
      setSparkle({ x: touch.clientX, y: touch.clientY });
      setTimeout(() => {
        setUserRevealedFriday(true);
        setSparkle(null);
      }, 600);
    }
  }, [userRevealedFriday]);

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center overflow-hidden transition-colors duration-1000 font-serif selection:bg-orange-500 selection:text-white
      ${showFridayStyle ? 'bg-[#1a0b2e]' : 'bg-black text-gray-500'}`}
    >
      {/* Background */}
      <div className="fixed inset-0 z-0 overflow-hidden">
        <div
          className={`absolute inset-0 bg-cover bg-center transition-transform duration-[20000ms] ease-linear scale-110
            ${showFridayStyle ? 'opacity-40 brightness-75 grayscale-0' : 'opacity-10 grayscale'}`}
          style={{
            backgroundImage: `url('${FRIDAY_BG_IMAGE}')`,
            transform: 'scale(1.2) translate(-2%, -2%)',
          }}
        />
        <div
          className={`absolute inset-0 bg-gradient-to-b from-[#1a0b2e]/60 via-transparent to-[#1a0b2e] z-10 ${showFridayStyle ? 'opacity-100' : 'opacity-40'}`}
        />
      </div>

      {!showFridayStyle && (
        <div
          className="fixed inset-0 z-20 pointer-events-none opacity-[0.08]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />
      )}

      {/* Sparkle overlay - クリック/タップ位置からキラッと拡散 */}
      {sparkle && (
        <div
          className="fixed inset-0 z-50 pointer-events-none sparkle-burst"
          style={{
            background: `radial-gradient(circle at ${sparkle.x}px ${sparkle.y}px, rgba(255,200,100,0.9) 0%, rgba(255,140,0,0.5) 20%, rgba(255,95,0,0.2) 40%, transparent 60%)`,
            transformOrigin: `${sparkle.x}px ${sparkle.y}px`,
          }}
        />
      )}

      <main className="relative z-30 flex flex-col items-center text-center px-6 w-full max-w-lg">
        {/* Hover/tap area: Friday preview only in this block until click */}
        <div
          className={`relative rounded-2xl overflow-hidden transition-all duration-500 group/main
            ${!showFridayStyle ? 'cursor-pointer' : ''}`}
          onClick={!userRevealedFriday ? handleRevealClick : undefined}
          onTouchEnd={!userRevealedFriday ? handleRevealTouchEnd : undefined}
          role={!userRevealedFriday ? 'button' : undefined}
          tabIndex={!userRevealedFriday ? 0 : undefined}
          onKeyDown={!userRevealedFriday ? (e) => { if (e.key === 'Enter' || e.key === ' ') handleRevealClick(e as unknown as React.MouseEvent); } : undefined}
        >
          {/* ホバー時だけこのエリアに金曜の背景を表示 */}
          {!showFridayStyle && (
            <div
              className="absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover/main:opacity-100 pointer-events-none"
              aria-hidden
            >
              <div
                className="absolute inset-0 bg-cover bg-center scale-110 -inset-[10%]"
                style={{
                  backgroundImage: `url('${FRIDAY_BG_IMAGE}')`,
                  filter: 'brightness(0.7)',
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#1a0b2e]/80 via-[#1a0b2e]/40 to-[#1a0b2e]/80" />
            </div>
          )}

          <div className="relative z-10 py-8 px-6 -mx-6">
            <h1
              className={`text-6xl md:text-8xl tracking-[0.2em] mb-4 transition-all duration-1000
              ${showFridayStyle ? 'text-white drop-shadow-[0_0_15px_rgba(255,95,0,0.6)]' : 'text-zinc-800 group-hover/main:text-white group-hover/main:drop-shadow-[0_0_15px_rgba(255,95,0,0.5)]'}`}
            >
              華金
            </h1>

        {!isUnlocked ? (
          <>
            <div className="mb-20">
              <p
                className={`text-xs tracking-[0.4em] uppercase mb-4 transition-colors duration-1000
                ${showFridayStyle ? 'text-orange-500 font-bold' : 'text-zinc-600 group-hover/main:text-orange-500'} group-hover/main:transition-colors`}
              >
                {isFriday ? 'Open Now' : 'Closed'}
              </p>

              {!isFriday && (
                <div className="flex space-x-4 text-zinc-700 font-mono text-sm tracking-widest justify-center group-hover/main:text-zinc-500">
                  <span>{String(countdown.days).padStart(2, '0')}d</span>
                  <span>{String(countdown.hours).padStart(2, '0')}h</span>
                  <span>{String(countdown.mins).padStart(2, '0')}m</span>
                  <span>{String(countdown.secs).padStart(2, '0')}s</span>
                </div>
              )}
            </div>

            <form
              onSubmit={handleUnlock}
              className={`w-full transition-opacity duration-1000 ${isFriday ? 'opacity-100' : 'opacity-40 pointer-events-none'} group-hover/main:opacity-90`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative group">
                <input
                  type="text"
                  placeholder="Invitation Code"
                  value={inviteCode}
                  onChange={(e) => setInviteCode(e.target.value)}
                  disabled={!isFriday}
                  className="w-full bg-transparent border-b border-zinc-800 py-4 text-center text-white placeholder:text-zinc-700 focus:outline-none focus:border-orange-500 transition-colors tracking-widest font-sans"
                />
                <button
                  type="submit"
                  className={`mt-12 group flex items-center justify-center mx-auto space-x-2 transition-all duration-500
                    ${isFriday ? 'text-orange-500 hover:text-orange-400 cursor-pointer' : 'text-zinc-800 cursor-not-allowed'}`}
                >
                  <span className="text-xs tracking-[0.5em] uppercase pl-2">Unlock</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="animate-in fade-in zoom-in duration-1000 text-white">
            <p className="text-sm tracking-[0.4em] text-orange-500 mb-8">Confirmed.</p>
            <div className="aspect-[4/3] w-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-8 relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover opacity-60 grayscale group-hover:grayscale-0 transition-all duration-700"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1513530534585-c7b1394c6d51?auto=format&fit=crop&q=80&w=800')`,
                }}
              />
              <div className="relative z-10 flex flex-col items-center">
                <MapPin className="text-orange-500 mb-2 animate-bounce" />
                <span className="text-xs tracking-widest">AZABU-DAI HILLS / 22:30</span>
              </div>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed tracking-widest italic">
              「画面を閉じて、街へ。」
            </p>
          </div>
        )}
          </div>
        </div>
        {/* フッターはクリックでリビールしない */}
        <div className="mt-24">
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSckoni9jOKndOW8Zd0X2f2inEN2fezwbyuFiFjoiXT87TkoNQ/viewform?usp=publish-editor"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] tracking-[0.3em] text-zinc-800 hover:text-zinc-600 transition-colors uppercase"
          >
            Join the Waitlist
          </a>
        </div>
      </main>
    </div>
  );
}
