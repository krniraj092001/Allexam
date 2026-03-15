import { Link } from 'react-router-dom';
import { BrainCircuit, Trophy, Target, ArrowRight } from 'lucide-react';

const quizzes = [
  { id: 'daily-10', title: 'Daily 10 Questions', category: 'Mixed', participants: '12.5k', color: 'bg-indigo-50 text-indigo-600' },
  { id: 'ssc-cgl', title: 'SSC CGL Mock Mini', category: 'SSC', participants: '8.2k', color: 'bg-blue-50 text-blue-600' },
  { id: 'current-affairs', title: 'Today Current Affairs', category: 'GK', participants: '15.1k', color: 'bg-emerald-50 text-emerald-600' },
  { id: 'math-tricks', title: 'Quant Speed Test', category: 'Math', participants: '5.4k', color: 'bg-orange-50 text-orange-600' },
];

export default function QuizSection() {
  return (
    <section className="mb-16 bg-gray-900 rounded-3xl p-8 lg:p-12 text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-indigo-600 rounded-full blur-3xl opacity-20" />
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-purple-600 rounded-full blur-3xl opacity-20" />
      
      <div className="relative z-10 flex flex-col lg:flex-row gap-12 items-center">
        <div className="lg:w-1/3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-sm font-medium mb-6">
            <Trophy className="h-4 w-4" /> Daily Challenge
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 leading-tight">
            Test Your Preparation Level
          </h2>
          <p className="text-gray-400 mb-8 text-lg">
            Join thousands of aspirants taking daily quizzes. Check your rank on the leaderboard and improve your speed.
          </p>
          <Link 
            to="/mock-test" 
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
          >
            View All Quizzes <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
        
        <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
          {quizzes.map((quiz) => (
            <Link 
              key={quiz.id} 
              to={`/quiz/${quiz.id}`}
              className="bg-gray-800/50 hover:bg-gray-800 border border-gray-700 hover:border-indigo-500/50 p-6 rounded-2xl transition-all group flex flex-col"
            >
              <div className="flex justify-between items-start mb-4">
                <span className={`px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider ${quiz.color}`}>
                  {quiz.category}
                </span>
                <BrainCircuit className="h-5 w-5 text-gray-500 group-hover:text-indigo-400 transition-colors" />
              </div>
              <h3 className="text-lg font-bold text-gray-100 mb-2 group-hover:text-white transition-colors">
                {quiz.title}
              </h3>
              <div className="mt-auto pt-4 flex items-center justify-between text-sm text-gray-400">
                <span className="flex items-center gap-1.5">
                  <Target className="h-4 w-4" /> 10 Qs
                </span>
                <span>{quiz.participants} joined</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
