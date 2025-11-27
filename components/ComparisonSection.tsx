import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const data = [
  { name: 'Request Latency (ms)', Chainstack: 45, Competitors: 120 },
  { name: 'Uptime (%)', Chainstack: 99.99, Competitors: 98.50 },
  { name: 'Cost ($/1M req)', Chainstack: 15, Competitors: 45 },
];

const ComparisonSection: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-dark-bg to-dark-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-white mb-6">Why switch to Biochain Stack?</h2>
            <p className="text-xl text-gray-400 mb-8">
              We engineered our platform for performance and scale. Don't let infrastructure bottlenecks slow down your dApp.
            </p>
            
            <div className="space-y-4 mb-8">
               <ComparisonItem label="Biochain Stack vs QuickNode" />
               <ComparisonItem label="Biochain Stack vs Alchemy" />
               <ComparisonItem label="Biochain Stack vs Ankr" />
               <ComparisonItem label="Biochain Stack vs dRPC" />
               <ComparisonItem label="Biochain Stack vs Helius" />
            </div>

            <button className="text-brand-400 font-bold hover:text-brand-300 flex items-center gap-2">
              Shred the bill with our better pricing &rarr;
            </button>
          </div>

          <div className="bg-dark-bg p-8 rounded-2xl border border-white/10 shadow-2xl">
            <h3 className="text-lg font-semibold text-white mb-6">Performance Benchmark</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} layout="vertical" barSize={20}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" width={120} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                    cursor={{fill: 'transparent'}}
                  />
                  <Bar dataKey="Chainstack" fill="#0ea5e9" radius={[0, 4, 4, 0]} name="Biochain Stack" />
                  <Bar dataKey="Competitors" fill="#475569" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-6 mt-6 text-sm">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-brand-500 rounded-full"></span>
                <span className="text-gray-300">Biochain Stack</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-slate-600 rounded-full"></span>
                <span className="text-gray-300">Competitor Avg.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ComparisonItem: React.FC<{ label: string }> = ({ label }) => (
  <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer border border-transparent hover:border-brand-500/30">
    <span className="text-gray-200 font-medium">{label}</span>
    <span className="text-brand-400 text-sm">Compare</span>
  </div>
);

export default ComparisonSection;