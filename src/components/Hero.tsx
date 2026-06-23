/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight, Star } from 'lucide-react';

interface HeroProps {
  onExploreProjects: () => void;
  onOpenMethodology: () => void;
}

export default function Hero({ onExploreProjects, onOpenMethodology }: HeroProps) {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:py-24" id="home-hero-section">

      {/* Fondos luminosos */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-purple-500/10 blur-[100px] pointer-events-none" />
      <div className="absolute top-10 right-10 w-64 h-64 rounded-full bg-blue-500/10 blur-[80px] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        {/* TEXTO */}
        <div className="lg:col-span-7 space-y-8 z-10">
          <div className="inline-flex items-center gap-2">
            <span className="text-[11px] font-bold tracking-[0.15em] uppercase flex items-center gap-1.5 px-3 py-1 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-300">
              <Star className="w-3 h-3 fill-cyan-300" />
              Allende & Avancini
            </span>
          </div>

          <div className="space-y-4">
            <h1 className="font-extrabold text-[42px] md:text-[60px] lg:text-[72px] leading-tight text-white">
              Soluciones digitales de
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
                {" "}alto impacto
              </span>
            </h1>

            <p className="text-cyan-300 font-semibold tracking-wider uppercase">
              Desarrollo Web • Automatización • Inteligencia Artificial
            </p>
          </div>

          <p className="text-gray-300 text-lg max-w-xl leading-relaxed">
            Creamos experiencias digitales modernas, escalables y orientadas a resultados.
            Combinamos diseño, desarrollo y tecnología para potenciar marcas y negocios.
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={onExploreProjects}
              className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold transition-all duration-300 flex items-center gap-2"
            >
              Ver Proyectos
              <ArrowRight size={18} />
            </button>

            <button
              onClick={onOpenMethodology}
              className="px-6 py-3 rounded-xl border border-white/20 hover:border-cyan-400 text-white transition-all duration-300"
            >
              Nuestra Metodología
            </button>
          </div>
        </div>

        {/* LOGO circular container */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end z-10" id="hero-media">
          <div className="relative group">
            {/* Glow detrás del logo */}
            <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-cyan-500 via-blue-500 to-purple-500 opacity-30 blur-md group-hover:opacity-45 transition duration-500" />

            {/* Luminous hardware border simulation */}
            <div className="absolute inset-0 rounded-full border border-white/10" />

            {/* Inner circular container */}
            <div className="relative w-76 h-76 sm:w-86 sm:h-86 md:w-96 md:h-96 rounded-full overflow-hidden border border-white/10 bg-white flex items-center justify-center p-8 shadow-[inset_0_4px_30px_rgba(0,0,0,0.05)]">
              <img
                src="/src/assets/images/greypo.png"
                alt="Allende & Avancini"
                className="w-full h-full object-contain select-none transition-all duration-500 group-hover:scale-105"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}