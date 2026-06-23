/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Filter, ChevronDown, Rocket } from 'lucide-react';
import { Project } from '../types';

interface ProjectCatalogProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export default function ProjectCatalog({ projects, onSelectProject }: ProjectCatalogProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>('TODOS');
  const [visibleCount, setVisibleCount] = useState<number>(6);

  // List of hardcoded filters mapped to projects categories or custom metadata
  const filters = ['TODOS', 'DESARROLLO WEB', 'DISEÑO UI/UX', 'BLOCKCHAIN'];

  // Map filters to project category matching logic
  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      if (selectedFilter === 'TODOS') return true;
      
      const filterLower = selectedFilter.toLowerCase();
      
      // Categorize NeoBank and CogniScale as 'DESARROLLO WEB'
      if (filterLower === 'desarrollo web') {
        return (
          project.id === 'proj_neobank_core' || 
          project.id === 'proj_cogniscale' ||
          project.tags.includes('SUPABASE') ||
          project.tags.includes('NEXT.JS 14') ||
          project.tags.includes('PYTHON') ||
          project.category.includes('DEVELOPMENT')
        );
      }
      
      // Categorize Lumina Hub and Vantablack as 'DISEÑO UI/UX'
      if (filterLower === 'diseño ui/ux') {
        return (
          project.id === 'proj_lumina_hub' || 
          project.id === 'proj_vantablack' ||
          project.tags.includes('REACT') ||
          project.tags.includes('TAILWIND') ||
          project.tags.includes('FLUTTER') ||
          project.category.includes('DESIGN')
        );
      }

      // Categorize ArchiDraft as 'BLOCKCHAIN'
      if (filterLower === 'blockchain') {
        return (
          project.id === 'proj_archidraft' ||
          project.tags.includes('WEBGL') ||
          project.tags.includes('RUST')
        );
      }

      return true;
    });
  }, [projects, selectedFilter]);

  const hasMore = filteredProjects.length > visibleCount;

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 4);
  };

  return (
    <section className="py-12 md:py-20 max-w-[1280px] mx-auto px-6" id="catalog-portfolio-section">
      {/* Search and Header Header */}
      <div className="space-y-4 text-left max-w-3xl mb-12">
        <h1 className="font-sans font-extrabold text-[40px] md:text-5.5xl text-white tracking-tight leading-tight">
          Proyectos <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-tertiary">Seleccionados</span>
        </h1>
        <p className="font-sans text-sm md:text-base text-on-surface-variant leading-relaxed">
          Una exhibición curada de soluciones digitales, arquitectura de software y diseño de productos enfocados en la escala y el impacto profesional.
        </p>
      </div>

      {/* Filter Chips list */}
      <div className="flex flex-wrap items-center gap-2.5 mb-10 md:mb-14" id="catalog-filters">
        {filters.map(filter => {
          const isActive = selectedFilter === filter;
          return (
            <button
              key={filter}
              onClick={() => {
                setSelectedFilter(filter);
                setVisibleCount(6); // Reset pagination on filter change
              }}
              className={`px-5 py-2.5 rounded-lg font-mono text-[10px] sm:text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'bg-[#3b82f6] text-white shadow-[0_0_14px_rgba(59,130,246,0.35)]'
                  : 'bg-[#1c2027]/70 text-[#8b90a0] hover:text-white hover:bg-[#272a32] border border-outline-variant/20'
              }`}
              id={`filter-btn-${filter.replace(/\s+/g, '-').toLowerCase()}`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* Grid of Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch" id="catalog-grid">
        <AnimatePresence mode="popLayout">
          {filteredProjects.slice(0, visibleCount).map((project, idx) => {
            // Replicating Layout styles from screenshot:
            // The NeoBank Project is very large and takes full column width (lg:col-span-12),
            // while others take half column width (lg:col-span-6).
            const isLargeRow = project.id === 'proj_neobank_core';
            const colSpan = isLargeRow ? 'lg:col-span-12' : 'lg:col-span-6';

            return (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ y: -6 }}
                onClick={() => onSelectProject(project)}
                className={`${colSpan} rounded-2xl overflow-hidden glass-card group cursor-pointer flex flex-col justify-between shadow-lg relative h-full`}
                id={`catalog-project-card-${project.id}`}
              >
                {/* Image Showcase Banner */}
                <div className={`${isLargeRow ? 'h-64 sm:h-80 md:h-96' : 'h-60 sm:h-72'} relative overflow-hidden w-full border-b border-white/5`}>
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03] filter brightness-90 select-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#10131b] via-transparent to-transparent opacity-60" />
                </div>

                {/* Info and tags */}
                <div className="p-6 md:p-8 flex-grow flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    {/* Category row */}
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] md:text-xs font-bold tracking-[0.12em] text-[#34d399] uppercase">
                        {project.category}
                      </span>
                    </div>

                    {/* Title and description */}
                    <div className="space-y-2">
                      <h3 className="font-sans font-extrabold text-xl md:text-2xl text-white tracking-tight leading-snug group-hover:text-primary transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="font-sans text-xs md:text-sm text-on-surface-variant font-normal leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Tech stack chips */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-2">
                      {project.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="bg-surface-lowest border border-outline-variant/30 text-on-surface-variant font-mono text-[9px] tracking-wide px-2.5 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Visit Project Button */}
                  {project.externalUrl && (
                    <div className="pt-2">
                      <a
                        href={project.externalUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 w-full sm:w-auto text-[11px] font-bold font-mono tracking-wider uppercase bg-primary/10 hover:bg-primary text-primary hover:text-on-primary border border-primary/20 hover:border-transparent rounded-xl transition-all duration-300 shadow-sm"
                      >
                        <span>Visitar proyecto</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {filteredProjects.length === 0 && (
        <div className="py-20 text-center space-y-3" id="catalog-empty-state">
          <p className="font-mono text-sm text-[#8b90a0]">Ningún proyecto coincide con esta categoría.</p>
          <button 
            onClick={() => setSelectedFilter('TODOS')}
            className="px-4 py-2 bg-primary/10 border border-primary/20 text-primary text-xs font-mono rounded hover:bg-primary/20 transition-all duration-300"
          >
            Limpiar filtros
          </button>
        </div>
      )}

      {/* Load More Button */}
      {hasMore && (
        <div className="flex justify-center mt-12 md:mt-16" id="load-more-container">
          <button
            onClick={handleLoadMore}
            className="group flex items-center gap-2 px-6 py-3 rounded-full border border-outline-variant/50 hover:border-white font-mono text-xs font-bold tracking-widest text-on-surface-variant hover:text-white cursor-pointer hover:bg-white/5 transition-all duration-300"
            id="load-more-btn"
          >
            <span>CARGAR MÁS PROYECTOS</span>
            <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
          </button>
        </div>
      )}
    </section>
  );
}
