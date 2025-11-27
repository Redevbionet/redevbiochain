import React from 'react';

const chains = [
  "Ethereum", "Solana", "Arbitrum", "Base", "BNB Smart Chain", 
  "Hyperliquid", "Polygon", "Avalanche", "Optimism", "Gnosis", 
  "Fantom", "Starknet"
];

const ChainsGrid: React.FC = () => {
  return (
    <section className="py-24 bg-dark-bg border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">Supported Chains</h2>
          <p className="text-gray-400">Deploy on 25+ protocols with a single click.</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {chains.map((chain) => (
            <div key={chain} className="group relative flex items-center justify-center p-6 bg-dark-card rounded-xl border border-white/5 hover:border-brand-500/50 transition-all hover:-translate-y-1">
              <div className="absolute inset-0 bg-brand-500/5 opacity-0 group-hover:opacity-100 rounded-xl transition-opacity" />
              <span className="font-semibold text-gray-300 group-hover:text-white z-10">{chain}</span>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a href="#" className="text-brand-400 hover:text-brand-300 font-medium inline-flex items-center gap-1">
            See all chains &rarr;
          </a>
        </div>
      </div>
    </section>
  );
};

export default ChainsGrid;