/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Stat } from '../types';

interface StatsProps {
  stats: Stat[];
}

export default function Stats({ stats }: StatsProps) {
  return (
    <section className="py-12 border-t border-b border-outline-variant/30 bg-background/30" id="stats-section">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center" id="stats-grid">
          {stats.map((stat, idx) => (
            <div key={idx} className="space-y-2 group" id={`stat-item-${idx}`}>
              {/* Dynamic counter-like large figures */}
              <div className="font-sans font-extrabold text-4xl md:text-5xl lg:text-6xl text-white tracking-tight leading-none transition-transform duration-300 group-hover:scale-105">
                <span className="text-transparent bg-clip-text bg-gradient-to-tr from-white to-primary-container">
                  {stat.value}
                </span>
              </div>
              
              {/* Stat metadata label */}
              <div className="text-[11px] md:text-xs font-bold font-mono tracking-widest text-on-surface-variant uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
