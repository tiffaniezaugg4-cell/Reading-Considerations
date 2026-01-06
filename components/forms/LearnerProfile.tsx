
import React from 'react';
import { LearnerProfileData } from '../../types';
import { Info, Sparkles, User, GraduationCap, Calendar, BarChart, Activity } from 'lucide-react';

interface Props {
  data: LearnerProfileData;
  update: (val: LearnerProfileData) => void;
}

const LearnerProfile: React.FC<Props> = ({ data, update }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      update({
        ...data,
        concerns: {
          ...data.concerns,
          [child]: value
        }
      });
    } else {
      update({ ...data, [name]: value });
    }
  };

  const fields = [
    { label: 'Speech/Lang', key: 'speech' },
    { label: 'Vision', key: 'vision' },
    { label: 'Hearing', key: 'hearing' },
    { label: 'Medical', key: 'medical' },
    { label: 'Large Motor', key: 'largeMotor' },
    { label: 'Fine Motor', key: 'fineMotor' },
    { label: 'Executive Function', key: 'executive' },
    { label: 'Behavior', key: 'behavior' },
  ];

  return (
    <div className="space-y-12 animate-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-2">
        <h2 className="text-3xl font-black text-slate-800 tracking-tight">Learner Profile</h2>
        <p className="text-slate-500 text-lg">Gathering baseline information to build a personalized support model.</p>
      </div>

      {/* Core Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: User, label: 'Full Name', name: 'learnerName', placeholder: 'Enter name...', type: 'text' },
          { icon: GraduationCap, label: 'Grade Level', name: 'grade', placeholder: 'e.g. 4th Grade', type: 'text' },
          { icon: Calendar, label: 'Assessment Date', name: 'date', type: 'date' },
          { icon: BarChart, label: 'Reading Level', name: 'independentReadingLevel', placeholder: 'e.g. 2.5', type: 'text' },
        ].map((f) => (
          <div key={f.name} className="relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <f.icon className="w-5 h-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
            </div>
            <label className="absolute -top-2 left-4 px-1 bg-white text-[10px] font-black uppercase tracking-widest text-slate-400">
              {f.label}
            </label>
            <input 
              type={f.type} name={f.name} value={(data as any)[f.name]} onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-200 pl-12 pr-4 py-4 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all font-medium text-slate-800" 
              placeholder={f.placeholder}
            />
          </div>
        ))}
      </div>

      {/* Special Recommendation */}
      <div className="group relative bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-[2rem] p-8 text-white shadow-xl shadow-indigo-200 overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 transform translate-x-4 -translate-y-4">
          <Sparkles className="w-48 h-48" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start">
          <div className="bg-white/20 backdrop-blur-md p-3 rounded-2xl">
            <Activity className="w-8 h-8" />
          </div>
          <div className="space-y-3">
            <h4 className="text-xl font-bold flex items-center gap-2">
              Critical Assessment Data
            </h4>
            <p className="text-indigo-50 leading-relaxed max-w-3xl">
              To accurately validate the gap between independent reading and listening comprehension, we strongly recommend completing the <strong>uPAR (Universal Protocol for Accommodations in Reading)</strong>. 
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a 
                href="https://www.everway.com/products/upar/" target="_blank" rel="noopener noreferrer" 
                className="inline-flex items-center gap-2 bg-white text-indigo-700 px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-colors shadow-lg shadow-indigo-900/20"
              >
                Learn About uPAR
                <Info className="w-4 h-4" />
              </a>
              <span className="text-xs font-bold text-indigo-200 uppercase tracking-widest border border-indigo-400/30 px-3 py-1.5 rounded-lg">
                Iowa DOE Approved
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-xl font-bold text-slate-800 flex items-center gap-3">
          <div className="w-2 h-8 bg-indigo-500 rounded-full" />
          Health & Development Concerns
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {fields.map(f => (
            <div key={f.key} className="relative p-5 bg-white rounded-2xl flex flex-col gap-3 border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all group">
              <span className="text-sm font-bold text-slate-600 group-hover:text-indigo-600 transition-colors">{f.label}</span>
              <div className="flex gap-2">
                {['Yes', 'No'].map((choice) => (
                  <button
                    key={choice}
                    onClick={() => update({
                      ...data,
                      concerns: { ...data.concerns, [f.key]: (data.concerns as any)[f.key] === choice ? '' : choice }
                    })}
                    className={`flex-1 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all border ${
                      (data.concerns as any)[f.key] === choice 
                        ? choice === 'Yes' ? 'bg-rose-500 border-rose-500 text-white' : 'bg-slate-800 border-slate-800 text-white'
                        : 'bg-slate-50 border-slate-100 text-slate-400 hover:border-slate-300'
                    }`}
                  >
                    {choice}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
        <div className="space-y-3">
          <label className="text-sm font-black text-slate-500 uppercase tracking-widest px-1">Learner Strengths</label>
          <textarea 
            name="strengths" value={data.strengths} onChange={handleChange}
            className="w-full bg-slate-50 border border-slate-200 p-5 rounded-[2rem] h-32 focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all text-slate-700 font-medium" 
            placeholder="What does the learner excel at? Focus on their hidden talents..."
          />
        </div>
        <div className="space-y-3">
          <label className="text-sm font-black text-slate-500 uppercase tracking-widest px-1">Engagement & Interests</label>
          <textarea 
            name="interests" value={data.interests} onChange={handleChange}
            className="w-full bg-slate-50 border border-slate-200 p-5 rounded-[2rem] h-32 focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all text-slate-700 font-medium" 
            placeholder="Capitalize on these to boost motivation and focus..."
          />
        </div>
      </div>
    </div>
  );
};

export default LearnerProfile;
