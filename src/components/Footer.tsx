/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface FooterProps {
  onContactClick: () => void;
}

export default function Footer({ onContactClick }: FooterProps) {
  return (
    <footer className="w-full bg-[#0a0c10] border-t border-outline-variant/30 py-12 mt-16" id="app-footer">
      <div className="max-w-[1280px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side: Brand Credits */}
        <div className="text-center md:text-left space-y-1" id="footer-credits">
          <div className="font-sans font-extrabold text-[#ffffff] tracking-wider uppercase text-xs sm:text-sm">
            PROPORTFOLIO
          </div>
          <div className="text-[11px] sm:text-xs text-on-surface-variant/80 font-sans tracking-wide">
            © 2024 ProPortfolio. Desarrollado por{' '}
            <span className="text-primary font-semibold hover:underline cursor-pointer">
              Allende & Avancini
            </span>. Todos los derechos reservados.
          </div>
        </div>

        {/* Right Side: Quick Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 font-sans text-xs font-semibold tracking-wide" id="footer-links">
          <a
            href="#privacidad"
            onClick={(e) => {
              e.preventDefault();
              alert('Política de Privacidad: Garantizamos la seguridad e inviolabilidad de sus datos y credenciales profesionales.');
            }}
            className="text-on-surface-variant hover:text-[#ffffff] transition-colors duration-300"
          >
            Privacidad
          </a>
          
          <button
            onClick={onContactClick}
            className="text-on-surface-variant hover:text-[#ffffff] transition-colors duration-300 cursor-pointer"
          >
            Contacto
          </button>
          
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="text-on-surface-variant hover:text-primary transition-colors duration-300"
          >
            LinkedIn
          </a>
        </div>

      </div>
    </footer>
  );
}
