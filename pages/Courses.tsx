import React from 'react';
import { COURSES } from '../constants';
import { Button } from '../components/Button';
import { Clock, BarChart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Courses: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">Nos Cours</h1>
        <p className="mt-4 text-lg text-slate-500">Choisis un sujet et commence ton aventure.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {COURSES.map((course) => (
          <div key={course.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden flex flex-col hover:border-brand-300 transition-colors">
            <div className="p-6 flex-grow">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-brand-50 rounded-lg text-brand-600">
                    {/* Placeholder for dynamic icon mapping if needed, simplified here */}
                    <span className="font-bold text-xl">{course.title.charAt(0)}</span>
                </div>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    course.level === 'Débutant' ? 'bg-green-100 text-green-800' : 
                    course.level === 'Intermédiaire' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                }`}>
                  {course.level}
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{course.title}</h3>
              <p className="text-slate-500 mb-6 line-clamp-2">{course.description}</p>
              
              <div className="flex items-center gap-4 text-sm text-slate-500 mb-6">
                <div className="flex items-center gap-1">
                    <Clock size={16} />
                    <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-1">
                    <BarChart size={16} />
                    <span>{course.lessons.length} Leçons</span>
                </div>
              </div>
            </div>
            <div className="p-6 pt-0 mt-auto">
              <Button 
                className="w-full" 
                onClick={() => {
                    if (course.lessons.length > 0) {
                        navigate(`/lesson/${course.id}/${course.lessons[0].id}`);
                    } else {
                        alert("Ce cours est en construction !");
                    }
                }}
              >
                Voir les leçons
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};