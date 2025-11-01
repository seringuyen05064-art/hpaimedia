import React from 'react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="group relative overflow-hidden rounded-lg shadow-lg h-80">
      <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent"></div>
      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <p className="text-sm font-semibold text-indigo-300">{project.category}</p>
        <h3 className="text-xl font-bold text-white mt-1">{project.title}</h3>
        <div className="mt-4 max-h-0 opacity-0 group-hover:max-h-40 group-hover:opacity-100 transition-all duration-500 ease-in-out">
          <p className="text-gray-200 text-sm">{project.description}</p>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;