
import React from 'react';
import { ParentInputData, YesNo } from '../../types';
import { Info, ChevronRight } from 'lucide-react';

interface Props {
  data: ParentInputData;
  update: (val: ParentInputData) => void;
  onSkip?: () => void;
}

const ParentInput: React.FC<Props> = ({ data, update, onSkip }) => {
  const questions = [
    "1. Does it seem your child understands better if you read to him/her?",
    "2. Does your child lose his/her place while reading?",
    "3. Does your child sometimes skip word/lines or repeat/reread lines?",
    "4. Does your child get distracted while reading?",
    "5. Does your child use technology to read books?",
    "6. Does your child read at home?"
  ];

  const handleQuestion = (idx: number, val: YesNo) => {
    update({
      ...data,
      questions: { ...data.questions, [idx + 1]: val }
    });
  };

  return (
    <div className="space-y-6">
      <div className="border-b pb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold text-slate-800">Parent Input</h2>
            <span className="bg-slate-100 text-slate-500 text-[10px] uppercase font-black px-2 py-0.5 rounded-full border border-slate-200">Optional</span>
          </div>
          <p className="text-slate-500">Home-based observations and concerns.</p>
        </div>
        {onSkip && (
          <button 
            onClick={onSkip}
            className="text-slate-400 hover:text-blue-600 text-sm font-bold flex items-center gap-1 transition"
          >
            Skip this section
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 flex gap-3">
        <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
        <p className="text-sm text-blue-700 leading-relaxed">
          <strong>This step is optional.</strong> While parent insights provide a more holistic view of the learner's reading habits, the recommendation engine can still provide valuable guidance using school-based data alone.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {questions.map((q, idx) => (
          <div key={idx} className="p-4 bg-white border rounded-xl flex flex-col justify-between gap-3">
            <span className="text-sm font-medium text-slate-700">{q}</span>
            <div className="flex gap-2">
              <button 
                onClick={() => handleQuestion(idx, 'Yes')}
                className={`flex-1 py-2 rounded-lg text-xs font-bold border transition ${
                  data.questions[idx + 1] === 'Yes' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600'
                }`}
              >
                Yes
              </button>
              <button 
                onClick={() => handleQuestion(idx, 'No')}
                className={`flex-1 py-2 rounded-lg text-xs font-bold border transition ${
                  data.questions[idx + 1] === 'No' ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-600'
                }`}
              >
                No
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-4 pt-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700">How would you describe your child's attitude about reading?</label>
          <textarea 
            className="w-full border p-3 rounded-xl h-24 outline-none focus:ring-2 focus:ring-blue-500"
            value={data.attitude}
            onChange={(e) => update({ ...data, attitude: e.target.value })}
            placeholder="Optional..."
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700">What types of books does your child read?</label>
          <textarea 
            className="w-full border p-3 rounded-xl h-24 outline-none focus:ring-2 focus:ring-blue-500"
            value={data.books}
            onChange={(e) => update({ ...data, books: e.target.value })}
            placeholder="Optional..."
          />
        </div>
      </div>
    </div>
  );
};

export default ParentInput;
