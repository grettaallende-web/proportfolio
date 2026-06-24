/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import skyscraperImg from './assets/images/skyscraper_project_1782139164146.jpg';
import uxImg from './assets/images/ux_visionary_project_1782139245431.jpg';
import neobankImg from './assets/images/neobank_project_1782139179201.jpg';
import smartHubImg from './assets/images/smarthub_project_1782139192028.jpg';
import aiImg from './assets/images/ai_connection_project_1782139232935.jpg';
import luxuryImg from './assets/images/luxury_phone_project_1782139204099.jpg';
import architectImg from './assets/images/architect_project_1782139217041.jpg';
import { Project, Stat, Competency } from './types';

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj_global_identity',
    title: 'Renovación de Identidad Global',
    category: 'CASE STUDY',
    subCategory: 'STRATEGY',
    year: '2024',
    description: 'Estrategia y ejecución para la marca líder en tecnología de construcción sostenible.',
    image: skyscraperImg,
    tags: ['BRANDING', 'SUSTAINABILITY', 'DESIGN SYSTEM'],
    isFeatured: true,
    featuredSize: 'large',
    externalUrl: 'https://github.com',
    createdAt: Date.now() - 100000000
  },
  {
    id: 'proj_ux_visionary',
    title: 'UX Visionary App',
    category: 'MOBILE FIRST',
    subCategory: 'FINTECH',
    year: '2024',
    description: 'Rediseñando la interacción bancaria para la generación Alpha.',
    image: uxImg,
    tags: ['FINANCIAL UX', 'INTERACTIVITY', 'IOS/ANDROID'],
    isFeatured: true,
    featuredSize: 'small-top',
    externalUrl: 'https://github.com',
    createdAt: Date.now() - 90000000
  },
  {
    id: 'proj_neobank_core',
    title: 'NeoBank Enterprise Core',
    category: 'FINTECH',
    subCategory: 'DEVELOPMENT',
    year: '2024',
    description: 'Plataforma de gestión bancaria de alta disponibilidad construida para procesar millones de transacciones con latencia mínima y seguridad de grado militar.',
    image: neobankImg,
    tags: ['SUPABASE', 'NEXT.JS 14', 'TYPESCRIPT'],
    isFeatured: false,
    externalUrl: 'https://github.com',
    createdAt: Date.now() - 80000000
  },
  {
    id: 'proj_lumina_hub',
    title: 'Lumina Smart Hub',
    category: 'IOT • DESIGN',
    subCategory: 'HARDWARE',
    year: '24/7',
    description: 'Sistema centralizado de control inteligente con interfaz táctil reactiva y aprendizaje automático.',
    image: smartHubImg,
    tags: ['REACT', 'TAILWIND'],
    isFeatured: false,
    externalUrl: 'https://github.com',
    createdAt: Date.now() - 70000000
  },
  {
    id: 'proj_cogniscale',
    title: 'CogniScale AI',
    category: 'AI • SAAS',
    subCategory: 'PROCESSING',
    year: '2024',
    description: 'API de procesamiento de lenguaje natural optimizada para análisis de sentimientos en tiempo real.',
    image: aiImg,
    tags: ['PYTHON', 'AWS'],
    isFeatured: false,
    externalUrl: 'https://github.com',
    createdAt: Date.now() - 60000000
  },
  {
    id: 'proj_vantablack',
    title: 'Vantablack Luxury',
    category: 'MOBILE • ECOMMERCE',
    subCategory: 'REFINED UI',
    year: '2024',
    description: 'Experiencia de compra móvil premium con animaciones fluidas e integración nativa de Apple Pay.',
    image: luxuryImg,
    tags: ['FLUTTER', 'POSTGRES'],
    isFeatured: false,
    externalUrl: 'https://github.com',
    createdAt: Date.now() - 50000000
  },
  {
    id: 'proj_archidraft',
    title: 'ArchiDraft Pro',
    category: 'TOOLS • ARCHITECTURE',
    subCategory: 'RUST ENGINE',
    year: '2024',
    description: 'Herramienta colaborativa para arquitectos que permite renderizado en tiempo real en la nube.',
    image: architectImg,
    tags: ['WEBGL', 'RUST'],
    isFeatured: false,
    externalUrl: 'https://github.com',
    createdAt: Date.now() - 40000000
  }
];

export const INITIAL_STATS: Stat[] = [
  { value: '12+', label: 'Años Experiencia' },
  { value: '150', label: 'Proyectos Activos' },
  { value: '98%', label: 'Satisfacción' },
  { value: '24/7', label: 'Soporte Estratégico' }
];

export const COMPETENCIES: Competency[] = [
  { id: '1', name: 'UI/UX DESIGN', colorType: 'gray' },
  { id: '2', name: 'BRAND STRATEGY', colorType: 'blue' },
  { id: '3', name: 'DIGITAL PRODUCT', colorType: 'gray' },
  { id: '4', name: 'SYSTEM DESIGN', colorType: 'gray' },
  { id: '5', name: 'ART DIRECTION', colorType: 'gray' },
  { id: '6', name: 'WEBGL DEVELOPMENT', colorType: 'gray' },
  { id: '7', name: 'CREATIVE CODING', colorType: 'violet' }
];
