import React from 'react';
import { Github, Mail, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">CodeStarter Academy</h3>
            <p className="text-slate-400 text-sm">
              La plateforme gratuite pour apprendre à coder sans prise de tête. 
              Conçu pour les débutants, par des passionnés.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Liens Rapides</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-brand-400">À propos</a></li>
              <li><a href="#" className="hover:text-brand-400">Cours</a></li>
              <li><a href="#" className="hover:text-brand-400">Projets</a></li>
              <li><a href="#" className="hover:text-brand-400">Confidentialité</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
            <div className="flex items-center gap-2 text-sm mb-2">
              <Mail size={16} />
              <span>benit800@gmail.com</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Github size={16} />
              <span>@BenitMadimba</span>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>&copy; 2025 Benit Madimba. Tous droits réservés.</p>
          <p className="flex items-center gap-1 mt-2 md:mt-0">
            Fait avec <Heart size={14} className="text-red-500" fill="currentColor" /> pour les futurs développeurs.
          </p>
        </div>
      </div>
    </footer>
  );
};