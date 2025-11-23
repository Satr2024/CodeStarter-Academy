import React, { useState } from 'react';
import { Menu, X, Code2 } from 'lucide-react';
import { Button } from './Button';

interface HeaderProps {
  onNavigate: (page: string) => void;
  activePage: string;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, activePage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Accueil' },
    { id: 'courses', label: 'Cours' },
    { id: 'projects', label: 'Projets' },
    { id: 'dashboard', label: 'Progression' },
  ];

  const handleNav = (id: string) => {
    onNavigate(id);
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-white border-b border-slate-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => handleNav('home')}>
            <Code2 className="h-8 w-8 text-brand-600" />
            <span className="ml-2 text-xl font-bold text-slate-900 tracking-tight">CodeStarter Academy</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`text-sm font-medium transition-colors ${
                  activePage === item.id ? 'text-brand-600' : 'text-slate-600 hover:text-brand-600'
                }`}
              >
                {item.label}
              </button>
            ))}
            <Button size="sm" onClick={() => handleNav('login')}>Connexion</Button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-600 hover:text-slate-900 p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-brand-600 hover:bg-slate-50 w-full text-left"
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 pb-2">
              <Button className="w-full" onClick={() => handleNav('login')}>Connexion</Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};