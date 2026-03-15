import { Clock, Calendar } from 'lucide-react';

const exams = [
  { name: 'SSC CGL 2026 Tier 1', date: '2026-07-15T00:00:00Z', daysLeft: 124 },
  { name: 'UPSC CSE Prelims', date: '2026-05-26T00:00:00Z', daysLeft: 73 },
  { name: 'RRB NTPC CBT 1', date: '2026-08-10T00:00:00Z', daysLeft: 149 },
];

export default function ExamCountdown() {
  return (
    <section className="mb-16">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Clock className="h-6 w-6 text-indigo-600" />
          Exam Countdown
        </h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {exams.map((exam, index) => (
          <div key={index} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50 rounded-bl-full -z-10 group-hover:bg-indigo-100 transition-colors" />
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-bold text-lg text-gray-900 leading-tight pr-8">{exam.name}</h3>
              <Calendar className="h-5 w-5 text-indigo-400 shrink-0" />
            </div>
            
            <div className="flex items-end gap-2">
              <span className="text-4xl font-black text-indigo-600 tracking-tighter">
                {exam.daysLeft}
              </span>
              <span className="text-sm font-medium text-gray-500 mb-1 uppercase tracking-wide">Days Left</span>
            </div>
            
            <div className="mt-4 pt-4 border-t border-gray-100 text-sm text-gray-500 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Expected: {new Date(exam.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
