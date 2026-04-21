import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

export const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({ h: 3, m: 45, s: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { h, m, s } = prev;
        if (s > 0) s--;
        else if (m > 0) { s = 59; m--; }
        else if (h > 0) { s = 59; m = 59; h--; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center justify-center gap-2 bg-rose-50/50 backdrop-blur-sm text-zinc-600 py-2 px-5 rounded-full text-sm font-semibold border border-rose-100 mb-8 inline-flex shadow-sm">
      <Clock className="w-4 h-4 animate-pulse text-rose-500" />
      <span>Batas waktu pemesanan hari ini:</span>
      <span className="font-mono bg-white px-2 py-1 rounded-md text-rose-600 shadow-sm border border-rose-100/50 font-bold tracking-tight">
        {String(timeLeft.h).padStart(2, '0')}:{String(timeLeft.m).padStart(2, '0')}:{String(timeLeft.s).padStart(2, '0')}
      </span>
    </div>
  );
};

