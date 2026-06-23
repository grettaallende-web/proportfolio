/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { X, LogOut, Plus, Edit2, Trash2, Key, HelpCircle, Save, Globe } from 'lucide-react';
import { Project } from '../types';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  projects: Project[];
  onAddProject: (project: Omit<Project, 'id' | 'createdAt'>) => void;
  onUpdateProject: (id: string, updated: Partial<Project>) => void;
  onDeleteProject: (id: string) => void;
  isAdminLoggedIn: boolean;
  setIsAdminLoggedIn: (loggedIn: boolean) => void;
  isSecretValidated: boolean;
  setIsSecretValidated: (validated: boolean) => void;
}

export default function AdminPanel({
  isOpen,
  onClose,
  projects,
  onAddProject,
  onUpdateProject,
  onDeleteProject,
  isAdminLoggedIn,
  setIsAdminLoggedIn,
  isSecretValidated,
  setIsSecretValidated
}: AdminPanelProps) {
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [secretWordInput, setSecretWordInput] = useState('');
  const [secretErrorMsg, setSecretErrorMsg] = useState('');
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);

  const SECRET_KEY = atob("UEVQSU5P"); // PEPINO

  const handleSecretSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (secretWordInput.trim().toUpperCase() === SECRET_KEY) {
      setIsSecretValidated(true);
      setSecretErrorMsg('');
    } else {
      setSecretErrorMsg('Palabra secreta incorrecta. Por favor, inténtelo de nuevo.');
    }
  };

  // Form states
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [subCategory, setSubCategory] = useState('');
  const [year, setYear] = useState('2024');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [tagsCsv, setTagsCsv] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);

  // Default preselected premium images generated in system
  const defaultImages = [
    { name: 'Rascacielos Geométrico', path: '/src/assets/images/skyscraper_project_1782139164146.jpg' },
    { name: 'Interfaz NeoBank', path: '/src/assets/images/neobank_project_1782139179201.jpg' },
    { name: 'Lumina Smart Hub', path: '/src/assets/images/smarthub_project_1782139192028.jpg' },
    { name: 'UX Visionary App', path: '/src/assets/images/ux_visionary_project_1782139245431.jpg' },
    { name: 'Smartphone de Lujo', path: '/src/assets/images/luxury_phone_project_1782139204099.jpg' },
    { name: 'Red Neural AI', path: '/src/assets/images/ai_connection_project_1782139232935.jpg' },
    { name: 'Plano Blueprint 3D', path: '/src/assets/images/architect_project_1782139217041.jpg' }
  ];

  if (!isOpen) return null;

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (password === 'admin123' || password === 'admin') {
      setIsAdminLoggedIn(true);
      setErrorMsg('');
    } else {
      setErrorMsg('Contraseña incorrecta. Utilice "admin123" para acceder.');
    }
  };

  const handleQuickLogin = () => {
    setIsAdminLoggedIn(true);
    setErrorMsg('');
  };

  const startEdit = (proj: Project) => {
    setEditingProjectId(proj.id);
    setIsAddingNew(false);
    setTitle(proj.title);
    setCategory(proj.category);
    setSubCategory(proj.subCategory || '');
    setYear(proj.year);
    setDescription(proj.description);
    setImageUrl(proj.image);
    setTagsCsv(proj.tags.join(', '));
    setIsFeatured(proj.isFeatured);
  };

  const startAddNew = () => {
    setIsAddingNew(true);
    setEditingProjectId(null);
    setTitle('');
    setCategory('DEVELOPMENT • NEW');
    setSubCategory('CLOUD');
    setYear('2024');
    setDescription('');
    setImageUrl(defaultImages[0].path);
    setTagsCsv('REACT, TYPESCRIPT, FRONTEND');
    setIsFeatured(false);
  };

  const cancelForm = () => {
    setIsAddingNew(false);
    setEditingProjectId(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title || !description || !category) {
      alert('Por favor complete los campos obligatorios.');
      return;
    }

    const tagsArray = tagsCsv
      .split(',')
      .map(tag => tag.trim().toUpperCase())
      .filter(tag => tag.length > 0);

    const projectData = {
      title,
      category,
      subCategory,
      year,
      description,
      image: imageUrl || defaultImages[1].path,
      tags: tagsArray,
      isFeatured,
      externalUrl: 'https://github.com'
    };

    if (isAddingNew) {
      onAddProject(projectData);
    } else if (editingProjectId) {
      onUpdateProject(editingProjectId, projectData);
    }

    // Success reset
    setIsAddingNew(false);
    setEditingProjectId(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto" id="admin-panel-overlay">
      {/* Background dark backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/85 backdrop-blur-md"
      />

      {/* Admin Panel Body Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-4xl bg-surface-low border border-outline-variant/30 rounded-2xl overflow-hidden shadow-2xl z-10 flex flex-col my-8 max-h-[90vh]"
        id="admin-panel-container"
      >
        {/* Glow ambient lines */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-secondary to-tertiary" />

        {/* LOGIN SCREEN if not logged in */}
        {!isAdminLoggedIn ? (
          !isSecretValidated ? (
            /* PRE-VALIDATION SECRET WORD SCREEN */
            <div className="p-8 sm:p-12 space-y-8 flex flex-col justify-center items-center min-h-[400px]">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-tertiary/10 text-tertiary border border-tertiary/20 mb-3">
                  <Key className="w-7 h-7" />
                </div>
                <h3 className="font-sans font-extrabold text-2xl text-white">
                  Verificación de Seguridad
                </h3>
                <p className="font-sans text-xs sm:text-sm text-on-surface-variant max-w-sm">
                  Esta es un área restringida. Por favor, introduzca la palabra secreta para continuar.
                </p>
              </div>

              <form onSubmit={handleSecretSubmit} className="w-full max-w-sm space-y-4">
                <div className="space-y-1.5">
                  <label className="font-mono text-[10px] font-bold tracking-widest text-on-surface-variant uppercase block">
                    Introduce la palabra secreta
                  </label>
                  <input
                    type="text"
                    placeholder="Escriba la palabra secreta..."
                    value={secretWordInput}
                    onChange={(e) => setSecretWordInput(e.target.value)}
                    className="w-full px-4 py-3 bg-[#10131b] border border-outline-variant/50 rounded-xl font-sans text-sm text-white focus:outline-none focus:border-tertiary focus:ring-1 focus:ring-tertiary transition-all duration-300"
                    required
                  />
                </div>

                {secretErrorMsg && (
                  <p className="font-sans text-xs font-semibold text-rose-400 animate-pulse text-center">
                    {secretErrorMsg}
                  </p>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-tertiary text-black font-sans font-bold text-sm hover:bg-white hover:text-black transition-all duration-300 cursor-pointer shadow-[0_0_12px_rgba(0,220,229,0.2)]"
                  >
                    Continuar
                  </button>
                </div>
              </form>
              
              <button 
                onClick={onClose}
                className="text-xs text-on-surface-variant hover:text-white font-mono uppercase tracking-widest"
              >
                Cancelar
              </button>
            </div>
          ) : (
            /* LOGIN SCREEN if not logged in */
            <div className="p-8 sm:p-12 space-y-8 flex flex-col justify-center items-center min-h-[400px]">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#adc7ff]/10 text-primary border border-primary/20 mb-3">
                  <Key className="w-7 h-7" />
                </div>
                <h3 className="font-sans font-extrabold text-2xl text-white">
                  Consola de Administración
                </h3>
                <p className="font-sans text-xs sm:text-sm text-on-surface-variant max-w-sm">
                  Inicie sesión como <b>Allende & Avancini</b> para gestionar los proyectos de de alto impacto.
                </p>
              </div>

              <form onSubmit={handleLogin} className="w-full max-w-sm space-y-4">
                <div className="space-y-1.5">
                  <label className="font-mono text-[10px] font-bold tracking-widest text-on-surface-variant uppercase block">
                    Contraseña de Acceso
                  </label>
                  <input
                    type="password"
                    placeholder='Pruebe con "admin123" o presione Autenticar'
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 bg-[#10131b] border border-outline-variant/50 rounded-xl font-sans text-sm text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300"
                    required
                  />
                </div>

                {errorMsg && (
                  <p className="font-sans text-xs font-semibold text-rose-400 animate-pulse text-center">
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-col gap-2.5 pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-primary text-on-primary font-sans font-bold text-sm hover:bg-white transition-all duration-300 cursor-pointer"
                  >
                    Confirmar Contraseña
                  </button>
                  
                  <button
                    type="button"
                    onClick={handleQuickLogin}
                    className="w-full py-2.5 rounded-xl border border-dashed border-outline-variant/60 text-[#8b90a0] hover:text-white hover:border-white font-sans font-bold text-xs transition-all duration-300 cursor-pointer"
                  >
                    Autenticar con un Clic (Review Rápida)
                  </button>
                </div>
              </form>
              
              <button 
                onClick={onClose}
                className="text-xs text-on-surface-variant hover:text-white font-mono uppercase tracking-widest"
              >
                Cancelar
              </button>
            </div>
          )
        ) : (
          /* DASHBOARD VIEW if logged in */
          <div className="flex flex-col overflow-hidden h-full max-h-[85vh]">
            {/* Header Area */}
            <div className="p-6 border-b border-outline-variant/30 flex items-center justify-between">
              <div className="space-y-1">
                <span className="font-mono text-[9px] font-bold tracking-widest text-primary uppercase block">
                  Autenticado como Allende & Avancini
                </span>
                <h3 className="font-sans font-extrabold text-lg sm:text-xl text-white">
                  Gestión de Portfolio
                </h3>
              </div>

              <div className="flex items-center gap-2">
                {!isAddingNew && !editingProjectId && (
                  <button
                    onClick={startAddNew}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-primary text-on-primary font-sans font-bold text-xs hover:bg-white transition-all duration-300 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Añadir</span>
                  </button>
                )}
                
                <button
                  onClick={() => setIsAdminLoggedIn(false)}
                  className="p-2 text-rose-400 hover:bg-rose-500/10 rounded-lg hover:text-rose-300 transition-colors cursor-pointer"
                  title="Cerrar Sesión"
                >
                  <LogOut className="w-4 h-4" />
                </button>

                <button
                  onClick={onClose}
                  className="p-2 text-on-surface-variant hover:text-white hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Main Area: Split or view projects / form */}
            <div className="flex-grow overflow-y-auto p-6 space-y-6">
              {isAddingNew || editingProjectId ? (
                /* CREATE / EDIT FORM VIEW */
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="bg-white/[0.02] border border-white/5 p-4 rounded-xl mb-4 text-xs text-[#8b90a0] font-mono leading-normal">
                    💡 <b>Tip de Creación:</b> Las imágenes de alta definición pre-generadas por la Inteligencia Artificial de Google AI Studio están listadas abajo para que puedas asignarlas con un clic.
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Title */}
                    <div className="space-y-1">
                      <label className="font-mono text-[9px] font-bold tracking-widest text-on-surface-variant uppercase block">
                        Título del Proyecto *
                      </label>
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Ej. NeoBank Enterprise Core"
                        className="w-full px-3 py-2 bg-[#10131b] border border-outline-variant/40 rounded-lg text-white font-sans text-sm focus:outline-none focus:border-primary"
                        required
                      />
                    </div>

                    {/* Category Label */}
                    <div className="space-y-1">
                      <label className="font-mono text-[9px] font-bold tracking-widest text-on-surface-variant uppercase block">
                        Categoría de Filtro (Ej. FINTECH, AI • SAAS) *
                      </label>
                      <input
                        type="text"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        placeholder="Ej. DIGITAL PRODUCT o MOBILE FIRST"
                        className="w-full px-3 py-2 bg-[#10131b] border border-outline-variant/40 rounded-lg text-white font-sans text-sm focus:outline-none focus:border-primary"
                        required
                      />
                    </div>

                    {/* Sub Category */}
                    <div className="space-y-1">
                      <label className="font-mono text-[9px] font-bold tracking-widest text-on-surface-variant uppercase block">
                        Subcategoría Técnica
                      </label>
                      <input
                        type="text"
                        value={subCategory}
                        onChange={(e) => setSubCategory(e.target.value)}
                        placeholder="Ej. DEVELOPMENT o REFINED UI"
                        className="w-full px-3 py-2 bg-[#10131b] border border-outline-variant/40 rounded-lg text-white font-sans text-sm focus:outline-none focus:border-primary"
                      />
                    </div>

                    {/* Year/Timeframe */}
                    <div className="space-y-1">
                      <label className="font-mono text-[9px] font-bold tracking-widest text-on-surface-variant uppercase block">
                        Año o Marco de Tiempo
                      </label>
                      <input
                        type="text"
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                        placeholder="Ej. 2024 o 24/7"
                        className="w-full px-3 py-2 bg-[#10131b] border border-outline-variant/40 rounded-lg text-white font-sans text-sm focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-1">
                    <label className="font-mono text-[9px] font-bold tracking-widest text-on-surface-variant uppercase block">
                      Descripción del Proyecto *
                    </label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Describa el impacto, la arquitectura y las soluciones implementadas..."
                      rows={3}
                      className="w-full px-3 py-2 bg-[#10131b] border border-outline-variant/40 rounded-lg text-white font-sans text-sm focus:outline-none focus:border-primary resize-none"
                      required
                    />
                  </div>

                  {/* Image URL with preselected options list */}
                  <div className="space-y-2">
                    <label className="font-mono text-[9px] font-bold tracking-widest text-on-surface-variant uppercase block">
                      Imagen del Proyecto
                    </label>
                    
                    {/* Visual Asset selector */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
                      {defaultImages.map((imgOpt, oi) => {
                        const isSelected = imageUrl === imgOpt.path;
                        return (
                          <div
                            key={oi}
                            onClick={() => setImageUrl(imgOpt.path)}
                            className={`p-1 rounded-lg border cursor-pointer overflow-hidden transition-all duration-300 ${
                              isSelected ? 'border-primary bg-primary/10' : 'border-[#272a32] bg-surface-low hover:border-outline-variant'
                            }`}
                          >
                            <img
                              src={imgOpt.path}
                              alt={imgOpt.name}
                              referrerPolicy="no-referrer"
                              className="w-full h-8 object-cover rounded"
                            />
                            <div className="text-[8px] font-mono text-center truncate text-on-surface-variant/70 mt-1">
                              {imgOpt.name}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <input
                      type="text"
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      placeholder="/src/assets/images/... o cualquier URL de imagen externa"
                      className="w-full px-3 py-2 bg-[#10131b] border border-outline-variant/40 rounded-lg text-white font-sans text-sm focus:outline-none focus:border-primary text-xs"
                    />
                  </div>

                  {/* Tech stack separation */}
                  <div className="space-y-1">
                    <label className="font-mono text-[9px] font-bold tracking-widest text-on-surface-variant uppercase block">
                      Tecnologías Clave (Separadas por comas)
                    </label>
                    <input
                      type="text"
                      value={tagsCsv}
                      onChange={(e) => setTagsCsv(e.target.value)}
                      placeholder="Ej. REACT, TAILWIND, TYPESCRIPT"
                      className="w-full px-3 py-2 bg-[#10131b] border border-outline-variant/40 rounded-lg text-white font-sans text-sm focus:outline-none focus:border-primary"
                    />
                  </div>

                  {/* Featured inside Landing? */}
                  <div className="flex items-center gap-2 pt-2">
                    <input
                      type="checkbox"
                      id="isFeatured"
                      checked={isFeatured}
                      onChange={(e) => setIsFeatured(e.target.checked)}
                      className="w-4 h-4 accent-primary"
                    />
                    <label htmlFor="isFeatured" className="font-mono text-[10px] font-bold tracking-wider text-white uppercase select-none cursor-pointer">
                      ¿Destacado en la Pantalla de Inicio?
                    </label>
                  </div>

                  {/* Bottom Actions Form */}
                  <div className="flex items-center justify-end gap-3 pt-4 border-t border-outline-variant/30">
                    <button
                      type="button"
                      onClick={cancelForm}
                      className="px-4 py-2 bg-transparent text-on-surface border border-outline-variant/40 hover:bg-white/5 rounded-lg text-xs font-semibold"
                    >
                      Cancelar
                    </button>
                    
                    <button
                      type="submit"
                      className="flex items-center gap-1.5 px-5 py-2 bg-primary text-on-primary hover:bg-white transition-all duration-300 rounded-lg text-xs font-bold font-sans"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>{isAddingNew ? 'Añadir Proyecto' : 'Guardar Cambios'}</span>
                    </button>
                  </div>
                </form>
              ) : (
                /* PROJECTS LIST VIEW */
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-[#8b90a0] font-mono pb-2 border-b border-[#272a32]">
                    <span>PROYECTOS REGISTRADOS ({projects.length})</span>
                    <span>ACCIONES</span>
                  </div>

                  <div className="space-y-2.5 max-h-[50vh] overflow-y-auto pr-1">
                    {projects.map((proj) => (
                      <div
                        key={proj.id}
                        className="p-3.5 rounded-xl border border-outline-variant/20 hover:border-outline-variant/50 bg-white/[0.01] hover:bg-white/[0.03] flex items-center justify-between gap-3 transition-all duration-300"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={proj.image}
                            alt={proj.title}
                            referrerPolicy="no-referrer"
                            className="w-12 h-10 object-cover rounded-md flex-shrink-0"
                          />
                          <div className="min-w-0">
                            <h4 className="font-sans font-extrabold text-[#ffffff] text-sm truncate">
                              {proj.title}
                            </h4>
                            <div className="flex flex-wrap items-center gap-1.5 mt-1">
                              <span className="font-mono text-[8px] text-[#34d399] uppercase bg-surface-lowest px-1.5 py-0.5 rounded">
                                {proj.category}
                              </span>
                              {proj.isFeatured && (
                                <span className="font-mono text-[8px] text-tertiary bg-tertiary/10 border border-tertiary/20 px-1.5 py-0.5 rounded">
                                  DESTACADO
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => startEdit(proj)}
                            className="p-2 text-primary hover:bg-primary/10 rounded-lg hover:text-white transition-all cursor-pointer"
                            title="Editar Proyecto"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          
                          <button
                            onClick={() => {
                              if (confirm('¿Está seguro de eliminar este proyecto del catálogo?')) {
                                onDeleteProject(proj.id);
                              }
                            }}
                            className="p-2 text-rose-400 hover:bg-rose-500/10 rounded-lg hover:text-rose-300 transition-all cursor-pointer"
                            title="Eliminar"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
