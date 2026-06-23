/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Lock, Unlock, LayoutDashboard } from 'lucide-react';

interface NavbarProps {
  activeTab: 'inicio' | 'portafolio';
  setActiveTab: (tab: 'inicio' | 'portafolio') => void;
  isAdminLoggedIn: boolean;
  onAdminClick: () => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  isAdminLoggedIn,
  onAdminClick
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-background/80 border-b border-outline-variant/30 transition-all duration-300">
      <div className="max-w-[1280px] mx-auto px-6 h-18 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('inicio')}
          className="flex items-center gap-2 cursor-pointer group"
          id="navbar-brand"
        >
          <span className="font-sans font-extrabold text-lg tracking-tight text-white transition-all duration-300 group-hover:text-primary">
            Pro<span className="text-primary-container font-medium text-on-surface-variant font-mono text-sm ml-0.5">Portfolio</span>
          </span>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-8" id="navbar-nav">
          <button
            onClick={() => setActiveTab('inicio')}
            className={`relative py-2 font-sans text-sm font-semibold tracking-wide transition-all duration-300 ${
              activeTab === 'inicio' ? 'text-white' : 'text-on-surface-variant hover:text-white'
            }`}
            id="nav-link-inicio"
          >
            Inicio
            {activeTab === 'inicio' && (
              <motion.div
                layoutId="nav-underline"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-tertiary shadow-[0_0_8px_#00dce5]"
                transition={{ type: 'spring', stiffness: 350, damping: 30 }}
              />
            )}
          </button>
          <button
            onClick={() => setActiveTab('portafolio')}
            className={`relative py-2 font-sans text-sm font-semibold tracking-wide transition-all duration-300 ${
              activeTab === 'portafolio' ? 'text-white' : 'text-on-surface-variant hover:text-white'
            }`}
            id="nav-link-portafolio"
          >
            Portafolio
            {activeTab === 'portafolio' && (
              <motion.div
                layoutId="nav-underline"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-tertiary shadow-[0_0_8px_#00dce5]"
                transition={{ type: 'spring', stiffness: 350, damping: 30 }}
              />
            )}
          </button>
        </nav>

        {/* Admin Button (Only visible when logged in to prevent public access) */}
        {isAdminLoggedIn && (
          <div className="flex items-center gap-3" id="navbar-actions">
            <button
              onClick={onAdminClick}
              className="flex items-center gap-2 px-4 py-1.5 rounded-lg border text-xs font-semibold tracking-wider uppercase font-mono transition-all duration-300 bg-secondary/15 border-secondary/40 text-secondary hover:bg-secondary/25 shadow-[0_0_12px_rgba(220,184,255,0.15)]"
              id="admin-auth-btn"
            >
              <Unlock className="w-3.5 h-3.5 animate-pulse" />
              <span>Panel Admin</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
