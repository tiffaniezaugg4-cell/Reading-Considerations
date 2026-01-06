
import React from 'react';
import { ArrowRight, UserCheck, FileSearch, BarChart3, Settings, PlayCircle, ChevronDown } from 'lucide-react';

const ProcessFlowchart: React.FC = () => {
  const steps = [
    {
      title: 'Trigger',
      desc: 'Identifying Barriers',
      icon: <UserCheck className="w-6 h-6" />,
      color: 'bg-indigo-600',
      shadow: 'shadow-indigo-200',
    },
    {
      title: 'Data',
      desc: 'SETT Gathering',
      icon: <FileSearch className="w-6 h-6" />,
      color: 'bg-blue-600',
      shadow: 'shadow-blue-200',
    },
    {
      title: 'Analysis',
      desc: 'Feature Matching',
      icon: <BarChart3 className="w-6 h-6" />,
      color: 'bg-cyan-600',
      shadow: 'shadow-cyan-200',
    },
    {
      title: 'Selection',
      desc: 'Tool Recommendation',
      icon: <Settings className="w-6 h-6" />,
      color: 'bg-emerald-600',
      shadow: 'shadow-emerald-200',
    },
    {
      title: 'Implementation',
      desc: 'Trial & Data',
      icon: <PlayCircle className="w-6 h-6" />,
      color: 'bg-violet-600',
      shadow: 'shadow-violet-200',
    }
  ];

  return (
    <div className="w-full py-10">
      {/* Desktop Design */}
      <div className="hidden md:flex items-start justify-between relative max-w-5xl mx-auto">
        <div className="absolute top-12 left-0 right-0 h-1 bg-gradient-to-r from-indigo-100 via-blue-100 to-violet-100 -z-10 mx-20 rounded-full" />
        
        {steps.map((step, idx) => (
          <div key={idx} className="flex flex-col items-center text-center px-4 flex-1 group">
            <div className={`relative ${step.color} w-24 h-24 rounded-[2rem] flex items-center justify-center text-white shadow-2xl ${step.shadow} mb-6 transition-all duration-500 transform group-hover:-translate-y-3 group-hover:scale-110`}>
              {step.icon}
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-white text-slate-800 rounded-full border-4 border-white shadow-lg flex items-center justify-center text-xs font-black">
                {idx + 1}
              </div>
            </div>
            <h4 className="font-black text-slate-800 text-sm mb-1 uppercase tracking-widest">{step.title}</h4>
            <p className="text-[11px] text-slate-400 font-bold uppercase tracking-tight max-w-[120px] leading-tight opacity-70 group-hover:opacity-100 transition-opacity">{step.desc}</p>
            
            {idx < steps.length - 1 && (
              <div className="absolute top-10 -right-4 text-slate-300 hidden xl:block">
                <ArrowRight className="w-6 h-6 opacity-30" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Mobile Design */}
      <div className="flex md:hidden flex-col items-center gap-6">
        {steps.map((step, idx) => (
          <React.Fragment key={idx}>
            <div className="flex items-center gap-6 bg-white p-6 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50 w-full max-w-sm group">
              <div className={`${step.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg ${step.shadow} group-hover:scale-110 transition-transform`}>
                {step.icon}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-black text-slate-300 uppercase">Step 0{idx+1}</span>
                  <h4 className="font-black text-slate-800 uppercase tracking-widest">{step.title}</h4>
                </div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-tighter">{step.desc}</p>
              </div>
            </div>
            {idx < steps.length - 1 && (
              <ChevronDown className="w-6 h-6 text-slate-200 animate-bounce" />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default ProcessFlowchart;
