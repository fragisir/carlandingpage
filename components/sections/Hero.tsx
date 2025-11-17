'use client';

import { Button } from '@/components/ui/button';
import { ChevronRight, Zap, Gauge } from 'lucide-react';
import { useEffect, useState } from 'react';

export function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative h-screen overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black" />

      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600 rounded-full blur-[120px]" />
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.1),transparent_50%)]" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4">
        <div
          className="mb-8 transform transition-transform duration-300"
          style={{ transform: `translateY(${scrollY * 0.5}px)` }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-cyan-500/20 mb-6">
            <Zap className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-cyan-400 font-light tracking-wider">INTRODUCING GENESIS X1</span>
          </div>

          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-white text-center mb-6 tracking-tight">
            The Future
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
              Drives Itself
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-400 text-center max-w-2xl mx-auto font-light leading-relaxed">
            Experience the next evolution in autonomous luxury.
            <br />Zero emissions. Infinite possibilities.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <Button
            size="lg"
            className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold px-8 py-6 text-lg rounded-full shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all hover:shadow-[0_0_40px_rgba(6,182,212,0.7)] group"
          >
            Reserve Now
            <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-cyan-500/30 bg-white/5 backdrop-blur-xl text-white hover:bg-cyan-500/10 px-8 py-6 text-lg rounded-full group"
          >
            Explore Features
            <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-7xl"
          style={{ transform: `translate(-50%, ${scrollY * 0.3}px)` }}
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/20 to-transparent blur-3xl" />
            <img
              src="https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=1920"
              alt="Genesis X1 Electric Car"
              className="w-full h-auto object-contain drop-shadow-[0_0_60px_rgba(6,182,212,0.4)]"
            />
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-12">
          <div className="text-center">
            <div className="flex items-center gap-2 text-3xl font-bold text-cyan-400 mb-1">
              <Gauge className="w-6 h-6" />
              2.1s
            </div>
            <div className="text-sm text-gray-500 font-light">0-60 MPH</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-cyan-400 mb-1">520mi</div>
            <div className="text-sm text-gray-500 font-light">Range</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-cyan-400 mb-1">1020hp</div>
            <div className="text-sm text-gray-500 font-light">Peak Power</div>
          </div>
        </div>
      </div>
    </section>
  );
}
