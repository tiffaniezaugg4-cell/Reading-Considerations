
import React from 'react';
import { LearnerInputData } from '../../types';

interface Props {
  data: LearnerInputData;
  update: (val: LearnerInputData) => void;
}

const LearnerInput: React.FC<Props> = ({ data, update }) => {
  const ratingsItems = [
    "1. How I feel when an adult reads to me",
    "2. How I feel when a partner reads to me",
    "3. How I feel when asked to read aloud in front of teacher",
    "4. How I feel when I read with a partner",
    "5. How I feel when asked to read aloud in class",
    "6. How I feel when I read to myself silently",
    "7. How I feel when I read aloud to myself",
    "8. How I feel when I listen and read with a computer (voice)",
    "9. How I feel when I listen and read audiobooks (human voice)",
    "10. How I feel when I read books on a device (Kindle, iPad)",
    "11. How do you feel when you need to wait to have an adult read to you",
    "12. How do you feel when you need to leave the room to have something read to you"
  ];

  const ratingLabels = [
    { label: "I haven't tried it", color: 'bg-slate-200' },
    { label: "I don't like it", color: 'bg-red-100 text-red-700' },
    { label: "I like it a little", color: 'bg-yellow-100 text-yellow-700' },
    { label: "I really like it", color: 'bg-green-100 text-green-700' }
  ];

  const setRating = (idx: number, val: number) => {
    update({
      ...data,
      ratings: { ...data.ratings, [idx + 1]: val }
    });
  };

  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h2 className="text-2xl font-bold text-slate-800">Learner Input</h2>
        <p className="text-slate-500">How the learner feels about different reading methods.</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr>
              <th className="p-4 bg-slate-50 rounded-tl-xl text-sm font-bold text-slate-600">Method</th>
              {ratingLabels.map((l, i) => (
                <th key={i} className={`p-4 bg-slate-50 text-xs font-bold text-center border-l text-slate-600 ${i === 3 ? 'rounded-tr-xl' : ''}`}>
                  {l.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ratingsItems.map((item, idx) => (
              <tr key={idx} className="border-b hover:bg-slate-50 transition">
                <td className="p-4 text-sm text-slate-700 font-medium">{item}</td>
                {[1, 2, 3, 4].map(val => (
                  <td key={val} className="p-4 text-center border-l">
                    <input 
                      type="radio" 
                      name={`rating-${idx}`} 
                      checked={data.ratings[idx + 1] === val}
                      onChange={() => setRating(idx, val)}
                      className="w-5 h-5 text-blue-600 focus:ring-blue-500 cursor-pointer"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100">
        <h4 className="font-bold text-blue-800 mb-4">Additional Insights</h4>
        <textarea 
          placeholder="What do you do when you have difficulty reading? (e.g. take breaks, use finger, reread, ask for help...)"
          className="w-full p-4 rounded-xl border border-blue-200 outline-none focus:ring-2 focus:ring-blue-400 h-32"
          value={data.additionalComments}
          onChange={(e) => update({ ...data, additionalComments: e.target.value })}
        />
      </div>
    </div>
  );
};

export default LearnerInput;
