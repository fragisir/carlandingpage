'use client';

import { TrendingUp, Users, Award, Globe } from 'lucide-react';

const stats = [
  {
    icon: TrendingUp,
    value: '99.9%',
    label: 'System Uptime',
    description: 'Industry-leading reliability',
  },
  {
    icon: Users,
    value: '50K+',
    label: 'Global Owners',
    description: 'Trusted worldwide',
  },
  {
    icon: Award,
    value: '47',
    label: 'Safety Awards',
    description: 'Top-rated protection',
  },
  {
    icon: Globe,
    value: '85',
    label: 'Countries',
    description: 'Available globally',
  },
];

export function Stats() {
  return (
    <section className="relative py-32 px-4 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-3xl bg-gradient-to-br from-cyan-500/10 via-blue-600/10 to-purple-600/10 backdrop-blur-xl border border-cyan-500/20 p-12 md:p-16 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px]" />

          <div className="relative">
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Proven
                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"> Excellence</span>
              </h2>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
                Numbers that speak to our commitment to innovation and quality
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="text-center group"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>

                  <div className="text-5xl font-bold text-white mb-2 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-xl font-semibold text-white mb-2">{stat.label}</div>
                  <div className="text-gray-400 font-light">{stat.description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
