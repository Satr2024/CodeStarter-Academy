import React, { useEffect, useState } from 'react';
import { getProgress } from '../services/storageService';
import { UserProgress } from '../types';
import { BADGES, COURSES } from '../constants';
import { Trophy, Flame, BookOpen, Target } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const [progress, setProgress] = useState<UserProgress | null>(null);

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  if (!progress) return <div>Chargement...</div>;

  const totalLessons = COURSES.reduce((acc, course) => acc + course.lessons.length, 0);
  const percentComplete = totalLessons > 0 ? Math.round((progress.completedLessons.length / totalLessons) * 100) : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-slate-900 mb-8">Ton Tableau de Bord</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-full">
                <Target size={24} />
            </div>
            <div>
                <p className="text-slate-500 text-sm">Progression Globale</p>
                <p className="text-2xl font-bold">{percentComplete}%</p>
            </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="p-3 bg-green-100 text-green-600 rounded-full">
                <BookOpen size={24} />
            </div>
            <div>
                <p className="text-slate-500 text-sm">Leçons Terminées</p>
                <p className="text-2xl font-bold">{progress.completedLessons.length}</p>
            </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="p-3 bg-orange-100 text-orange-600 rounded-full">
                <Flame size={24} />
            </div>
            <div>
                <p className="text-slate-500 text-sm">Série (Streak)</p>
                <p className="text-2xl font-bold">{progress.streak} Jours</p>
            </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="p-3 bg-purple-100 text-purple-600 rounded-full">
                <Trophy size={24} />
            </div>
            <div>
                <p className="text-slate-500 text-sm">Badges</p>
                <p className="text-2xl font-bold">{progress.badges.length}</p>
            </div>
        </div>
      </div>

      {/* Badges Section */}
      <div className="mb-12">
        <h2 className="text-xl font-bold text-slate-900 mb-6">Tes Trophées</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {BADGES.map(badge => {
                const isEarned = progress.badges.find(b => b.id === badge.id);
                return (
                    <div key={badge.id} className={`p-6 rounded-xl border text-center transition-all ${isEarned ? 'bg-white border-brand-200 shadow-sm' : 'bg-slate-50 border-slate-200 opacity-60 grayscale'}`}>
                        <div className="text-4xl mb-3">{badge.icon}</div>
                        <h3 className="font-bold text-slate-900">{badge.name}</h3>
                        <p className="text-xs text-slate-500 mt-2">{badge.description}</p>
                        {isEarned && <p className="text-xs text-green-600 font-bold mt-2">Obtenu !</p>}
                    </div>
                );
            })}
        </div>
      </div>

      {/* Continue Learning */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 mb-6">Continuer à apprendre</h2>
        <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
            {progress.completedLessons.length === 0 ? (
                <p className="text-slate-500">Tu n'as pas encore commencé de cours. Lance-toi !</p>
            ) : (
                <p className="text-slate-500">Bravo pour tes progrès ! Retourne dans l'onglet "Cours" pour la suite.</p>
            )}
        </div>
      </div>
    </div>
  );
};