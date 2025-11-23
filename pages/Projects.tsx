import React from 'react';
import { PROJECTS } from '../constants';
import { Button } from '../components/Button';
import { FolderGit2, Tag } from 'lucide-react';

export const Projects: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-slate-900">Projets Pratiques</h1>
        <p className="mt-4 text-lg text-slate-500">Mets en pratique ce que tu as appris.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project) => (
          <div key={project.id} className="bg-white rounded-xl shadow-sm border border-slate-100 flex flex-col p-6">
            <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-brand-50 rounded text-brand-600">
                    <FolderGit2 size={24} />
                </div>
                <h3 className="font-bold text-lg">{project.title}</h3>
            </div>
            <p className="text-slate-500 mb-6 flex-grow">{project.description}</p>
            
            <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map(tag => (
                    <span key={tag} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                        <Tag size={12} className="mr-1"/> {tag}
                    </span>
                ))}
            </div>

            <Button variant="outline" className="w-full">Voir les détails</Button>
          </div>
        ))}
      </div>
    </div>
  );
};