/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { X, CheckCircle, Code, Palette, Zap, ShieldAlert } from 'lucide-react';

interface MethodologyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MethodologyModal({ isOpen, onClose }: MethodologyModalProps) {
  if (!isOpen) return null;

  const phases = [
    {
      num: '01',
      title: 'Inmersión Estratégica',
      icon: <Palette className="w-5 h-5 text-primary" />,
      desc: 'Comprendemos a fondo la identidad de la marca, los objetivos de negocio y la esencia de los desarrolladores para crear una narrativa visual premium.'
    },
    {
      num: '02',
      title: 'Arquitectura y Código',
      icon: <Code className="w-5 h-5 text-secondary" />,
      desc: 'Modelamos las bases técnicas utilizando stacks modernos de alta disponibilidad (como React, Tailwind, Next.js y bases de datos robustas) garantizando un rendimiento óptimo.'
    },
    {
      num: '03',
      title: 'Interacción y Pulido',
      icon: <Zap className="w-5 h-5 text-tertiary" />,
      desc: 'Sumamos transiciones fluidas, micro-interacciones interactivas y efectos de Glassmorphism premium que deleitan al usuario final.'
    },
    {
      num: '04',
      title: 'Despliegue de Elite',
      icon: <CheckCircle className="w-5 h-5 text-[#34d399]" />,
      desc: 'Lanzamos el producto de forma optimizada en servidores seguros, garantizando tiempos de carga inferiores a 1 segundo y puntuaciones perfectas en Lighthouse.'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="methodology-modal-overlay">
      {/* Background overlay backdrop blur */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-md"
      />

      {/* Modal Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 30 }}
        transition={{ type: 'spring', duration: 0.5 }}
        className="relative w-full max-w-2xl bg-surface-low border border-outline-variant/30 rounded-2xl p-6 sm:p-8 overflow-hidden shadow-2xl z-10"
        id="methodology-modal-container"
      >
        {/* Glow glow effects */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[50px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-tertiary/10 blur-[50px] pointer-events-none" />

        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-outline-variant/30 pb-4 mb-6">
          <div className="space-y-1">
            <span className="font-mono text-[9px] font-bold tracking-[0.2em] text-tertiary uppercase block">
              Proceso Allende & Avancini
            </span>
            <h3 className="font-sans font-extrabold text-xl sm:text-2xl text-white">
              Nuestra Metodología
            </h3>
          </div>
          
          <button
            onClick={onClose}
            className="p-1 px-2 hover:bg-white/5 rounded-lg text-[#8b90a0] hover:text-white transition-colors cursor-pointer"
            id="methodology-close-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Methodology Flow list */}
        <div className="space-y-6" id="methodology-phases-list">
          {phases.map((phase) => (
            <div 
              key={phase.num} 
              className="flex gap-4 p-4 rounded-xl hover:bg-white/[0.02] border border-transparent hover:border-white/5 transition-all duration-300"
              id={`methodology-phase-${phase.num}`}
            >
              <div className="font-mono text-xs font-bold text-on-surface-variant/50 h-fit mt-1">
                {phase.num}
              </div>
              <div className="flex-grow space-y-1">
                <div className="flex items-center gap-2">
                  {phase.icon}
                  <h4 className="font-sans font-bold text-sm sm:text-base text-white">
                    {phase.title}
                  </h4>
                </div>
                <p className="font-sans text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  {phase.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Action Button */}
        <div className="mt-8 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-tertiary/10 border border-tertiary/20 text-tertiary text-xs font-mono uppercase font-bold tracking-widest hover:bg-tertiary hover:text-black transition-all duration-300 cursor-pointer"
          >
            Entendido
          </button>
        </div>
      </motion.div>
    </div>
  );
}
