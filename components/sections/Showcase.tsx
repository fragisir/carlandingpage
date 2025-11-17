'use client';

import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const views = [
  {
    title: 'Exterior Design',
    image: 'https://images.pexels.com/photos/3752169/pexels-photo-3752169.jpeg?auto=compress&cs=tinysrgb&w=1920',
    description: 'Sculptural aerodynamics meets luxury aesthetics',
  },
  {
    title: 'Interior Cabin',
    image: 'https://images.pexels.com/photos/7144176/pexels-photo-7144176.jpeg?auto=compress&cs=tinysrgb&w=1920',
    description: 'Minimalist cockpit with holographic displays',
  },
  {
    title: 'Night Vision',
    image: 'https://images.pexels.com/photos/3862145/pexels-photo-3862145.jpeg?auto=compress&cs=tinysrgb&w=1920',
    description: 'Advanced lighting system for every journey',
  },
];

export function Showcase() {
  const [activeView, setActiveView] = useState(0);

  return (
    <section className="relative py-32 px-4 bg-gradient-to-b from-black via-gray-950 to-black overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Every Angle
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"> Perfected</span>
          </h2>
        </div>

        <div className="relative">
          <div className="relative rounded-3xl overflow-hidden border border-cyan-500/20 shadow-[0_0_60px_rgba(6,182,212,0.2)]">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
            <img
              src={views[activeView].image}
              alt={views[activeView].title}
              className="w-full h-[600px] object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
              <h3 className="text-3xl font-bold text-white mb-2">{views[activeView].title}</h3>
              <p className="text-gray-300 text-lg font-light">{views[activeView].description}</p>
            </div>
          </div>

          <div className="flex gap-4 mt-8 justify-center">
            {views.map((view, index) => (
              <button
                key={index}
                onClick={() => setActiveView(index)}
                className={`px-6 py-3 rounded-full transition-all duration-300 ${
                  activeView === index
                    ? 'bg-cyan-500 text-black font-semibold shadow-[0_0_20px_rgba(6,182,212,0.5)]'
                    : 'bg-white/5 backdrop-blur-xl text-gray-400 border border-white/10 hover:border-cyan-500/50'
                }`}
              >
                {view.title}
              </button>
            ))}
          </div>

          <div className="flex justify-center mt-12">
            <Button
              size="lg"
              className="bg-white/5 backdrop-blur-xl border-2 border-cyan-500/30 text-white hover:bg-cyan-500/10 px-8 py-6 text-lg rounded-full group"
            >
              View 360° Tour
              <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
