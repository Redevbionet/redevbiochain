import React from 'react';
import { ArrowRight, Server, Globe, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/2 w-full -translate-x-1/2 h-full z-0 pointer-events-none">
         <div className="absolute top-20 left-1/4 w-96 h-96 bg-brand-500/20 rounded-full blur-[100px]" />
         <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-900/30 border border-brand-500/30 text-brand-300 text-xs font-semibold uppercase tracking-wider mb-8">
          <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse"></span>
          Now supporting Hyperliquid
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-8">
          Managed blockchain services <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-brand-500">
            made simple.
          </span>
        </h1>
        
        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400 mb-10">
          Launch and scale decentralized networks and applications with enterprise-grade infrastructure. 
          99.9% uptime, global availability, and instant sync.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
          <button className="bg-brand-600 hover:bg-brand-500 text-white px-8 py-4 rounded-lg text-lg font-bold transition-all shadow-[0_0_20px_rgba(2,132,199,0.4)] flex items-center justify-center gap-2">
            Start for free
            <ArrowRight className="w-5 h-5" />
          </button>
          <button className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-lg text-lg font-bold transition-all flex items-center justify-center">
            Talk to sales
          </button>
        </div>

        {/* Quick Stats/Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <FeatureItem 
            icon={<Server className="w-6 h-6 text-brand-400" />}
            title="Elastic Nodes"
            desc="Scale instantly with demand"
          />
          <FeatureItem 
            icon={<Globe className="w-6 h-6 text-brand-400" />}
            title="Global Availability"
            desc="Low latency across 5 continents"
          />
          <FeatureItem 
            icon={<Zap className="w-6 h-6 text-brand-400" />}
            title="Lightning Fast"
            desc="Optimized specifically for Web3"
          />
        </div>
      </div>
    </div>
  );
};

const FeatureItem: React.FC<{ icon: React.ReactNode; title: string; desc: string }> = ({ icon, title, desc }) => (
  <div className="flex flex-col items-center p-6 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm">
    <div className="p-3 bg-brand-900/50 rounded-lg mb-4">
      {icon}
    </div>
    <h3 className="text-lg font-semibold text-white mb-1">{title}</h3>
    <p className="text-sm text-gray-400">{desc}</p>
  </div>
);

export default Hero;