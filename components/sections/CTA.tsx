'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ChevronRight, Mail } from 'lucide-react';
import { useState } from 'react';

export function CTA() {
  const [email, setEmail] = useState('');

  return (
    <section className="relative py-32 px-4 bg-gradient-to-b from-black via-gray-950 to-black overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/20 rounded-full blur-[150px]" />
      </div>

      <div className="relative max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-cyan-500/20 mb-8">
          <Mail className="w-4 h-4 text-cyan-400" />
          <span className="text-sm text-cyan-400 font-light tracking-wider">RESERVATION OPENING SOON</span>
        </div>

        <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Be the First to
          <br />
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
            Drive the Future
          </span>
        </h2>

        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
          Join the waitlist for exclusive early access, special pricing, and the opportunity to customize your Genesis X1
        </p>

        <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto mb-12">
          <div className="flex-1">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-14 px-6 rounded-full bg-white/5 backdrop-blur-xl border-2 border-cyan-500/30 text-white placeholder:text-gray-500 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/20"
            />
          </div>
          <Button
            size="lg"
            className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold px-8 h-14 rounded-full shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all hover:shadow-[0_0_40px_rgba(6,182,212,0.7)] group"
          >
            Reserve Now
            <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-cyan-500" />
            <span>Fully Refundable</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-cyan-500" />
            <span>$1,000 Deposit</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-cyan-500" />
            <span>Priority Delivery</span>
          </div>
        </div>
      </div>

      <footer className="relative mt-32 pt-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <h3 className="text-white font-bold text-lg mb-4">Genesis X1</h3>
              <p className="text-gray-500 text-sm font-light">
                Redefining electric luxury through innovation and design excellence.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Vehicles</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors">X1 Sedan</a></li>
                <li><a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors">X1 Sport</a></li>
                <li><a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors">X1 SUV</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors">About Us</a></li>
                <li><a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors">Careers</a></li>
                <li><a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors">Press</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors">Contact</a></li>
                <li><a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors">FAQ</a></li>
                <li><a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors">Service Centers</a></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10">
            <p className="text-gray-500 text-sm mb-4 md:mb-0">
              © 2025 Genesis X1. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors">Privacy</a>
              <a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors">Terms</a>
              <a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}
