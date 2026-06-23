/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { X, Calendar, Tag, Layers, ArrowUpRight } from 'lucide-react';
import { Project } from '../types';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto" id="pwd-detail-overlay">
      {/* Dark backdrop blur */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/85 backdrop-blur-md"
      />

      {/* Modal Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.93, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.93, y: 20 }}
        className="relative w-full max-w-2xl bg-surface-low border border-outline-variant/30 rounded-2xl overflow-hidden shadow-2xl z-10 my-8 max-h-[85vh] flex flex-col"
        id="pwd-detail-container"
      >
        {/* Glow visual highlights */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 blur-[60px] pointer-events-none" />

        {/* Modal Header Crop */}
        <div className="relative h-56 sm:h-72 flex-shrink-0 group overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover filter brightness-90 select-none transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#10131b] via-[#10131b]/30 to-transparent" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-black/60 hover:bg-black/80 rounded-full text-white transition-all cursor-pointer z-20"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body info */}
        <div className="p-6 sm:p-8 space-y-6 overflow-y-auto flex-grow">
          {/* Tag, Title, and Date bar */}
          <div className="space-y-2">
            <span className="inline-block bg-[#34d399]/10 border border-[#34d399]/20 text-[#34d399] font-mono text-[10px] sm:text-xs font-bold tracking-widest px-3 py-1 rounded">
              {project.category}
            </span>
            <h3 className="font-sans font-extrabold text-2xl sm:text-3xl text-white tracking-tight leading-snug">
              {project.title}
            </h3>
          </div>

          {/* Grid and project metadata details */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 py-4 border-t border-b border-outline-variant/30">
            <div className="space-y-1">
              <span className="font-mono text-[9px] font-bold tracking-widest text-on-surface-variant uppercase block">
                Marco de Tiempo
              </span>
              <div className="flex items-center gap-1.5 font-sans font-bold text-xs sm:text-sm text-white">
                <Calendar className="w-4 h-4 text-tertiary" />
                <span>{project.year || '2024'}</span>
              </div>
            </div>

            <div className="space-y-1">
              <span className="font-mono text-[9px] font-bold tracking-widest text-on-surface-variant uppercase block">
                Tipo de Trabajo
              </span>
              <div className="flex items-center gap-1.5 font-sans font-bold text-xs sm:text-sm text-white">
                <Layers className="w-4 h-4 text-primary" />
                <span>{project.subCategory || 'Consola Premium'}</span>
              </div>
            </div>

            <div className="col-span-2 md:col-span-1 space-y-1">
              <span className="font-mono text-[9px] font-bold tracking-widest text-on-surface-variant uppercase block">
                Tecnología Clave
              </span>
              <div className="flex items-center gap-1.5 font-sans font-bold text-xs sm:text-sm text-white">
                <Tag className="w-4 h-4 text-secondary" />
                <span className="truncate">{project.tags[0] || 'Varios'}</span>
              </div>
            </div>
          </div>

          {/* Core Description block */}
          <div className="space-y-2">
            <h4 className="font-mono text-[10px] font-bold tracking-widest text-white uppercase">
              Descripción del Caso de Estudio
            </h4>
            <p className="font-sans text-sm sm:text-base text-on-surface-variant leading-relaxed font-normal">
              {project.description}
            </p>
          </div>

          {/* All technology chips list */}
          <div className="space-y-3 pt-2">
            <h4 className="font-mono text-[10px] font-bold tracking-widest text-[#8b90a0] uppercase">
              Stack de Ingeniería Empleado
            </h4>
            
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, tIdx) => (
                <span
                  key={tIdx}
                  className="bg-surface-lowest border border-outline-variant/40 text-on-surface-variant font-mono text-[10px] tracking-wide px-3 py-1.5 rounded-lg"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer actions inside detail */}
        <div className="p-4 bg-[#0a0c10] border-t border-outline-variant/30 flex justify-end gap-3 flex-shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-outline-variant/40 hover:border-white rounded-xl text-xs font-semibold font-sans text-on-surface hover:text-white transition-all cursor-pointer"
          >
            Cerrar Ventana
          </button>
          
          {project.externalUrl && (
            <a
              href={project.externalUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-primary text-[#0b0e16] hover:bg-white text-xs font-extrabold font-sans transition-all duration-300"
            >
              <span>Ver Código Fuente</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </motion.div>
    </div>
  );
}
