import { Link } from 'react-router-dom';
import { BookOpen, Search, Download } from 'lucide-react';

const syllabuses = [
  { id: 1, title: 'SSC CGL Tier 1 & 2 Syllabus 2026', org: 'Staff Selection Commission', category: 'SSC' },
  { id: 2, title: 'UPSC CSE Prelims & Mains Syllabus', org: 'Union Public Service Commission', category: 'UPSC' },
  { id: 3, title: 'RRB NTPC CBT 1 & 2 Syllabus', org: 'Railway Recruitment Board', category: 'Railway' },
  { id: 4, title: 'SBI PO Prelims & Mains Syllabus', org: 'State Bank of India', category: 'Banking' },
  { id: 5, title: 'UP Police Constable Syllabus', org: 'UPPRPB', category: 'State' },
];

export default function Syllabus() {
  return (
    <div className="max-w-5xl mx-auto animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <BookOpen className="h-8 w-8 text-indigo-600" />
            Exam Syllabus & Pattern
          </h1>
          <p className="text-gray-500 mt-2">Download official syllabus PDFs and exam patterns for all government exams.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search syllabus..." 
              className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 w-full md:w-64"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {syllabuses.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">
            <div className="mb-4">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 mb-3">
                {item.category}
              </span>
              <h3 className="text-lg font-bold text-gray-900 leading-tight mb-2">{item.title}</h3>
              <p className="text-sm text-gray-500">{item.org}</p>
            </div>
            
            <div className="mt-auto pt-4 flex gap-3">
              <Link 
                to={`/exam/${item.id}`}
                className="flex-1 inline-flex items-center justify-center px-4 py-2 bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200 rounded-lg text-sm font-medium transition-colors"
              >
                View Details
              </Link>
              <button className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-lg text-sm font-medium transition-colors">
                PDF <Download className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
