import { Link } from 'react-router-dom';
import { Briefcase, Search, Filter } from 'lucide-react';

const jobs = [
  { id: 1, title: 'SSC CGL 2026 Notification Out', org: 'Staff Selection Commission', date: 'Mar 14', lastDate: 'May 15, 2026', category: 'SSC' },
  { id: 2, title: 'RRB NTPC Recruitment 2026', org: 'Railway Recruitment Board', date: 'Mar 13', lastDate: 'Jun 10, 2026', category: 'Railway' },
  { id: 3, title: 'UPSC CSE Prelims Online Form', org: 'Union Public Service Commission', date: 'Mar 12', lastDate: 'Apr 05, 2026', category: 'UPSC' },
  { id: 4, title: 'SBI PO Vacancy 2026 Apply Online', org: 'State Bank of India', date: 'Mar 10', lastDate: 'Apr 20, 2026', category: 'Banking' },
  { id: 5, title: 'UP Police Constable Recruitment', org: 'UPPRPB', date: 'Mar 09', lastDate: 'Apr 15, 2026', category: 'State' },
  { id: 6, title: 'DSSSB TGT PGT Vacancy', org: 'Delhi Subordinate Services', date: 'Mar 08', lastDate: 'May 01, 2026', category: 'Teaching' },
];

export default function LatestJobs() {
  return (
    <div className="max-w-5xl mx-auto animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Briefcase className="h-8 w-8 text-indigo-600" />
            Latest Government Jobs 2026
          </h1>
          <p className="text-gray-500 mt-2">Find and apply for the newest Sarkari Naukri across India.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search jobs..." 
              className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 w-full md:w-64"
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
                <th className="p-4 font-semibold text-gray-600">Post Name / Organization</th>
                <th className="p-4 font-semibold text-gray-600 hidden md:table-cell">Category</th>
                <th className="p-4 font-semibold text-gray-600 hidden sm:table-cell">Post Date</th>
                <th className="p-4 font-semibold text-gray-600">Last Date</th>
                <th className="p-4 font-semibold text-gray-600 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {jobs.map((job) => (
                <tr key={job.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="p-4">
                    <Link to={`/exam/${job.id}`} className="block">
                      <span className="font-semibold text-indigo-600 group-hover:text-indigo-800 transition-colors block mb-1">
                        {job.title}
                      </span>
                      <span className="text-sm text-gray-500">{job.org}</span>
                    </Link>
                  </td>
                  <td className="p-4 hidden md:table-cell">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      {job.category}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-gray-600 hidden sm:table-cell">{job.date}</td>
                  <td className="p-4 text-sm font-medium text-red-600">{job.lastDate}</td>
                  <td className="p-4 text-right">
                    <Link 
                      to={`/exam/${job.id}`}
                      className="inline-flex items-center justify-center px-4 py-2 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-lg text-sm font-medium transition-colors"
                    >
                      Details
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
