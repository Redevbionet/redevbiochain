import React from 'react';
import { MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-bg border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          
          {/* Address Columns */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <div className="flex items-center gap-2 text-white font-semibold mb-4">
                <MapPin className="w-5 h-5 text-brand-500" />
                United States
              </div>
              <address className="not-italic text-gray-400 text-sm leading-relaxed">
                1 Van de Graaff Drive<br />
                Burlington, MA<br />
                01803
              </address>
            </div>
            <div>
              <div className="flex items-center gap-2 text-white font-semibold mb-4">
                <MapPin className="w-5 h-5 text-brand-500" />
                Singapore
              </div>
              <address className="not-italic text-gray-400 text-sm leading-relaxed">
                8 Temasek Boulevard<br />
                #30-01/02, Suntec Tower 3<br />
                038988
              </address>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="text-white font-bold mb-6">Platform</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-brand-400 transition-colors">Hosting</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Chainstack Cloud</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">IPFS</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Subgraphs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Chains</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-brand-400 transition-colors">Ethereum</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Solana</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Arbitrum</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Base</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">BNB Smart Chain</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Hyperliquid</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-brand-400 transition-colors">About us</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Contact us</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Press kit</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Support</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-brand-400 transition-colors">Help center</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Developer portal</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Status</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">SLA</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">Biochain Stack © 2025</p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Terms of service</a>
            <a href="#" className="hover:text-white transition-colors">Privacy policy</a>
            <a href="#" className="hover:text-white transition-colors">Cookie settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;