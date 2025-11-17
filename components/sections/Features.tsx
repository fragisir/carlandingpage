'use client';

import { Brain, Shield, Zap, Wind } from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'Neural Autopilot',
    description: 'Advanced AI-driven autonomous system with real-time learning capabilities',
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    icon: Zap,
    title: 'Quantum Battery',
    description: 'Revolutionary solid-state battery technology for unprecedented range',
    gradient: 'from-blue-600 to-purple-600',
  },
  {
    icon: Shield,
    title: 'Adaptive Defense',
    description: 'Multi-layer safety system with predictive collision avoidance',
    gradient: 'from-purple-600 to-pink-600',
  },
  {
    icon: Wind,
    title: 'Aero Dynamics',
    description: 'Adaptive aerodynamics with 0.19 drag coefficient for maximum efficiency',
    gradient: 'from-pink-600 to-cyan-500',
  },
];

export function Features() {
  return (
    <section className="relative py-32 px-4 bg-black">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Engineered for
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"> Tomorrow</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
            Every component designed to redefine what's possible in electric performance
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-3xl bg-gradient-to-b from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-[0_0_40px_rgba(6,182,212,0.3)]"
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-500/0 to-blue-600/0 group-hover:from-cyan-500/10 group-hover:to-blue-600/10 transition-all duration-500" />

              <div className="relative">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} p-3 mb-6 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                  <feature.icon className="w-full h-full text-white" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 font-light leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
