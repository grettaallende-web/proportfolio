/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, CheckCircle2, Mail, MessageSquare, User } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      alert('Por favor, complete todos los campos.');
      return;
    }

    setLoading(true);
    // Simulate API call and success state
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="contact-modal-overlay">
      {/* Background overlay with strong blur */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/85 backdrop-blur-md"
      />

      {/* Modal Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 30 }}
        className="relative w-full max-w-lg bg-surface-low border border-outline-variant/30 rounded-2xl p-6 sm:p-8 overflow-hidden shadow-2xl z-10"
        id="contact-modal-container"
      >
        {/* Luminous light decoration */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 blur-[50px] pointer-events-none" />

        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-outline-variant/30 pb-4 mb-6">
          <div className="space-y-1">
            <span className="font-mono text-[9px] font-bold tracking-[0.2em] text-[#00dce5] uppercase block">
              Contacto ProPortfolio
            </span>
            <h3 className="font-sans font-extrabold text-xl sm:text-2xl text-white">
              Nueva Alianza Técnica
            </h3>
          </div>
          
          <button
            onClick={onClose}
            className="p-1.5 px-2.5 hover:bg-white/5 rounded-lg text-[#8b90a0] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body vs Submitted Message */}
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form
              key="contact-form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="space-y-4"
              id="contact-form-el"
            >
              {/* Name */}
              <div className="space-y-1.5">
                <label className="font-mono text-[9px] font-bold tracking-widest text-on-surface-variant uppercase flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-primary" />
                  Nombre Completo
                </label>
                <input
                  type="text"
                  placeholder="Ej. Sofia Rodriguez"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#10131b] border border-outline-variant/40 rounded-xl text-white font-sans text-sm focus:outline-none focus:border-primary transition-all duration-300"
                  required
                />
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="font-mono text-[9px] font-bold tracking-widest text-on-surface-variant uppercase flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-primary" />
                  Correo Eléctronico
                </label>
                <input
                  type="email"
                  placeholder="sofia@empresa.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#10131b] border border-outline-variant/40 rounded-xl text-white font-sans text-sm focus:outline-none focus:border-primary transition-all duration-300"
                  required
                />
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="font-mono text-[9px] font-bold tracking-widest text-on-surface-variant uppercase flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-primary" />
                  Propuesta / Mensaje
                </label>
                <textarea
                  placeholder="Detalle su propuesta, proyecto tecnológico o consulta de reclutamiento laboral..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-2.5 bg-[#10131b] border border-outline-variant/40 rounded-xl text-white font-sans text-sm focus:outline-none focus:border-primary transition-all duration-300 resize-none"
                  required
                />
              </div>

              {/* Send Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 mt-4 rounded-xl bg-[#3b82f6] hover:bg-white text-white hover:text-[#0b0e16] tracking-wider uppercase font-sans font-extrabold text-xs flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <span className="animate-spin w-4 h-4 border-2 border-current border-t-transparent rounded-full" />
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Enviar Mensaje</span>
                  </>
                )}
              </button>
            </motion.form>
          ) : (
            <motion.div
              key="success-message"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="py-12 space-y-4 text-center"
              id="submission-success-view"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#34d399]/10 text-[#34d399] border border-[#34d399]/20">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div className="space-y-1">
                <h4 className="font-sans font-extrabold text-white text-lg">
                  ¡Mensaje Enviado con Éxito!
                </h4>
                <p className="font-sans text-xs text-on-surface-variant max-w-sm mx-auto">
                  Gracias por contactar con <b>Allende & Avancini</b>. Nos comunicaremos con usted a la brevedad para evaluar esta nueva alianza técnica.
                </p>
              </div>

              <div className="pt-6">
                <button
                  onClick={handleReset}
                  className="px-5 py-2 rounded-xl border border-outline-variant/50 text-[#8b90a0] hover:text-white hover:border-white font-mono text-[10px] tracking-widest uppercase transition-all duration-300 cursor-pointer"
                >
                  Enviar otro mensaje
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
