
import React, { useState, useMemo } from 'react';
import { State, PrivacyType } from './types';
import { PARTS, RESULTS } from './constants';
import Button from './components/Button';

const App: React.FC = () => {
  const [view, setView] = useState<State>('landing');
  const [currentPartIdx, setCurrentPartIdx] = useState(0);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const totalQuestions = useMemo(() => PARTS.reduce((acc, part) => acc + part.questions.length, 0), []);
  const completedQuestions = useMemo(() => Object.keys(answers).length, [answers]);
  const progress = (completedQuestions / totalQuestions) * 100;

  const handleStart = () => {
    setView('quiz');
    setCurrentPartIdx(0);
    setCurrentQuestionIdx(0);
    setAnswers({});
  };

  const handleChoice = (score: number) => {
    const currentPart = PARTS[currentPartIdx];
    const currentQuestion = currentPart.questions[currentQuestionIdx];
    
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: score }));

    if (currentQuestionIdx < currentPart.questions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
    } else if (currentPartIdx < PARTS.length - 1) {
      setCurrentPartIdx(prev => prev + 1);
      setCurrentQuestionIdx(0);
    } else {
      setView('result');
    }
  };

  const finalResult = useMemo(() => {
    if (view !== 'result') return null;

    let resultCode = "";
    PARTS.forEach(part => {
      const partScores = part.questions.map(q => answers[q.id]);
      const avg = partScores.reduce((a, b) => a + b, 0) / partScores.length;
      resultCode += avg <= 3.0 ? PrivacyType.RISKY : PrivacyType.SAFE;
    });

    return RESULTS.find(r => r.code === resultCode) || RESULTS[0];
  }, [view, answers]);

  const currentPart = PARTS[currentPartIdx];
  const currentQuestion = currentPart?.questions[currentQuestionIdx];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 max-w-lg mx-auto bg-[#eefaff]">
      
      {/* Header Area */}
      {view !== 'landing' && (
        <div className="w-full mb-6">
          <div className="flex justify-between items-center mb-2 px-1">
            <span className="text-sky-500 font-bold font-title">
              {view === 'quiz' ? `Level ${currentPartIdx + 1}: ${currentPart?.title}` : 'Your Result'}
            </span>
            {view === 'quiz' && (
               <span className="text-slate-400 text-xs font-bold">{completedQuestions}/{totalQuestions}</span>
            )}
          </div>
          <div className="w-full bg-white h-2 rounded-full overflow-hidden shadow-sm">
            <div 
              className="bg-sky-400 h-full transition-all duration-500 rounded-full" 
              style={{ width: `${view === 'result' ? 100 : progress}%` }} 
            />
          </div>
        </div>
      )}

      {/* Main View Area */}
      <div className="w-full bg-white rounded-[2.5rem] p-7 md:p-9 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] border-4 border-white overflow-hidden relative">
        
        {view === 'landing' && (
          <div className="text-center py-4">
            <div className="mb-6 inline-block p-5 bg-sky-50 rounded-[2rem] animate-bounce duration-[2000ms]">
              <span className="text-6xl">🛡️</span>
            </div>
            <h1 className="text-4xl font-bold text-slate-800 mb-3 font-title tracking-tight leading-tight">
              Privacy Type Test
            </h1>
            <p className="text-slate-400 mb-10 text-lg leading-relaxed px-4">
              Discover your <b>SNS Personality</b>!<br/>
              How safe is your digital vibe?
            </p>
            <div className="space-y-4 px-2">
              <Button onClick={handleStart} className="w-full text-xl py-5 rounded-[1.5rem] shadow-sky-100 shadow-lg bg-sky-400 text-white">
                Find My Type 🚀
              </Button>
            </div>
            <p className="mt-10 text-[10px] text-slate-300 uppercase tracking-widest font-bold">
              Personal Info Awareness • 2025
            </p>
          </div>
        )}

        {view === 'quiz' && currentQuestion && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-3">
                 <div className="w-8 h-1 bg-sky-400 rounded-full"/>
                 <span className="text-sky-400 text-xs font-bold uppercase tracking-wider">{currentPart.description}</span>
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-slate-800 leading-[1.3] mb-2">
                {currentQuestion.text}
              </h2>
            </div>
            <div className="space-y-3">
              {currentQuestion.choices.map((choice, idx) => (
                <Button 
                  key={idx} 
                  variant="choice" 
                  onClick={() => handleChoice(choice.score)}
                  className="text-sm md:text-base border-slate-50 hover:border-sky-200 py-4 px-5 rounded-2xl group transition-all"
                >
                  <span className="group-hover:translate-x-1 transition-transform">{choice.text}</span>
                </Button>
              ))}
            </div>
          </div>
        )}

        {view === 'result' && finalResult && (
          <div className="text-center">
            {/* Title Section */}
            <div className="animate-slide-up opacity-0">
              <div className="mb-2">
                <span className="text-sky-500 font-black text-sm uppercase tracking-widest font-title">{finalResult.title}</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-6 font-title tracking-tight">{finalResult.subtitle}</h2>
            </div>
            
            {/* Character Image with Parallax/Float effect */}
            <div className="mb-8 perspective-card animate-slide-up opacity-0 delay-1">
              <div className="tilt-on-hover rounded-[2rem] overflow-hidden shadow-2xl border-8 border-sky-50 aspect-square relative bg-white">
                 <img 
                   src={finalResult.imageUrl} 
                   alt={finalResult.subtitle} 
                   className="w-full h-full object-contain animate-float"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-sky-100/30 to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Quote/Description */}
            <div className="text-left bg-slate-50 rounded-[1.5rem] p-6 mb-8 relative animate-slide-up opacity-0 delay-2">
              <span className="absolute -top-3 left-6 text-5xl text-sky-200/50 font-serif">“</span>
              <p className="text-slate-600 leading-relaxed font-medium relative z-10">
                {finalResult.description}
              </p>
            </div>

            {/* Staggered Stats Cards */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="text-left bg-emerald-50 p-4 rounded-2xl border border-emerald-100 animate-slide-up opacity-0 delay-3">
                <h3 className="font-black text-emerald-600 text-[10px] mb-2 uppercase tracking-widest flex items-center">
                  ✨ Vibe Check
                </h3>
                <ul className="text-[11px] md:text-xs text-emerald-800 space-y-2 font-bold">
                  {finalResult.strengths.map((s, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <div className="w-1 h-1 bg-emerald-400 rounded-full" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="text-left bg-rose-50 p-4 rounded-2xl border border-rose-100 animate-slide-up opacity-0 delay-3">
                <h3 className="font-black text-rose-500 text-[10px] mb-2 uppercase tracking-widest flex items-center">
                  ⚠️ Blind Spots
                </h3>
                <ul className="text-[11px] md:text-xs text-rose-800 space-y-2 font-bold">
                  {finalResult.weaknesses.map((w, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <div className="w-1 h-1 bg-rose-300 rounded-full" />
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Tips Section with Staggered animations */}
            <div className="text-left mb-10 animate-slide-up opacity-0 delay-4">
              <h3 className="font-black text-slate-800 mb-5 flex items-center text-sm uppercase tracking-wider">
                <span className="mr-2">💡</span> Pro Privacy Tips
              </h3>
              <div className="space-y-4">
                {Object.entries(finalResult.tips).map(([partId, tip], idx) => (
                  <div 
                    key={partId} 
                    className={`bg-white border-2 border-slate-50 rounded-2xl p-4 text-sm text-slate-600 flex gap-3 items-center shadow-sm hover:border-sky-100 transition-colors animate-slide-up opacity-0`}
                    style={{ animationDelay: `${0.5 + (idx * 0.1)}s` }}
                  >
                    <span className="font-black text-sky-400 bg-sky-50 w-8 h-8 rounded-xl flex items-center justify-center text-xs shrink-0">
                      #{partId}
                    </span>
                    <span className="font-semibold leading-snug">{tip}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="animate-slide-up opacity-0 delay-5">
              <Button onClick={handleStart} variant="secondary" className="w-full rounded-2xl py-5 text-lg shadow-lg">
                Retake Quiz 🔄
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Footer Branding */}
      <footer className="mt-8 text-center pb-8">
        <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-2">
          <span>Digital Awareness 2025</span>
          <span className="w-1 h-1 bg-slate-300 rounded-full" />
          <span>School Edition</span>
        </p>
      </footer>
    </div>
  );
};

export default App;
