import React, { useState } from 'react';
import { 
  Menu, X, ChevronDown, Server, Cloud, Database, Globe, Share2, 
  FileText, Zap, Shield, Layers, Box, ArrowRight, Gift, TrendingUp, 
  Gamepad2, Image, Code, Activity, Coins, FlaskConical, LifeBuoy, ScrollText, Lock
} from 'lucide-react';

const PLATFORM_MENU = [
  {
    title: 'Infrastructure',
    items: [
      { name: 'Elastic Nodes', description: 'Instant, auto-scaling RPC endpoints', icon: Globe, href: '#' },
      { name: 'Dedicated Nodes', description: 'High-performance private nodes', icon: Server, href: '#' },
      { name: 'Chainstack Cloud', description: 'Managed cloud deployment', icon: Cloud, href: '#' },
      { name: 'Bootnodes', description: 'P2P networking stability', icon: Zap, href: '#' },
    ]
  },
  {
    title: 'Data & Storage',
    items: [
      { name: 'Subgraphs', description: 'Index & query blockchain data', icon: Share2, href: '#' },
      { name: 'IPFS', description: 'Decentralized storage solutions', icon: Database, href: '#' },
    ]
  },
  {
    title: 'Ecosystem',
    items: [
      { name: 'Marketplace', description: 'Integrations & Add-ons', icon: Box, href: '#' },
      { name: 'Chains', description: '25+ supported networks', icon: Layers, href: '#' },
      { name: 'Faucets', description: 'Free testnet tokens', icon: Gift, href: '#' },
    ]
  }
];

