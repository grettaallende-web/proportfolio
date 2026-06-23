/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight, Box } from 'lucide-react';
import { Project } from '../types';

interface FeaturedGridProps {
  projects: Project[];
  onExploreAll: () => void;
  onSelectProject: (project: Project) => void;
}

export default function FeaturedGrid({
  projects,
  onExploreAll,
  onSelectProject
}: FeaturedGridProps) {
  // Find projects by seed ID
  const globalIdentityProj = projects.find(p => p.id === 'proj_global_identity') || projects[0];
  const uxVisionaryProj = projects.find(p => p.id === 'proj_ux_visionary') || projects[1];

  return (
    <section className="py-16 md:py-24 max-w-[1280px] mx-auto px-6" id="projects-destacados-section">
      {/* Header of Section */}
      <div className="flex items-end justify-between mb-8 md:mb-12">
        <div className="space-y-2">
          <span className="text-[10px] font-bold font-mono tracking-[0.2em] text-[#8b90a0] uppercase block">
            Destacados
          </span>
          <h2 className="font-sans font-extrabold text-2xl md:text-3xl lg:text-4xl text-white tracking-tight">
            Proyectos de Alto Impacto
          </h2>
        </div>
        
        <button
          onClick={onExploreAll}
          className="group flex items-center gap-1.5 font-sans font-bold text-xs md:text-sm text-on-surface hover:text-tertiary tracking-wide transition-all duration-300"
          id="explore-all-btn"
        >
          <span>Explorar todo</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 text-on-surface group-hover:text-tertiary" />
        </button>
      </div>

      {/* Asymmetric 3-Card Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* LEFT COLUMN: Large Showcase Card (Case Study: Renovación de Identidad Global) */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3 }}
          onClick={() => globalIdentityProj && onSelectProject(globalIdentityProj)}
          className="col-span-1 lg:col-span-7 rounded-2xl overflow-hidden glass-card group cursor-pointer flex flex-col justify-between relative shadow-xl min-h-[480px] md:min-h-[560px]"
          id="featured-large-card"
        >
          {/* Card Image element as full background with fade-in gradient overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src={globalIdentityProj?.image || '/src/assets/images/skyscraper_project_1782139164146.jpg'}
              alt={globalIdentityProj?.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03] filter brightness-75 select-none"
            />
            {/* Multi-layered dark overlay for high contrast readability of text at bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c10]/95 via-[#0a0c10]/40 to-transparent" />
          </div>

          {/* Top Area of large card: year marker or subtle tag */}
          <div className="p-8 z-10 self-end">
            {/* Just structural positioning helper */}
          </div>

          {/* Bottom Area: Metadata and Text Content */}
          <div className="p-8 z-10 space-y-4">
            <span className="inline-block bg-secondary/20 border border-secondary/35 text-secondary text-[10px] font-bold font-mono tracking-[0.1em] px-3 py-1 rounded-md uppercase">
              {globalIdentityProj?.category || 'CASE STUDY'}
            </span>
            
            <div className="space-y-2">
              <h3 className="font-sans font-extrabold text-2xl md:text-3xl text-white tracking-tight leading-snug group-hover:text-primary transition-colors duration-300">
                {globalIdentityProj?.title || 'Renovación de Identidad Global'}
              </h3>
              
              <p className="font-sans text-sm md:text-base text-on-surface-variant font-normal leading-relaxed max-w-xl">
                {globalIdentityProj?.description || 'Estrategia y ejecución para la marca líder en tecnología de construcción sostenible.'}
              </p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Two Stacked Cards */}
        <div className="col-span-1 lg:col-span-5 flex flex-col gap-6 justify-between items-stretch">
          
          {/* Top Right Card: UX Visionary App */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            onClick={() => uxVisionaryProj && onSelectProject(uxVisionaryProj)}
            className="rounded-2xl overflow-hidden glass-card group cursor-pointer flex flex-col justify-between shadow-lg relative min-h-[250px] md:min-h-[268px]"
            id="featured-small-top-card"
          >
            {/* Card image header crop */}
            <div className="h-32 md:h-38 relative w-full overflow-hidden border-b border-white/5">
              <img
                src={uxVisionaryProj?.image || '/src/assets/images/ux_visionary_project_1782139245431.jpg'}
                alt={uxVisionaryProj?.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02] filter brightness-90 select-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#10131b] to-transparent opacity-40" />
            </div>

            {/* Bottom area content */}
            <div className="p-6 md:p-8 space-y-2 flex-grow flex flex-col justify-center">
              <span className="text-[10px] font-bold font-mono tracking-[0.15em] text-tertiary uppercase">
                {uxVisionaryProj?.category || 'MOBILE FIRST'}
              </span>
              
              <div>
                <h3 className="font-sans font-bold text-xl text-white tracking-tight group-hover:text-primary transition-colors duration-300">
                  {uxVisionaryProj?.title || 'UX Visionary App'}
                </h3>
                
                <p className="font-sans text-xs md:text-sm text-on-surface-variant font-normal leading-relaxed mt-1">
                  {uxVisionaryProj?.description || 'Rediseñando la interacción bancaria para la generación Alpha.'}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Bottom Right Card: Achievement stats (Más de 500 Clientes) */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl glass-card p-6 md:p-8 flex flex-col justify-between shadow-lg relative min-h-[200px] md:min-h-[236px] border-l-2 border-l-primary/30"
            id="featured-small-bottom-card"
          >
            {/* Hexagonal Isometric Icon */}
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 text-primary">
              <Box className="w-6 h-6 animate-pulse" />
            </div>

            <div className="space-y-2 mt-4">
              <h3 className="font-sans font-extrabold text-xl md:text-2xl text-white tracking-tight">
                Más de 500 Clientes
              </h3>
              
              <p className="font-sans text-xs md:text-sm text-on-surface-variant font-normal leading-relaxed">
                Confianza depositada por líderes de la industria en 12 países diferentes.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
