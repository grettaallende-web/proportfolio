/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { COMPETENCIES } from '../data';

export default function Competencies() {
  return (
    <section className="py-16 md:py-24 max-w-[1280px] mx-auto px-6 text-center" id="competencies-section">
      <div className="space-y-4 max-w-2xl mx-auto mb-12">
        <h2 className="font-sans font-extrabold text-2xl md:text-3.5xl lg:text-4xl text-white tracking-tight leading-tight">
          Nuestras Competencias Nucleares
        </h2>
        <p className="font-sans text-sm md:text-base text-on-surface-variant leading-relaxed">
          Combinamos rigor analítico con audacia creativa para entregar resultados que transforman negocios.
        </p>
      </div>

      {/* Elegant list of high-contrast chips */}
      <div className="flex flex-wrap items-center justify-center gap-3.5 max-w-4xl mx-auto" id="competencies-chips-container">
        {COMPETENCIES.map((comp) => {
          let styleClasses = '';
          
          if (comp.colorType === 'blue') {
            // "BRAND STRATEGY" style: light blue-lavender background, dark text
            styleClasses = 'bg-primary text-on-primary border border-primary/20 shadow-[0_0_16px_rgba(173,199,255,0.25)]';
          } else if (comp.colorType === 'violet') {
            // "CREATIVE CODING" style: sweet violet background, dark text
            styleClasses = 'bg-secondary text-on-secondary border border-secondary/20 shadow-[0_0_16px_rgba(220,184,255,0.25)]';
          } else {
            // Default dark capsule: thin edge border
            styleClasses = 'bg-surface-low text-on-surface-variant hover:text-white hover:bg-surface-high border border-outline-variant/30';
          }

          return (
            <motion.div
              key={comp.id}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              className={`px-5 py-2.5 rounded-full font-mono text-[10px] sm:text-xs font-bold tracking-wider uppercase cursor-pointer select-none transition-all duration-300 ${styleClasses}`}
              id={`competency-chip-${comp.id}`}
            >
              {comp.name}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
