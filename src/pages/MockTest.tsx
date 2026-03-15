import { Link } from 'react-router-dom';
import { Target, BrainCircuit, Clock, Users, ArrowRight } from 'lucide-react';

const mockTests = [
  { id: 'ssc-cgl-full', title: 'SSC CGL Tier 1 Full Mock', category: 'SSC', questions: 100, time: 60, participants: '45k+' },
  { id: 'rrb-ntpc-full', title: 'RRB NTPC CBT 1 Full Mock', category: 'Railway', questions: 100, time: 90, participants: '32k+' },
  { id: 'bank-po-pre', title: 'IBPS PO Prelims Mock Test', category: 'Banking', questions: 100, time: 60, participants: '28k+' },
  { id: 'upsc-pre-gs', title: 'UPSC CSE GS Paper 1 Mock', category: 'UPSC', questions: 100, time: 120, participants: '15k+' },
  { id: 'daily-quant', title: 'Daily Quant Speed Test', category: 'Math', questions: 20, time: 15, participants: '12k+' },
  { id: 'daily-reasoning', title: 'Daily Reasoning Challenge', category: 'Reasoning', questions: 20, time: 15, participants: '14k+' },
];

export default function MockTest() {
  return (
    <div className="max-w-6xl mx-auto animate-in fade-in duration-500">
      <div className="bg-indigo-900 rounded-3xl p-8 md:p-12 text-white mb-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-indigo-600 rounded-full blur-3xl opacity-30" />
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 flex items-center gap-3">
            <Target className="h-10 w-10 text-indigo-400" />
            Free Mock Tests & Quizzes
          </h1>
          <p className="text-indigo-100 text-lg mb-8">
            Practice with latest pattern mock tests, chapter-wise quizzes, and previous year papers to boost your exam preparation.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-white text-indigo-900 px-6 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-colors">
              Take Daily Quiz
            </button>
            <button className="bg-indigo-800 border border-indigo-700 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors">
              View My Performance
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Popular Mock Tests</h2>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {['All', 'SSC', 'Railway', 'Banking', 'UPSC', 'State'].map((cat) => (
            <button key={cat} className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap ${cat === 'All' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockTests.map((test) => (
          <div key={test.id} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full group">
            <div className="flex justify-between items-start mb-4">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 uppercase tracking-wider">
                {test.category}
              </span>
              <BrainCircuit className="h-5 w-5 text-gray-400 group-hover:text-indigo-600 transition-colors" />
            </div>
            
            <h3 className="text-lg font-bold text-gray-900 leading-tight mb-4 group-hover:text-indigo-600 transition-colors">
              {test.title}
            </h3>
            
            <div className="grid grid-cols-3 gap-2 mb-6 text-sm text-gray-500">
              <div className="flex flex-col items-center p-2 bg-gray-50 rounded-lg">
                <span className="font-semibold text-gray-900">{test.questions}</span>
                <span className="text-xs">Questions</span>
              </div>
              <div className="flex flex-col items-center p-2 bg-gray-50 rounded-lg">
                <span className="font-semibold text-gray-900">{test.time}m</span>
                <span className="text-xs">Duration</span>
              </div>
              <div className="flex flex-col items-center p-2 bg-gray-50 rounded-lg">
                <span className="font-semibold text-gray-900">{test.participants}</span>
                <span className="text-xs">Attempted</span>
              </div>
            </div>
            
            <div className="mt-auto pt-4 border-t border-gray-100">
              <Link 
                to={`/quiz/${test.id}`}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-indigo-600 text-white hover:bg-indigo-700 rounded-xl font-semibold transition-colors"
              >
                Start Test <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
