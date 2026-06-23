/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  category: string; // e.g., FINTECH, IOT, AI, MOBILE, TOOLS
  subCategory: string; // e.g., DESIGN, SAAS, ECOMMERCE, ARCHITECTURE
  year: string;
  description: string;
  image: string;
  tags: string[];
  isFeatured: boolean;
  featuredSize?: 'large' | 'small-top' | 'small-bottom'; // for the asymmetric landing grid
  externalUrl?: string;
  createdAt: number;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Competency {
  id: string;
  name: string;
  colorType: 'blue' | 'violet' | 'gray';
}
