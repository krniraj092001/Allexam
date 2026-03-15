import { Link } from 'react-router-dom';
import { FileText, Search, Filter } from 'lucide-react';

const admitCards = [
  { id: 1, title: 'SSC CHSL Tier 1 Admit Card 2026', org: 'Staff Selection Commission', date: 'Mar 14', examDate: 'Apr 10-20, 2026' },
  { id: 2, title: 'UPSC NDA 1 Admit Card', org: 'Union Public Service Commission', date: 'Mar 12', examDate: 'Apr 21, 2026' },
  { id: 3, title: 'IBPS Clerk Mains Call Letter', org: 'Institute of Banking Personnel Selection', date: 'Mar 11', examDate: 'Mar 30, 2026' },
  { id: 4, title: 'Airforce Agniveer Vayu Intake 01/2026', org: 'Indian Airforce', date: 'Mar 08', examDate: 'Mar 25, 2026' },
  { id: 5, title: 'CTET July 2026 Pre Admit Card', org: 'CBSE', date: 'Mar 05', examDate: 'Jul 07, 2026' },
];

export default function AdmitCard() {
  return (
    <div className="max-w-5xl mx-auto animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <FileText className="h-8 w-8 text-emerald-600" />
            Admit Cards 2026
          </h1>
          <p className="text-gray-500 mt-2">Download hall tickets and call letters for upcoming exams.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search admit cards..." 
              className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 w-full md:w-64"
            />
          </div>
          <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-600 transition-colors">
            <Filter className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="p-4 font-semibold text-gray-600">Exam Name / Organization</th>
                <th className="p-4 font-semibold text-gray-600 hidden sm:table-cell">Update Date</th>
                <th className="p-4 font-semibold text-gray-600">Exam Date</th>
                <th className="p-4 font-semibold text-gray-600 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {admitCards.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="p-4">
                    <Link to={`/exam/${item.id}`} className="block">
                      <span className="font-semibold text-emerald-600 group-hover:text-emerald-800 transition-colors block mb-1">
                        {item.title}
                      </span>
                      <span className="text-sm text-gray-500">{item.org}</span>
                    </Link>
                  </td>
                  <td className="p-4 text-sm text-gray-600 hidden sm:table-cell">{item.date}</td>
                  <td className="p-4 text-sm font-medium text-gray-900">{item.examDate}</td>
                  <td className="p-4 text-right">
                    <Link 
                      to={`/exam/${item.id}`}
                      className="inline-flex items-center justify-center px-4 py-2 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg text-sm font-medium transition-colors"
                    >
                      Download
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
