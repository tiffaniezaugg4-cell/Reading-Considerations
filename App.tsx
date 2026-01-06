
import React, { useState, useEffect } from 'react';
import { 
  ClipboardList, 
  User, 
  BookOpen, 
  Heart, 
  Lightbulb, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft,
  GraduationCap,
  Save,
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { AppState, LearnerProfileData } from './types';
import LearnerProfile from './components/forms/LearnerProfile';
import TeacherInput from './components/forms/TeacherInput';
import LearnerInput from './components/forms/LearnerInput';
import ParentInput from './components/forms/ParentInput';
import RecommendationDashboard from './components/RecommendationDashboard';
import ProcessFlowchart from './components/ProcessFlowchart';

const STORAGE_KEY = 'at_process_saved_state';

const getInitialState = (): AppState => ({
  currentStep: 0,
  triggerAnswered: false,
  learnerProfile: {
    learnerName: '',
    birthDate: '',
    grade: '',
    date: new Date().toISOString().split('T')[0],
    concerns: {
      speech: '',
      vision: '',
      hearing: '',
      medical: '',
      largeMotor: '',
      fineMotor: '',
      executive: '',
      behavior: ''
    },
    details: '',
    strengths: '',
    preferences: '',
    interests: '',
    independentReadingLevel: ''
  },
  teacherInput: { questions: {} },
  learnerInput: { ratings: {}, strategies: [], additionalComments: '' },
  parentInput: { 
    concerns: { speech: '', vision: '', hearing: '', medical: '', largeMotor: '', fineMotor: '', behavior: '' }, 
    questions: {}, attitude: '', books: '' 
  },
  observation: { environment: '', numAdults: '', grouping: '', materials: '', equipment: '', barriers: '' },
  actionPlan: { technologyToTrial: '', purpose: '', trainingNeeded: '', personResponsible: '', timeline: '' }
});

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved state", e);
      }
    }
    return getInitialState();
  });

  const [saveIndicator, setSaveIndicator] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    setSaveIndicator(true);
    const timer = setTimeout(() => setSaveIndicator(false), 2000);
    return () => clearTimeout(timer);
  }, [state]);

  const steps = [
    { title: 'Trigger', icon: GraduationCap, optional: false, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { title: 'Profile', icon: User, optional: false, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'Teacher', icon: ClipboardList, optional: false, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { title: 'Learner', icon: BookOpen, optional: false, color: 'text-amber-600', bg: 'bg-amber-50' },
    { title: 'Parent', icon: Heart, optional: true, color: 'text-rose-600', bg: 'bg-rose-50' },
    { title: 'Results', icon: Lightbulb, optional: false, color: 'text-violet-600', bg: 'bg-violet-50' },
  ];

  const nextStep = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setState(prev => ({ ...prev, currentStep: prev.currentStep + 1 }));
  };
  const prevStep = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setState(prev => ({ ...prev, currentStep: Math.max(0, prev.currentStep - 1) }));
  };

  const resetProcess = () => {
    if (window.confirm("Are you sure you want to clear all data and start a new assessment? This cannot be undone.")) {
      localStorage.removeItem(STORAGE_KEY);
      setState(getInitialState());
    }
  };

  const renderStep = () => {
    switch (state.currentStep) {
      case 0:
        return (
          <div className="flex flex-col items-center justify-center space-y-12 py-10 text-center max-w-5xl mx-auto animate-in fade-in zoom-in duration-500">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-widest mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                Iowa SETT Framework
              </div>
              <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight">
                Assistive <span className="text-indigo-600">Technology</span> <br/>
                Systematic Process
              </h1>
              <p className="text-slate-500 text-xl max-w-2xl mx-auto font-medium">
                Ensuring every learner has the right technology to access and conquer grade-level reading materials.
              </p>
            </div>

            <div className="w-full bg-white/40 backdrop-blur-md rounded-[2.5rem] p-8 border border-white/60 shadow-2xl shadow-slate-200/50">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-[0.2em] mb-6">Our Methodology</h3>
              <ProcessFlowchart />
            </div>

            <div className="pt-10 w-full max-w-3xl">
              <h2 className="text-2xl font-bold text-slate-800 mb-8">Does the learner struggle with independent reading?</h2>
              <div className="flex flex-wrap justify-center gap-6">
                <button 
                  onClick={nextStep}
                  className="group relative px-10 py-5 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all transform hover:-translate-y-1 active:scale-95 overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    Yes, Begin Consideration
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-tr from-indigo-800 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
                <button 
                  className="px-10 py-5 bg-white text-slate-600 border border-slate-200 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all shadow-lg shadow-slate-100/50 active:scale-95"
                  onClick={() => alert("AT Consideration may not be needed if the learner is currently proficient.")}
                >
                  No, Not Needed
                </button>
              </div>
            </div>

            {state.learnerProfile.learnerName && (
              <div className="flex items-center gap-2 text-indigo-500 font-bold text-sm bg-indigo-50/50 px-4 py-2 rounded-full border border-indigo-100/50 animate-pulse">
                <RotateCcw className="w-4 h-4" />
                Resuming profile for {state.learnerProfile.learnerName}
              </div>
            )}
          </div>
        );
      case 1: return <LearnerProfile data={state.learnerProfile} update={(val) => setState(prev => ({ ...prev, learnerProfile: val }))} />;
      case 2: return <TeacherInput data={state.teacherInput} update={(val) => setState(prev => ({ ...prev, teacherInput: val }))} />;
      case 3: return <LearnerInput data={state.learnerInput} update={(val) => setState(prev => ({ ...prev, learnerInput: val }))} />;
      case 4: return <ParentInput data={state.parentInput} update={(val) => setState(prev => ({ ...prev, parentInput: val }))} onSkip={nextStep} />;
      case 5: return <RecommendationDashboard state={state} updateState={setState} />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 selection:bg-indigo-100 selection:text-indigo-700">
      {/* Premium Header */}
      <header className="sticky top-0 z-50 w-full px-6 py-4">
        <div className="max-w-7xl mx-auto">
          <div className="glass-card rounded-[1.5rem] px-6 py-3 flex items-center justify-between shadow-sm border border-slate-200/50">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-100">
                <ClipboardList className="w-6 h-6" />
              </div>
              <div className="hidden sm:block">
                <h2 className="font-extrabold text-slate-800 leading-none">Reading Evaluator</h2>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">AT Consideration Tool</p>
              </div>
            </div>
            
            <div className="flex-1 flex justify-center px-4 overflow-x-auto no-scrollbar">
              <div className="flex items-center gap-1.5 p-1 bg-slate-100/50 rounded-2xl border border-slate-200/50">
                {steps.map((step, idx) => {
                  const Icon = step.icon;
                  const isActive = state.currentStep === idx;
                  const isCompleted = state.currentStep > idx;
                  return (
                    <button 
                      key={idx}
                      onClick={() => setState(prev => ({...prev, currentStep: idx}))}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-xl transition-all duration-300 ${
                        isActive ? 'bg-white text-indigo-600 shadow-sm border border-slate-200' : 
                        isCompleted ? 'text-emerald-600 hover:bg-white/50' : 'text-slate-400 hover:bg-white/50'
                      }`}
                    >
                      <div className={`w-6 h-6 flex items-center justify-center rounded-lg transition-colors ${
                        isActive ? 'bg-indigo-50' : isCompleted ? 'bg-emerald-50' : 'bg-slate-200/50'
                      }`}>
                        {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                      </div>
                      <span className={`text-xs font-bold whitespace-nowrap hidden lg:block ${isActive ? 'opacity-100' : 'opacity-60'}`}>
                        {step.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className={`hidden md:flex items-center gap-2 text-[10px] font-black uppercase transition-all ${saveIndicator ? 'opacity-100 text-emerald-600' : 'opacity-30 text-slate-400'}`}>
                <Save className="w-3 h-3" />
                Autosaved
              </div>
              <button 
                onClick={resetProcess}
                className="w-8 h-8 md:w-auto md:px-3 md:py-1.5 rounded-xl text-xs font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 transition-all border border-rose-100 flex items-center justify-center gap-1.5"
                title="Start New Assessment"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Reset</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Content Area */}
      <main className="max-w-6xl mx-auto px-6 pt-6 pb-32">
        <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/40 p-10 border border-slate-100 step-transition min-h-[60vh]">
          {renderStep()}
        </div>
      </main>

      {/* Floating Action Bar */}
      <footer className="fixed bottom-6 left-0 right-0 px-6 z-40">
        <div className="max-w-4xl mx-auto glass-card rounded-[2rem] p-4 flex justify-between items-center shadow-2xl border border-white/60">
          <button 
            disabled={state.currentStep === 0}
            onClick={prevStep}
            className={`group flex items-center gap-3 px-6 py-3 rounded-2xl font-bold transition-all ${
              state.currentStep === 0 ? 'opacity-0 pointer-events-none' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            Previous
          </button>

          <div className="flex flex-col items-center">
             <div className="flex gap-1 mb-1">
               {steps.map((_, idx) => (
                 <div key={idx} className={`h-1.5 rounded-full transition-all duration-500 ${
                   state.currentStep === idx ? 'w-8 bg-indigo-600' : state.currentStep > idx ? 'w-4 bg-emerald-500' : 'w-2 bg-slate-200'
                 }`} />
               ))}
             </div>
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
               {state.learnerProfile.learnerName || 'New Assessment'} • {Math.round((state.currentStep / (steps.length - 1)) * 100)}%
             </p>
          </div>

          <button 
            disabled={state.currentStep === steps.length - 1}
            onClick={nextStep}
            className={`group flex items-center gap-3 px-10 py-3 bg-indigo-600 text-white rounded-2xl font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95 ${
              state.currentStep === steps.length - 1 ? 'opacity-0 pointer-events-none' : ''
            }`}
          >
            {state.currentStep === 0 ? 'Get Started' : 'Continue'}
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </footer>
    </div>
  );
};

export default App;
