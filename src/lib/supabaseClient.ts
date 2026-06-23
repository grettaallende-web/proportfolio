/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project } from '../types';

const SUPABASE_URL = (import.meta.env?.VITE_SUPABASE_URL as string) || '';
const SUPABASE_ANON_KEY = (import.meta.env?.VITE_SUPABASE_ANON_KEY as string) || '';

export const isSupabaseConfigured = !!SUPABASE_URL && !!SUPABASE_ANON_KEY;

const getHeaders = () => ({
  'apikey': SUPABASE_ANON_KEY,
  'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
  'Content-Type': 'application/json'
});

export async function getSupabaseProjects(): Promise<Project[]> {
  if (!isSupabaseConfigured) {
    throw new Error('Supabase is not configured');
  }
  
  const response = await fetch(`${SUPABASE_URL}/rest/v1/projects?select=*&order=createdAt.desc`, {
    headers: getHeaders()
  });
  
  if (!response.ok) {
    throw new Error(`Error fetching projects from Supabase: ${response.status} ${response.statusText}`);
  }
  
  return response.json();
}

export async function insertSupabaseProject(project: Omit<Project, 'id' | 'createdAt'>): Promise<Project> {
  if (!isSupabaseConfigured) {
    throw new Error('Supabase is not configured');
  }

  const id = `proj_${Date.now()}`;
  const createdAt = Date.now();
  const payload = { ...project, id, createdAt };

  const response = await fetch(`${SUPABASE_URL}/rest/v1/projects`, {
    method: 'POST',
    headers: {
      ...getHeaders(),
      'Prefer': 'return=representation'
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error(`Error inserting project into Supabase: ${response.status} ${response.statusText}`);
  }

  const result = await response.json();
  return result[0] || payload;
}

export async function updateSupabaseProject(id: string, fields: Partial<Project>): Promise<Project> {
  if (!isSupabaseConfigured) {
    throw new Error('Supabase is not configured');
  }

  const response = await fetch(`${SUPABASE_URL}/rest/v1/projects?id=eq.${id}`, {
    method: 'PATCH',
    headers: {
      ...getHeaders(),
      'Prefer': 'return=representation'
    },
    body: JSON.stringify(fields)
  });

  if (!response.ok) {
    throw new Error(`Error updating project in Supabase: ${response.status} ${response.statusText}`);
  }

  const result = await response.json();
  if (!result || result.length === 0) {
    throw new Error(`Project with id ${id} not found or not updated.`);
  }
  return result[0];
}

export async function deleteSupabaseProject(id: string): Promise<void> {
  if (!isSupabaseConfigured) {
    throw new Error('Supabase is not configured');
  }

  const response = await fetch(`${SUPABASE_URL}/rest/v1/projects?id=eq.${id}`, {
    method: 'DELETE',
    headers: getHeaders()
  });

  if (!response.ok) {
    throw new Error(`Error deleting project from Supabase: ${response.status} ${response.statusText}`);
  }
}
