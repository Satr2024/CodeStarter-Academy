import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { COURSES } from '../constants';
import { completeLesson } from '../services/storageService';
import { askAiTutor } from '../services/geminiService';
import { Button } from '../components/Button';
import { ChevronLeft, Play, RotateCcw, CheckCircle, Lightbulb, Sparkles, MessageCircle, ArrowRight, XCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

export const Lesson: React.FC = () => {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  
  const course = COURSES.find(c => c.id === courseId);
  const currentLessonIndex = course?.lessons.findIndex(l => l.id === lessonId) ?? -1;
  const lesson = course?.lessons[currentLessonIndex];
  const nextLesson = course?.lessons[currentLessonIndex + 1];
  
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  useEffect(() => {
    if (lesson) {
      setCode(lesson.initialCode);
      setIsSuccess(false);
      setShowHint(false);
      setErrorMessage(null);
      setAiResponse('');
      updatePreview(lesson.initialCode);
    }
  }, [lesson]);

  const updatePreview = (sourceCode: string) => {
    // Basic wrapper for preview
    const fullHtml = `
      <html>
        <head>
            <style>body { font-family: sans-serif; padding: 1rem; }</style>
        </head>
        <body>${sourceCode}</body>
      </html>
    `;
    setOutput(fullHtml);
  };

  const handleCodeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newCode = e.target.value;
    setCode(newCode);
    updatePreview(newCode);
    if (isSuccess) setIsSuccess(false); // Reset success state if user edits code
    if (errorMessage) setErrorMessage(null);
  };

  const checkSolution = () => {
    if (!lesson) return;

    // Very naive check: does the code contain the solution keyword/pattern?
    // In a real app, we'd use AST parsing or more robust validation.
    const normalizedCode = code.replace(/\s+/g, '').toLowerCase();
    const normalizedSol = lesson.solutionCode.replace(/\s+/g, '').toLowerCase();

    if (normalizedCode.includes(normalizedSol)) {
      setIsSuccess(true);
      setErrorMessage(null);
      completeLesson(lesson.id);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } else {
      setIsSuccess(false);
      setErrorMessage("Ce n'est pas tout à fait ça. Vérifie bien la consigne ou utilise l'indice !");
    }
  };

  const goToNextLesson = () => {
    if (nextLesson) {
      navigate(`/lesson/${courseId}/${nextLesson.id}`);
    } else {
      navigate('/courses');
    }
  };

  const handleAskAi = async () => {
      if (!aiQuestion.trim()) return;
      setIsAiLoading(true);
      const answer = await askAiTutor(code, aiQuestion);
      setAiResponse(answer);
      setIsAiLoading(false);
  };

  if (!course || !lesson) {
    return <div className="p-8 text-center">Cours ou leçon introuvable.</div>;
  }

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] overflow-hidden">
      {/* Lesson Header */}
      <div className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
            <button onClick={() => navigate('/courses')} className="text-slate-500 hover:text-slate-900">
                <ChevronLeft />
            </button>
            <div>
                <h2 className="font-bold text-slate-800 hidden sm:block">{course.title}</h2>
                <p className="text-sm text-slate-500">{lesson.title}</p>
            </div>
        </div>
        <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setShowHint(!showHint)}>
                <Lightbulb size={16} className="mr-2" />
                Indice
            </Button>
            
            {isSuccess ? (
                <Button size="sm" onClick={goToNextLesson} className="bg-green-600 hover:bg-green-700 animate-bounce-subtle">
                    {nextLesson ? "Leçon Suivante" : "Terminer le cours"} <ArrowRight size={16} className="ml-2"/>
                </Button>
            ) : (
                <Button size="sm" onClick={checkSolution}>
                    Vérifier
                </Button>
            )}
        </div>
      </div>

      <div className="flex flex-grow overflow-hidden flex-col md:flex-row">
        {/* Left: Instructions */}
        <div className="w-full md:w-1/4 bg-white border-r border-slate-200 p-6 overflow-y-auto">
            <h3 className="font-bold text-lg mb-2">{lesson.title}</h3>
            
            {/* Context/Theory */}
            <div className="prose prose-sm prose-slate mb-6 text-slate-600">
                <p className="whitespace-pre-line">{lesson.description}</p>
            </div>
            
            {/* Instruction Box */}
            <div className={`border rounded-lg p-4 mb-6 transition-colors ${isSuccess ? 'bg-green-50 border-green-200' : 'bg-blue-50 border-blue-100'}`}>
                <h4 className={`font-semibold mb-2 text-sm flex items-center ${isSuccess ? 'text-green-800' : 'text-blue-800'}`}>
                    {isSuccess ? <CheckCircle size={16} className="mr-2" /> : <Play size={14} className="mr-2 fill-current" />}
                    {isSuccess ? "Très bien ! Tâche réussie." : "Ta mission :"}
                </h4>
                <p className={`text-sm ${isSuccess ? 'text-green-900' : 'text-blue-900'}`}>
                    {lesson.instruction}
                </p>
                {isSuccess && (
                   <p className="mt-3 text-xs text-green-700 font-bold uppercase tracking-wider">
                       Clique sur "Suivant" en haut pour continuer.
                   </p>
                )}
            </div>

            {/* Error Message */}
            {errorMessage && !isSuccess && (
                <div className="bg-red-50 border border-red-100 rounded-lg p-4 mb-6 animate-pulse">
                    <div className="flex items-start gap-2">
                         <XCircle size={16} className="text-red-500 mt-0.5 shrink-0" />
                         <p className="text-red-800 text-sm">{errorMessage}</p>
                    </div>
                </div>
            )}

            {/* Hint Box */}
            {showHint && (
                <div className="bg-yellow-50 border border-yellow-100 rounded-lg p-4 mb-6 animate-fade-in">
                    <p className="text-yellow-800 text-sm">💡 {lesson.hint}</p>
                </div>
            )}

            <div className="bg-slate-50 rounded-lg p-4 mt-auto">
                <h4 className="text-xs font-bold uppercase text-slate-400 mb-2">Besoin d'aide ?</h4>
                <Button variant="secondary" size="sm" className="w-full" onClick={() => setAiModalOpen(true)}>
                    <Sparkles size={16} className="mr-2" />
                    Demander à l'IA
                </Button>
            </div>
        </div>

        {/* Center: Editor */}
        <div className="w-full md:w-1/2 bg-[#1e1e1e] flex flex-col border-b md:border-b-0 md:border-r border-slate-700">
            <div className="bg-[#2d2d2d] px-4 py-2 text-xs text-slate-400 flex justify-between items-center shrink-0">
                <span>index.{lesson.language === 'python' ? 'py' : 'html'}</span>
                <button onClick={() => { setCode(lesson.initialCode); updatePreview(lesson.initialCode); setIsSuccess(false); setErrorMessage(null); }} className="hover:text-white flex items-center gap-1">
                    <RotateCcw size={12} /> Reset
                </button>
            </div>
            <textarea
                value={code}
                onChange={handleCodeChange}
                className="flex-grow w-full bg-[#1e1e1e] text-slate-200 font-mono text-sm p-4 outline-none resize-none leading-relaxed"
                spellCheck={false}
                placeholder="// Écris ton code ici..."
            />
        </div>

        {/* Right: Preview */}
        <div className="w-full md:w-1/4 bg-white flex flex-col">
            <div className="bg-slate-100 px-4 py-2 text-xs text-slate-500 font-bold border-b border-slate-200 shrink-0">
                RÉSULTAT
            </div>
            <div className="flex-grow bg-white relative">
                 <iframe 
                    title="preview"
                    srcDoc={output}
                    className="w-full h-full border-none"
                    sandbox="allow-scripts"
                 />
            </div>
        </div>
      </div>

      {/* AI Modal */}
      {aiModalOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6">
                  <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xl font-bold flex items-center gap-2">
                          <Sparkles className="text-brand-600" /> Tuteur IA
                      </h3>
                      <button onClick={() => setAiModalOpen(false)} className="text-slate-400 hover:text-slate-900">
                          &times;
                      </button>
                  </div>
                  
                  <div className="h-64 overflow-y-auto bg-slate-50 rounded-lg p-4 mb-4 text-sm border border-slate-200">
                      {aiResponse ? (
                          <div className="prose prose-sm">
                              <p className="whitespace-pre-wrap">{aiResponse}</p>
                          </div>
                      ) : (
                          <p className="text-slate-400 text-center italic mt-10">Pose ta question ci-dessous...</p>
                      )}
                  </div>

                  <div className="flex gap-2">
                      <input 
                        type="text" 
                        className="flex-grow border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                        placeholder="Ex: Je ne comprends pas l'erreur..."
                        value={aiQuestion}
                        onChange={(e) => setAiQuestion(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAskAi()}
                      />
                      <Button onClick={handleAskAi} disabled={isAiLoading} size="sm">
                          {isAiLoading ? "..." : <MessageCircle size={18} />}
                      </Button>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};