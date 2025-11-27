import React, { useState } from 'react';
import { Mail, Check } from 'lucide-react';

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && agreed) {
      setSubmitted(true);
      setTimeout(() => {
        setEmail('');
        setAgreed(false);
        setSubmitted(false);
      }, 3000);
    }
  };

  return (
    <section className="py-24 bg-dark-bg relative overflow-hidden">
      <div className="absolute inset-0 bg-brand-900/10 pointer-events-none" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-dark-card border border-white/10 rounded-3xl p-8 md:p-12 text-center shadow-2xl">
          <div className="inline-flex items-center justify-center p-3 bg-brand-500/10 rounded-xl mb-6">
            <Mail className="w-8 h-8 text-brand-400" />
          </div>
          
          <h2 className="text-3xl font-bold text-white mb-4">Never miss an update</h2>
          <p className="text-gray-400 mb-8 max-w-lg mx-auto">
            Our monthly newsletter is the perfect way to stay up-to-date with the latest industry news, product updates, and exclusive promotions.
          </p>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col gap-4">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                required
                className="w-full bg-dark-bg border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
              />
              
              <label className="flex items-start gap-3 text-left cursor-pointer group">
                <div className="relative flex items-center">
                  <input 
                    type="checkbox" 
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    required
                    className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border border-gray-600 bg-dark-bg transition-all checked:border-brand-500 checked:bg-brand-500"
                  />
                  <Check className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" />
                </div>
                <span className="text-xs text-gray-500 leading-tight group-hover:text-gray-400 transition-colors">
                  By ticking this box you give Biochain Stack your consent to store and process your email address to send you updates. You can unsubscribe from our communications at any time. I agree to receive communications from Biochain Stack*
                </span>
              </label>

              <button 
                type="submit" 
                disabled={!agreed}
                className={`w-full py-3 rounded-lg font-bold transition-all ${
                  submitted 
                    ? 'bg-green-600 text-white' 
                    : 'bg-white text-dark-bg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed'
                }`}
              >
                {submitted ? 'Subscribed!' : 'Subscribe'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;