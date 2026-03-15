import { Link } from 'react-router-dom';
import { Award, Search, Filter } from 'lucide-react';

const results = [
  { id: 1, title: 'SSC GD Constable Result 2026', org: 'Staff Selection Commission', date: 'Mar 13', status: 'Declared' },
  { id: 2, title: 'UPSC CDS 1 Final Result', org: 'Union Public Service Commission', date: 'Mar 10', status: 'Declared' },
  { id: 3, title: 'SBI Clerk Prelims Result', org: 'State Bank of India', date: 'Mar 09', status: 'Declared' },
  { id: 4, title: 'CTET Jan 2026 Result', org: 'CBSE', date: 'Mar 05', status: 'Declared' },
  { id: 5, title: 'UPPSC RO ARO Prelims Result', org: 'UPPSC', date: 'Mar 01', status: 'Declared' },
];

export default function Results() {
  return (
    <div className="max-w-5xl mx-auto animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Award className="h-8 w-8 text-orange-600" />
            Exam Results 2026
          </h1>
          <p className="text-gray-500 mt-2">Check latest sarkari exam results, merit lists, and cut-offs.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search results..." 
              className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 w-full md:w-64"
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
                <th className="p-4 font-semibold text-gray-600 hidden sm:table-cell">Declaration Date</th>
                <th className="p-4 font-semibold text-gray-600">Status</th>
                <th className="p-4 font-semibold text-gray-600 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {results.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="p-4">
                    <Link to={`/exam/${item.id}`} className="block">
                      <span className="font-semibold text-orange-600 group-hover:text-orange-800 transition-colors block mb-1">
                        {item.title}
                      </span>
                      <span className="text-sm text-gray-500">{item.org}</span>
                    </Link>
                  </td>
                  <td className="p-4 text-sm text-gray-600 hidden sm:table-cell">{item.date}</td>
                  <td className="p-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {item.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <Link 
                      to={`/exam/${item.id}`}
                      className="inline-flex items-center justify-center px-4 py-2 bg-orange-50 text-orange-700 hover:bg-orange-100 rounded-lg text-sm font-medium transition-colors"
                    >
                      Check Result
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
