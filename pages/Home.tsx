import React from 'react';
import { Button } from '../components/Button';
import { CheckCircle2, Code, Laptop, Smile, Terminal } from 'lucide-react';
import { COURSES } from '../constants';
import { useNavigate } from 'react-router-dom';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32 pt-20 px-4 sm:px-6 lg:px-8">
            <main className="mt-10 mx-auto max-w-7xl sm:mt-12 md:mt-16 lg:mt-20 xl:mt-28">
              <div className="sm:text-center lg:text-left">
                <h1 className="text-4xl tracking-tight font-extrabold text-slate-900 sm:text-5xl md:text-6xl">
                  <span className="block xl:inline">Apprends à coder,</span>{' '}
                  <span className="block text-brand-600 xl:inline">même si tu commences de zéro.</span>
                </h1>
                <p className="mt-3 text-base text-slate-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  Des cours gratuits, interactifs et faciles à comprendre. Rejoins CodeStarter Academy et construis tes premiers projets dès aujourd'hui.
                </p>
                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                  <div className="rounded-md shadow">
                    <Button size="lg" onClick={() => onNavigate('courses')}>
                      Commencer maintenant
                    </Button>
                  </div>
                  <div className="mt-3 sm:mt-0 sm:ml-3">
                    <Button variant="ghost" size="lg" onClick={() => onNavigate('projects')}>
                      Voir les projets
                    </Button>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 bg-brand-50 flex items-center justify-center">
            {/* Simple Illustration Placeholder */}
            <div className="p-8">
                <div className="bg-white p-6 rounded-xl shadow-xl max-w-md w-full border border-slate-100">
                    <div className="flex gap-2 mb-4">
                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>
                    <div className="space-y-2 font-mono text-sm">
                        <p className="text-brand-600"><span className="text-purple-600">function</span> <span className="text-blue-600">startCoding</span>() {'{'}</p>
                        <p className="pl-4 text-slate-600">const level = <span className="text-green-600">"Débutant"</span>;</p>
                        <p className="pl-4 text-slate-600">learn(<span className="text-green-600">"HTML"</span>);</p>
                        <p className="pl-4 text-slate-600">build(<span className="text-green-600">"Portfolio"</span>);</p>
                        <p className="pl-4 text-slate-600"><span className="text-purple-600">return</span> <span className="text-green-600">"Success!"</span>;</p>
                        <p className="text-brand-600">{'}'}</p>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900">Pourquoi apprendre ici ?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
              <div className="p-3 bg-green-100 rounded-full text-green-600 mb-4">
                <Smile size={32} />
              </div>
              <h3 className="text-lg font-bold mb-2">Simple pour débutants</h3>
              <p className="text-slate-500">Pas de jargon compliqué. Tout est expliqué étape par étape pour que tu comprennes tout.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
              <div className="p-3 bg-blue-100 rounded-full text-blue-600 mb-4">
                <CheckCircle2 size={32} />
              </div>
              <h3 className="text-lg font-bold mb-2">100% Gratuit</h3>
              <p className="text-slate-500">L'éducation doit être accessible. Accède à tous les cours et projets sans payer un centime.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
              <div className="p-3 bg-purple-100 rounded-full text-purple-600 mb-4">
                <Terminal size={32} />
              </div>
              <h3 className="text-lg font-bold mb-2">Exercices Interactifs</h3>
              <p className="text-slate-500">Écris du code directement dans ton navigateur et vois le résultat instantanément.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Course Previews */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-8">
                <h2 className="text-3xl font-extrabold text-slate-900">Commence un cours</h2>
                <Button variant="ghost" onClick={() => onNavigate('courses')}>Tout voir &rarr;</Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {COURSES.slice(0, 3).map((course) => (
                    <div key={course.id} className="border border-slate-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-brand-50 rounded text-brand-600">
                                <Code size={24} />
                            </div>
                            <h3 className="font-bold text-lg">{course.title}</h3>
                        </div>
                        <p className="text-slate-500 text-sm mb-6">{course.description}</p>
                        <div className="flex items-center justify-between mt-auto">
                            <span className="text-xs font-semibold bg-slate-100 px-2 py-1 rounded text-slate-600">{course.level}</span>
                            <span className="text-xs text-slate-400">{course.duration}</span>
                        </div>
                        <Button className="w-full mt-4" variant="outline" size="sm" onClick={() => navigate(`/lesson/${course.id}/${course.lessons[0]?.id || 'intro'}`)}>
                            Commencer
                        </Button>
                    </div>
                ))}
            </div>
        </div>
      </section>
    </div>
  );
};