/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';

// Seed initial data
import { INITIAL_PROJECTS, INITIAL_STATS } from './data';
import { Project } from './types';

// App Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedGrid from './components/FeaturedGrid';
import Stats from './components/Stats';
import Competencies from './components/Competencies';
import ProjectCatalog from './components/ProjectCatalog';
import Footer from './components/Footer';
import MethodologyModal from './components/MethodologyModal';
import AdminPanel from './components/AdminPanel';
import ContactModal from './components/ContactModal';
import ProjectDetailModal from './components/ProjectDetailModal';

// Supabase integrations
import {
  isSupabaseConfigured,
  getSupabaseProjects,
  insertSupabaseProject,
  updateSupabaseProject,
  deleteSupabaseProject
} from './lib/supabaseClient';

export default function App() {
  const [activeTab, setActiveTab] = useState<'inicio' | 'portafolio'>('inicio');
  const [projects, setProjects] = useState<Project[]>([]);
  const [stats, setStats] = useState(INITIAL_STATS);

  // Modal controls
  const [showMethodology, setShowMethodology] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [isSecretValidated, setIsSecretValidated] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Initialize projects database with Supabase (if configured) or localStorage support
  useEffect(() => {
    async function loadProjects() {
      if (isSupabaseConfigured) {
        try {
          console.log("Supabase is configured. Fetching projects from Supabase...");
          const dbProjects = await getSupabaseProjects();
          setProjects(dbProjects);
          // Sync to localStorage as cache/backup
          localStorage.setItem('proportfolio_projects', JSON.stringify(dbProjects));
          return;
        } catch (e) {
          console.error("Failed to load projects from Supabase. Falling back to local storage...", e);
        }
      }

      // Local storage fallback
      try {
        const stored = localStorage.getItem('proportfolio_projects');
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setProjects(parsed);
            return;
          }
        }
        
        // If none, seed with high quality defaults
        localStorage.setItem('proportfolio_projects', JSON.stringify(INITIAL_PROJECTS));
        setProjects(INITIAL_PROJECTS);
      } catch (e) {
        console.error("Local Storage is inaccessible, defaulting to memory state.", e);
        setProjects(INITIAL_PROJECTS);
      }
    }

    loadProjects();
  }, []);

  // Save changes helper for local fallback to avoid repetitive code
  const syncLocalDb = (updatedList: Project[]) => {
    setProjects(updatedList);
    try {
      localStorage.setItem('proportfolio_projects', JSON.stringify(updatedList));
    } catch (e) {
      console.error("Unable to persist to Database", e);
    }
  };

  // CRUD DB Implementations
  const handleAddProject = async (newProj: Omit<Project, 'id' | 'createdAt'>) => {
    if (isSupabaseConfigured) {
      try {
        const added = await insertSupabaseProject(newProj);
        const updated = [added, ...projects];
        setProjects(updated);
        localStorage.setItem('proportfolio_projects', JSON.stringify(updated));
        return;
      } catch (e) {
        console.error("Failed to insert project into Supabase. Doing local fallback...", e);
      }
    }

    const freshProject: Project = {
      ...newProj,
      id: `proj_custom_${Date.now()}`,
      createdAt: Date.now()
    };
    const updated = [freshProject, ...projects];
    syncLocalDb(updated);
  };

  const handleUpdateProject = async (id: string, updatedFields: Partial<Project>) => {
    if (isSupabaseConfigured) {
      try {
        const updatedProj = await updateSupabaseProject(id, updatedFields);
        const updated = projects.map(p => (p.id === id ? updatedProj : p));
        setProjects(updated);
        localStorage.setItem('proportfolio_projects', JSON.stringify(updated));
        return;
      } catch (e) {
        console.error("Failed to update project in Supabase. Doing local fallback...", e);
      }
    }

    const updated = projects.map(p => {
      if (p.id === id) {
        return { ...p, ...updatedFields };
      }
      return p;
    });
    syncLocalDb(updated);
  };

  const handleDeleteProject = async (id: string) => {
    if (isSupabaseConfigured) {
      try {
        await deleteSupabaseProject(id);
        const updated = projects.filter(p => p.id !== id);
        setProjects(updated);
        localStorage.setItem('proportfolio_projects', JSON.stringify(updated));
        if (selectedProject?.id === id) {
          setSelectedProject(null);
        }
        return;
      } catch (e) {
        console.error("Failed to delete project from Supabase. Doing local fallback...", e);
      }
    }

    const updated = projects.filter(p => p.id !== id);
    syncLocalDb(updated);
    
    // Close detail modal if currently active
    if (selectedProject?.id === id) {
      setSelectedProject(null);
    }
  };

  // Handle secret route /mi-logincito-bonito
  useEffect(() => {
    const checkSecretRoute = () => {
      if (window.location.pathname === '/mi-logincito-bonito') {
        setShowAdmin(true);
      }
    };
    checkSecretRoute();
    window.addEventListener('popstate', checkSecretRoute);
    return () => window.removeEventListener('popstate', checkSecretRoute);
  }, []);

  // Reset URL to / when closing the admin modal
  useEffect(() => {
    if (!showAdmin && window.location.pathname === '/mi-logincito-bonito') {
      window.history.pushState({}, '', '/');
    }
  }, [showAdmin]);

  // Dynamic SEO Title and Meta Description
  useEffect(() => {
    const titleMap = {
      inicio: 'Inicio | Allende & Avancini - ProPortfolio',
      portafolio: 'Portafolio | Allende & Avancini - ProPortfolio'
    };
    
    document.title = titleMap[activeTab];
    
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    
    const descMap = {
      inicio: 'Allende & Avancini ProPortfolio - Un portafolio ejecutivo de alto impacto para diseñadores y desarrolladores de software de elite, con estética glassmorphic de vanguardia.',
      portafolio: 'Explore el catálogo completo de proyectos tecnológicos y de diseño de alto impacto de Allende & Avancini.'
    };
    
    metaDescription.setAttribute('content', descMap[activeTab]);
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-[#10131b] text-[#e0e2ed] flex flex-col justify-between overflow-x-hidden selection:bg-primary/30 font-sans">
      
      {/* Premium background grid mesh decoration overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29370d_1px,transparent_1px),linear-gradient(to_bottom,#1f29370d_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-0" />

      <div className="flex-grow z-10 flex flex-col" id="app-structure">
        {/* Navigation Bar */}
        <Navbar
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setActiveTab(tab);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          isAdminLoggedIn={isAdminLoggedIn}
          onAdminClick={() => setShowAdmin(true)}
        />

        {/* Dynamic Multi-screen layout with motion animations */}
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            {activeTab === 'inicio' ? (
              <motion.div
                key="inicio-tab"
                initial={{ opacity: 0, scale: 0.99, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.99, y: -10 }}
                transition={{ duration: 0.4 }}
              >
                {/* Hero Space */}
                <Hero
                  onExploreProjects={() => {
                    setActiveTab('portafolio');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onOpenMethodology={() => setShowMethodology(true)}
                />

                {/* Asymmetric 3-Card Portfolio Showcase */}
                <FeaturedGrid
                  projects={projects}
                  onExploreAll={() => {
                    setActiveTab('portafolio');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onSelectProject={(proj) => setSelectedProject(proj)}
                />

                {/* Corporate stats figures counter */}
                <Stats stats={stats} />

                {/* Nuclear competencies tags bar */}
                <Competencies />
              </motion.div>
            ) : (
              <motion.div
                key="portafolio-tab"
                initial={{ opacity: 0, scale: 0.99, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.99, y: -10 }}
                transition={{ duration: 0.4 }}
              >
                {/* Categorized and filtrable full catalog */}
                <ProjectCatalog
                  projects={projects}
                  onSelectProject={(proj) => setSelectedProject(proj)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Brand footer bar */}
        <Footer onContactClick={() => setShowContact(true)} />
      </div>

      {/* MODALS SCREEN LIST */}
      <AnimatePresence>
        {/* Project detail viewer */}
        {selectedProject && (
          <ProjectDetailModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}

        {/* Methodology flow info */}
        {showMethodology && (
          <MethodologyModal
            isOpen={showMethodology}
            onClose={() => setShowMethodology(false)}
          />
        )}

        {/* Contact form dialog */}
        {showContact && (
          <ContactModal
            isOpen={showContact}
            onClose={() => setShowContact(false)}
          />
        )}

        {/* Administration console (CRUD) */}
        {showAdmin && (
          <AdminPanel
            isOpen={showAdmin}
            onClose={() => setShowAdmin(false)}
            projects={projects}
            onAddProject={handleAddProject}
            onUpdateProject={handleUpdateProject}
            onDeleteProject={handleDeleteProject}
            isAdminLoggedIn={isAdminLoggedIn}
            setIsAdminLoggedIn={setIsAdminLoggedIn}
            isSecretValidated={isSecretValidated}
            setIsSecretValidated={setIsSecretValidated}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
