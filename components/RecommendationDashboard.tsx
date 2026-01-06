
import React, { useMemo } from 'react';
import { AppState, ATFeature, ATTool, ActionPlan } from '../types';
import { AT_FEATURES, AT_TOOLS, FEATURE_MAPPING } from '../constants';
import { 
  Sparkles, 
  CheckCircle, 
  AlertCircle, 
  Info, 
  FileText, 
  LayoutGrid, 
  Mail, 
  Download,
  Calendar,
  UserCircle,
  Wrench,
  Target,
  ClipboardCheck,
  Printer,
  ChevronRight,
  Monitor
} from 'lucide-react';

interface Props {
  state: AppState;
  updateState?: React.Dispatch<React.SetStateAction<AppState>>;
}

const RecommendationDashboard: React.FC<Props> = ({ state, updateState }) => {
  const recommendations = useMemo(() => {
    const scores: Record<string, number> = {};
    const reasons: Record<string, string[]> = {};

    AT_FEATURES.forEach(f => {
      scores[f.id] = 0;
      reasons[f.id] = [];
    });

    Object.entries(state.teacherInput.questions).forEach(([qIdx, val]) => {
      if (val === 'Yes') {
        const mapping = (FEATURE_MAPPING.teacher as any)[qIdx];
        if (mapping) mapping.forEach((fId: string) => {
          scores[fId] += 1;
          reasons[fId].push(`Teacher input Q${qIdx}`);
        });
      }
    });

    Object.entries(state.parentInput.questions).forEach(([qIdx, val]) => {
      if (val === 'Yes') {
        const mapping = (FEATURE_MAPPING.parent as any)[qIdx];
        if (mapping) mapping.forEach((fId: string) => {
          scores[fId] += 1;
          reasons[fId].push(`Parent input Q${qIdx}`);
        });
      }
    });

    if (state.learnerProfile.concerns.vision === 'Yes') {
      ['format_text', 'format_bg', 'text_to_speech'].forEach(fId => scores[fId] += 2);
    }

    return { scores, reasons };
  }, [state]);

  const recommendedFeatures = useMemo(() => {
    return AT_FEATURES
      .filter(f => recommendations.scores[f.id] > 0)
      .sort((a, b) => recommendations.scores[b.id] - recommendations.scores[a.id]);
  }, [recommendations]);

  const matchedTools = useMemo(() => {
    const featureIds = recommendedFeatures.map(f => f.id);
    return AT_TOOLS.map(tool => {
      const matchCount = tool.features.filter(f => featureIds.includes(f)).length;
      return { ...tool, matchCount };
    }).sort((a, b) => b.matchCount - a.matchCount);
  }, [recommendedFeatures]);

  const handleActionPlanUpdate = (field: keyof ActionPlan, value: string) => {
    updateState?.(prev => ({
      ...prev,
      actionPlan: { ...prev.actionPlan, [field]: value }
    }));
  };

  const handleEmail = () => {
    const learner = state.learnerProfile.learnerName || 'Learner';
    const body = `AT Recommendation Report for ${learner}\n\nRecommended Features: ${recommendedFeatures.map(f => f.name).join(', ')}`;
    window.location.href = `mailto:?subject=AT Recommendation: ${learner}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-700 pb-20">
      {/* Dynamic Report Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 border-b border-slate-100 pb-10">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-indigo-600 rounded-2xl text-white shadow-lg shadow-indigo-100 animate-float">
              <Sparkles className="w-8 h-8" />
            </div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Recommendation Report</h2>
          </div>
          <p className="text-slate-500 font-medium text-lg">
            Personalized assistive technology profile for <span className="text-indigo-600 font-extrabold">{state.learnerProfile.learnerName || 'New Learner'}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 print:hidden">
          <button onClick={handleEmail} className="flex items-center gap-2 px-5 py-3 rounded-2xl font-bold bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
            <Mail className="w-4 h-4 text-indigo-500" />
            Email
          </button>
          <button onClick={() => window.print()} className="flex items-center gap-2 px-6 py-3 rounded-2xl font-bold bg-indigo-600 text-white hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100">
            <Printer className="w-5 h-5" />
            Print Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Recommended Capabilities (Features) */}
        <div className="lg:col-span-4 space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-black text-slate-800 flex items-center gap-3">
              <LayoutGrid className="w-6 h-6 text-indigo-600" />
              Required Features
            </h3>
            <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{recommendedFeatures.length} Found</span>
          </div>

          <div className="space-y-4">
            {recommendedFeatures.length === 0 ? (
              <div className="p-12 bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200 text-center">
                <AlertCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-400 font-bold uppercase text-xs tracking-widest leading-relaxed">No specific features triggered based on current data.</p>
              </div>
            ) : (
              recommendedFeatures.map(f => (
                <div key={f.id} className="group relative p-6 bg-white border border-slate-200 rounded-3xl shadow-sm hover:border-indigo-500 transition-all hover:shadow-xl hover:shadow-indigo-50/50">
                  <div className="flex justify-between items-start mb-3">
                    <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-widest rounded-full">{f.category}</span>
                    <div className="w-8 h-8 flex items-center justify-center bg-slate-100 rounded-full text-slate-400 font-bold text-xs">
                      {recommendations.scores[f.id]}
                    </div>
                  </div>
                  <h4 className="font-extrabold text-slate-800 text-lg mb-1">{f.name}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{f.description}</p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Technology Matcher (Tools) */}
        <div className="lg:col-span-8 space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-black text-slate-800 flex items-center gap-3">
              <Monitor className="w-6 h-6 text-emerald-600" />
              Technology Matcher
            </h3>
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Matched to {state.learnerProfile.grade} Grade Level</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {matchedTools.map(tool => (
              <div key={tool.name} className="relative flex flex-col bg-white border border-slate-200 rounded-[2rem] p-8 hover:shadow-2xl transition-all duration-500 group overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full -mr-10 -mt-10 opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h4 className="font-black text-2xl text-slate-900 group-hover:text-indigo-600 transition-colors">{tool.name}</h4>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {tool.platform.map(p => (
                          <span key={p} className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{p}</span>
                        ))}
                      </div>
                    </div>
                    <div className="bg-emerald-50 px-4 py-2 rounded-2xl text-center border border-emerald-100">
                      <div className="text-2xl font-black text-emerald-600">{tool.matchCount}</div>
                      <div className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Score</div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {tool.features.map(fId => {
                      const feat = AT_FEATURES.find(af => af.id === fId);
                      const isTriggered = recommendedFeatures.some(rf => rf.id === fId);
                      return (
                        <span key={fId} className={`text-[10px] font-bold px-3 py-1 rounded-full border transition-all ${
                          isTriggered ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-slate-50 text-slate-400 border-slate-100'
                        }`}>
                          {feat?.name}
                        </span>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between mt-auto pt-6 border-t border-slate-50 print:hidden">
                    <span className="text-xs font-bold text-slate-400 bg-slate-50 px-3 py-1 rounded-lg">{tool.pricing}</span>
                    <button 
                      onClick={() => handleActionPlanUpdate('technologyToTrial', tool.name)}
                      className="group flex items-center gap-2 text-indigo-600 font-black text-sm hover:underline underline-offset-4"
                    >
                      Select for Trial
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modern Action Plan Section */}
      <div className="relative bg-slate-900 rounded-[3rem] p-10 md:p-16 text-white overflow-hidden shadow-2xl shadow-indigo-900/20">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-600 rounded-full blur-[120px] opacity-20 -mr-20 -mb-20" />
        
        <div className="relative z-10 space-y-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-800 pb-8">
            <div className="space-y-2">
              <h3 className="text-3xl font-black flex items-center gap-4">
                <ClipboardCheck className="w-10 h-10 text-emerald-400" />
                Implementation Plan
              </h3>
              <p className="text-slate-400 text-lg">Define the 6-week systematic trial for the selected assistive tool.</p>
            </div>
            <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-slate-800 rounded-2xl border border-slate-700 text-sm font-bold text-slate-300">
              <Info className="w-5 h-5 text-indigo-400" />
              Follow Iowa SETT Implementation Standards
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] px-1 flex items-center gap-2">
                    <Wrench className="w-4 h-4" /> Selected Device/App
                  </label>
                  <input 
                    type="text" value={state.actionPlan.technologyToTrial} onChange={(e) => handleActionPlanUpdate('technologyToTrial', e.target.value)}
                    placeholder="e.g. Snap&Read"
                    className="w-full bg-slate-800 border border-slate-700 p-4 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-600 font-bold"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] px-1 flex items-center gap-2">
                    <Calendar className="w-4 h-4" /> Trial Timeline
                  </label>
                  <input 
                    type="text" value={state.actionPlan.timeline} onChange={(e) => handleActionPlanUpdate('timeline', e.target.value)}
                    placeholder="e.g. Sept 15 - Oct 30"
                    className="w-full bg-slate-800 border border-slate-700 p-4 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-600 font-bold"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] px-1 flex items-center gap-2">
                  <Target className="w-4 h-4" /> Primary Instructional Purpose
                </label>
                <textarea 
                  value={state.actionPlan.purpose} onChange={(e) => handleActionPlanUpdate('purpose', e.target.value)}
                  placeholder="The goal is for the student to independently access grade-level science text with 80% comprehension..."
                  className="w-full bg-slate-800 border border-slate-700 p-6 rounded-[2rem] h-32 focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-600 font-medium"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] px-1 flex items-center gap-2">
                  <UserCircle className="w-4 h-4" /> Person Responsible (Data Collection)
                </label>
                <input 
                  type="text" value={state.actionPlan.personResponsible} onChange={(e) => handleActionPlanUpdate('personResponsible', e.target.value)}
                  placeholder="e.g. Special Education Teacher / Paraeducator"
                  className="w-full bg-slate-800 border border-slate-700 p-4 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-600 font-bold"
                />
              </div>
            </div>

            <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-[2.5rem] p-10 space-y-8">
              <h4 className="text-2xl font-black flex items-center gap-3">
                <div className="w-2 h-8 bg-emerald-400 rounded-full" />
                Trial Success Criteria
              </h4>
              <div className="space-y-6">
                {[
                  { title: 'Baseline', desc: 'Document reading accuracy/speed without AT assistance.' },
                  { title: 'Training', desc: 'Ensure student, teacher, and family can operate key features.' },
                  { title: 'Frequency', desc: 'Utilize the tool daily in relevant core subjects (Social Studies/Science).' },
                  { title: 'Data Points', desc: 'Collect uPAR or similar comprehension data twice weekly.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="flex-shrink-0 w-8 h-8 rounded-xl bg-slate-800 flex items-center justify-center font-black text-indigo-400 border border-slate-700 group-hover:bg-indigo-600 group-hover:text-white transition-all">{i+1}</div>
                    <div>
                      <h5 className="font-black text-slate-100 mb-1">{item.title}</h5>
                      <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          body { background: white !important; }
          .print\\:hidden { display: none !important; }
          .bg-slate-900 { background: white !important; color: black !important; padding: 0 !important; border: 1px solid #eee !important; }
          .text-white { color: black !important; }
          .rounded-\\[3rem\\], .rounded-\\[2\.5rem\\], .rounded-\\[2rem\\] { border-radius: 0 !important; }
          .shadow-2xl, .shadow-xl, .shadow-lg, .shadow-md, .shadow-sm { box-shadow: none !important; }
          header, footer { display: none !important; }
          .border-slate-800 { border-color: #eee !important; }
          .bg-slate-800 { background: white !important; border: 1px solid #eee !important; }
          main { margin-top: 0 !important; padding: 0 !important; }
        }
      `}} />
    </div>
  );
};

export default RecommendationDashboard;
