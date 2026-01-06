
import React from 'react';
import { TeacherInputData, YesNo } from '../../types';

interface Props {
  data: TeacherInputData;
  update: (val: TeacherInputData) => void;
}

const TeacherInput: React.FC<Props> = ({ data, update }) => {
  const questions = [
    "1. Reading at grade level takes substantially longer time/effort?",
    "2. Higher comprehension when material is read TO him/her?",
    "3. Requires an adult/peer reader for specific tasks?",
    "4. Unable to physically access/manipulate print-based materials?",
    "5. Significant visual impairment preventing independent access?",
    "6. Loses his/her place while reading?",
    "7. Reads word by word?",
    "8. Skips word/lines or repeats/rereads lines?",
    "9. Gets distracted while reading?",
    "10. Currently uses technology to access print-based materials?",
    "11. Struggle with decoding?",
    "12. Struggle with understanding grade-level or key vocabulary?"
  ];

  const handleSelection = (idx: number, val: YesNo) => {
    update({
      ...data,
      questions: {
        ...data.questions,
        [idx + 1]: val
      }
    });
  };

  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h2 className="text-2xl font-bold text-slate-800">Teacher Input</h2>
        <p className="text-slate-500">Provide observations from the classroom environment.</p>
      </div>

      <div className="space-y-2">
        {questions.map((q, idx) => (
          <div key={idx} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-white border rounded-xl hover:border-blue-200 hover:shadow-sm transition gap-4">
            <span className="text-sm font-medium text-slate-700 flex-1">{q}</span>
            <div className="flex gap-2">
              <button 
                onClick={() => handleSelection(idx, 'Yes')}
                className={`px-6 py-2 rounded-lg text-sm font-bold border transition ${
                  data.questions[idx + 1] === 'Yes' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                Yes
              </button>
              <button 
                onClick={() => handleSelection(idx, 'No')}
                className={`px-6 py-2 rounded-lg text-sm font-bold border transition ${
                  data.questions[idx + 1] === 'No' ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                No
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeacherInput;
