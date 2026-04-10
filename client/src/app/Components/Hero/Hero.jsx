'use client'

import React from 'react';
import { ArrowRight, Play, Star, Users, Briefcase, Award } from 'lucide-react';

export default function HeroSection() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
     
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Center Content */}
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center space-x-2 bg-gray-800 px-4 py-2 rounded-lg border border-gray-700">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-gray-300 text-sm">Now accepting new service providers</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              List Your Service.
              <br />
              <span className="text-cyan-400">Scale Your Business.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-400 leading-relaxed max-w-3xl mx-auto">
              Connect with clients worldwide on the leading marketplace for professional services. 
              Simple registration, powerful tools, unlimited potential.
            </p>
          </div>

          {/* CTA Section */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group bg-cyan-500 text-gray-900 px-8 py-4 rounded-lg hover:bg-cyan-400 transition-all flex items-center justify-center space-x-2 font-bold text-lg">
              <span>Get Started Free</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="border-2 border-gray-700 text-white px-8 py-4 rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center space-x-2 font-semibold text-lg">
              <Play className="w-5 h-5" />
              <span>See How It Works</span>
            </button>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-3 gap-8 pt-8 max-w-2xl mx-auto">
            <div>
              <div className="text-4xl font-bold text-cyan-400">50K+</div>
              <div className="text-sm text-gray-400 mt-1">Active Providers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-cyan-400">2M+</div>
              <div className="text-sm text-gray-400 mt-1">Jobs Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-cyan-400">$10M+</div>
              <div className="text-sm text-gray-400 mt-1">Paid Out</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}