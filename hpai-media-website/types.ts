import React from 'react';

export interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
}

// FIX: Add missing 'Project' interface to resolve type error in ProjectCard.tsx.
export interface Project {
  image: string;
  title: string;
  category: string;
  description: string;
}
