import React from 'react';
import { Link } from 'react-router-dom';
import { RiLeafLine, RiGithubLine, RiTwitterLine, RiMailLine } from 'react-icons/ri';

const LINKS = {
  Product: [
    { label: 'Scan Waste', to: '/scanner' },
    { label: 'AI Chat', to: '/chat' },
    { label: 'Dashboard', to: '/dashboard' },
  ],
  Resources: [
    { label: 'SDG 12', to: '/sdg' },
    { label: 'Contact', to: '/contact' },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#0d1117] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center">
                <RiLeafLine className="text-white text-lg" />
              </div>
              <span className="font-bold text-lg">
                <span className="text-gradient">EcoSort</span>
                <span className="text-white ml-1">AI</span>
              </span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              AI-powered smart waste segregation and recycling assistant. Helping the world dispose responsibly.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a href="#" className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                <RiGithubLine />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                <RiTwitterLine />
              </a>
              <a href="mailto:hello@ecosortai.com" className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                <RiMailLine />
              </a>
            </div>

            {/* SDG badge */}
            <div className="mt-5 inline-flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-slow"></span>
              <span className="text-green-400 text-xs font-medium">Supporting UN SDG 12</span>
            </div>
          </div>

          {/* Links */}
          {Object.entries(LINKS).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-white font-semibold text-sm mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {items.map(({ label, to }) => (
                  <li key={to}>
                    <Link to={to} className="text-gray-500 text-sm hover:text-green-400 transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm">
            © {new Date().getFullYear()} EcoSort AI. Built for a sustainable future.
          </p>
          <p className="text-gray-700 text-xs max-w-sm text-center sm:text-right">
            ⚠️ AI predictions may occasionally be incorrect. Always follow your local municipality's recycling guidelines.
          </p>
        </div>
      </div>
    </footer>
  );
}