const SOLUTIONS_MENU = [
  {
    title: 'By Industry',
    items: [
      { name: 'DeFi', description: 'High-frequency trading infrastructure', icon: TrendingUp, href: '#' },
      { name: 'Enterprise', description: 'Secure & compliant networks', icon: Shield, href: '#' },
      { name: 'Web3 Gaming', description: 'Low latency for players', icon: Gamepad2, href: '#' },
      { name: 'NFTs', description: 'Reliable minting & metadata', icon: Image, href: '#' },
      { name: 'Security', description: 'Enterprise-grade protection', icon: Lock, href: '#' },
    ]
  },
  {
    title: 'Developers',
    items: [
      { name: 'Documentation', description: 'Guides & API references', icon: FileText, href: '#' },
      { name: 'Developer Portal', description: 'Manage your projects', icon: Code, href: '#' },
      { name: 'System Status', description: 'Real-time performance', icon: Activity, href: '#' },
      { name: 'Pricing', description: 'Flexible plans for scaling', icon: Coins, href: '#pricing' },
      { name: 'Labs', description: 'Experimental features & R&D', icon: FlaskConical, href: '#' },
      { name: 'Whitepapers', description: 'Technical deep dives', icon: ScrollText, href: '#' },
      { name: 'Support', description: '24/7 engineering assistance', icon: LifeBuoy, href: '#' },
    ]
  }
];

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  const toggleMobileSection = (section: string) => {
    setMobileExpanded(mobileExpanded === section ? null : section);
  };

  return (
    <nav 
      className="fixed w-full z-50 bg-dark-bg/90 backdrop-blur-md border-b border-white/10"
      onMouseLeave={() => setActiveDropdown(null)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-brand-500 to-brand-600 text-white shadow-lg shadow-brand-500/20">
              <Layers className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">Biochain Stack</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:block h-full">
            <div className="ml-10 flex items-center space-x-8 h-full">
              {/* Platform Mega Menu */}
              <div 
                className="relative h-full flex items-center"
                onMouseEnter={() => setActiveDropdown('platform')}
              >
                <button 
                  className={`flex items-center gap-1 text-sm font-medium transition-colors ${activeDropdown === 'platform' ? 'text-white' : 'text-gray-300 hover:text-white'}`}
                  aria-expanded={activeDropdown === 'platform'}
                >
                  Platform <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'platform' ? 'rotate-180' : ''}`} />
                </button>
              </div>

              {/* Solutions Mega Menu */}
              <div 
                className="relative h-full flex items-center"
                onMouseEnter={() => setActiveDropdown('solutions')}
              >
                <button 
                  className={`flex items-center gap-1 text-sm font-medium transition-colors ${activeDropdown === 'solutions' ? 'text-white' : 'text-gray-300 hover:text-white'}`}
                  aria-expanded={activeDropdown === 'solutions'}
                >
                  Solutions <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'solutions' ? 'rotate-180' : ''}`} />
                </button>
              </div>

              <a href="#pricing" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">Pricing</a>
              <a href="#company" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">Company</a>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="flex items-center gap-4">
              <a href="#" className="text-white hover:text-brand-300 text-sm font-medium">Log in</a>
              <button className="bg-brand-600 hover:bg-brand-500 text-white px-5 py-2.5 rounded-lg text-sm font-bold transition-all shadow-[0_0_15px_rgba(2,132,199,0.5)]">
                Start for free
              </button>
            </div>
          </div>

          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mega Menu Dropdown Panel */}
      {activeDropdown && (
        <div 
          className="hidden md:block absolute left-0 w-full bg-dark-card/95 backdrop-blur-xl border-t border-white/10 shadow-2xl animate-in slide-in-from-top-2 fade-in duration-200 z-40"
          onMouseEnter={() => setActiveDropdown(activeDropdown)}
          onMouseLeave={() => setActiveDropdown(null)}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-12 gap-8">
              {/* Menu Items Columns */}
              <div className="col-span-8 grid grid-cols-2 gap-x-12 gap-y-8">
                 {activeDropdown === 'platform' && PLATFORM_MENU.map((section) => (
                    <div key={section.title} className={section.title === 'Ecosystem' ? 'col-span-2 grid grid-cols-2 gap-x-12' : ''}>
                      {section.title !== 'Ecosystem' && (
                        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4 border-b border-white/5 pb-2">{section.title}</h3>
                      )}
                      {section.title === 'Ecosystem' && (
                        <>
                          <div>
                             <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4 border-b border-white/5 pb-2">Ecosystem</h3>
                             <div className="space-y-3">
                                {section.items.slice(0, 2).map((item) => (
                                  <MegaMenuItem key={item.name} item={item} />
                                ))}
                             </div>
                          </div>
                          <div>
                             <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4 border-b border-white/5 pb-2">Resources</h3>
                             <div className="space-y-3">
                                {section.items.slice(2).map((item) => (
                                  <MegaMenuItem key={item.name} item={item} />
                                ))}
                             </div>
                          </div>
                        </>
                      )}
                      
                      {section.title !== 'Ecosystem' && (
                        <div className="space-y-3">
                          {section.items.map((item) => (
                            <MegaMenuItem key={item.name} item={item} />
                          ))}
                        </div>
                      )}
                    </div>
                 ))}

                 {activeDropdown === 'solutions' && SOLUTIONS_MENU.map((section) => (
                    <div key={section.title}>
                      <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4 border-b border-white/5 pb-2">{section.title}</h3>
                      <div className="space-y-3">
                        {section.items.map((item) => (
                          <MegaMenuItem key={item.name} item={item} />
                        ))}
                      </div>
                    </div>
                 ))}
              </div>

              {/* Promo Column */}
              <div className="col-span-4 pl-8 border-l border-white/5">
                <div className="h-full flex flex-col justify-center p-8 bg-gradient-to-br from-brand-900/20 to-transparent rounded-2xl border border-white/5 relative overflow-hidden group hover:border-brand-500/30 transition-colors">
                   <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity duration-500 transform group-hover:scale-110">
                      {activeDropdown === 'platform' ? <Server className="w-32 h-32 text-brand-500" /> : <Zap className="w-32 h-32 text-brand-500" />}
                   </div>
                   
                   <div className="relative z-10">
                     <span className="inline-block px-3 py-1 mb-4 text-xs font-bold text-brand-300 bg-brand-500/10 rounded-full">
                       {activeDropdown === 'platform' ? 'New Feature' : 'Case Study'}
                     </span>
                     <h4 className="text-xl font-bold text-white mb-3">
                        {activeDropdown === 'platform' ? 'Global Elastic Nodes' : 'Scaling DeFi Protocols'}
                     </h4>
                     <p className="text-sm text-gray-400 mb-6 leading-relaxed">
                        {activeDropdown === 'platform' 
                           ? 'Deploy RPC nodes instantly across 15+ regions with 99.99% uptime guarantees.' 
                           : 'Learn how 1inch Network reduced latency by 45% using Chainstack infrastructure.'}
                     </p>
                     
                     <a href="#" className="inline-flex items-center gap-2 text-white font-bold text-sm bg-brand-600 hover:bg-brand-500 px-4 py-2 rounded-lg transition-all shadow-lg shadow-brand-900/20">
                        {activeDropdown === 'platform' ? 'Deploy Now' : 'Read Case Study'} <ArrowRight className="w-4 h-4" />
                     </a>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-dark-card border-b border-gray-800 animate-in slide-in-from-top-5 duration-200 overflow-y-auto max-h-[85vh] shadow-2xl">
          <div className="px-4 pt-4 pb-8 space-y-2">
            
            {/* Platform Collapsible */}
            <div className="border-b border-gray-800/50 pb-2">
               <button 
                onClick={() => toggleMobileSection('platform')}
                className="w-full flex items-center justify-between px-3 py-4 text-base font-medium text-white hover:bg-white/5 rounded-lg transition-colors"
               >
                 Platform
                 <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${mobileExpanded === 'platform' ? 'rotate-180' : ''}`} />
               </button>
               {mobileExpanded === 'platform' && (
                 <div className="pl-2 pr-2 pb-4 space-y-1 animate-in slide-in-from-top-2 duration-150">
                   {PLATFORM_MENU.flatMap(s => s.items).map(item => (
                     <a key={item.name} href={item.href} className="flex items-center gap-3 px-3 py-3 text-sm font-medium text-gray-400 hover:text-brand-300 hover:bg-white/5 rounded-lg transition-colors">
                       <item.icon className="w-4 h-4 text-brand-500" />
                       {item.name}
                     </a>
                   ))}
                 </div>
               )}
            </div>
            
            {/* Solutions Collapsible */}
            <div className="border-b border-gray-800/50 pb-2">
               <button 
                onClick={() => toggleMobileSection('solutions')}
                className="w-full flex items-center justify-between px-3 py-4 text-base font-medium text-white hover:bg-white/5 rounded-lg transition-colors"
               >
                 Solutions
                 <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${mobileExpanded === 'solutions' ? 'rotate-180' : ''}`} />
               </button>
               {mobileExpanded === 'solutions' && (
                 <div className="pl-2 pr-2 pb-4 space-y-1 animate-in slide-in-from-top-2 duration-150">
                   {SOLUTIONS_MENU.flatMap(s => s.items).map(item => (
                     <a key={item.name} href={item.href} className="flex items-center gap-3 px-3 py-3 text-sm font-medium text-gray-400 hover:text-brand-300 hover:bg-white/5 rounded-lg transition-colors">
                       <item.icon className="w-4 h-4 text-brand-500" />
                       {item.name}
                     </a>
                   ))}
                 </div>
               )}
            </div>

            <a href="#pricing" className="block px-3 py-4 text-base font-medium text-white hover:bg-white/5 rounded-lg transition-colors border-b border-gray-800/50">Pricing</a>
            <a href="#company" className="block px-3 py-4 text-base font-medium text-white hover:bg-white/5 rounded-lg transition-colors border-b border-gray-800/50">Company</a>
            
            <div className="pt-6 px-3 space-y-4">
              <a href="#" className="flex items-center justify-center w-full px-5 py-3 text-base font-medium text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors">
                Log in
              </a>
              <button className="w-full bg-brand-600 hover:bg-brand-500 text-white px-5 py-3 rounded-xl text-base font-bold transition-all shadow-lg shadow-brand-900/20 active:scale-[0.98]">
                Start for free
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

const MegaMenuItem: React.FC<{ item: any }> = ({ item }) => (
  <a href={item.href} className="group flex items-start gap-3 p-3 -ml-3 rounded-lg hover:bg-white/5 transition-all duration-200">
    <div className="mt-1 p-2 rounded-lg bg-brand-500/10 text-brand-400 group-hover:bg-brand-500 group-hover:text-white transition-all duration-300 shadow-sm">
      <item.icon className="w-5 h-5" />
    </div>
    <div>
      <p className="text-sm font-semibold text-gray-100 group-hover:text-brand-300 transition-colors flex items-center gap-2">
        {item.name}
        <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-brand-300" />
      </p>
      <p className="text-xs text-gray-400 mt-0.5 leading-relaxed font-medium">{item.description}</p>
    </div>
  </a>
);

export default Header;