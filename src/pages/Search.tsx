import { useSearchParams, Link } from 'react-router-dom';
import { Search as SearchIcon, Briefcase, FileText, Award } from 'lucide-react';

const mockResults = [
  { id: 1, title: 'SSC CGL 2026 Notification Out', type: 'Job', date: 'Mar 14', icon: Briefcase, color: 'text-blue-600', bg: 'bg-blue-100' },
  { id: 2, title: 'RRB NTPC Recruitment 2026', type: 'Job', date: 'Mar 13', icon: Briefcase, color: 'text-blue-600', bg: 'bg-blue-100' },
  { id: 3, title: 'SSC CHSL Tier 1 Admit Card', type: 'Admit Card', date: 'Mar 14', icon: FileText, color: 'text-emerald-600', bg: 'bg-emerald-100' },
  { id: 4, title: 'SSC GD Constable Result 2026', type: 'Result', date: 'Mar 13', icon: Award, color: 'text-orange-600', bg: 'bg-orange-100' },
];

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const filteredResults = mockResults.filter(item => 
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.type.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Search Results</h1>
        <p className="text-gray-600">
          Showing results for <span className="font-semibold text-indigo-600">"{query}"</span>
        </p>
      </div>

      {filteredResults.length > 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <ul className="divide-y divide-gray-100">
            {filteredResults.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <Link 
                    to={`/exam/${item.id}`}
                    className="flex items-center p-4 hover:bg-gray-50 transition-colors group"
                  >
                    <div className={`p-3 rounded-xl ${item.bg} mr-4 shrink-0`}>
                      <Icon className={`h-6 w-6 ${item.color}`} />
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-lg font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors mb-1">
                        {item.title}
                      </h3>
                      <div className="flex items-center gap-3 text-sm text-gray-500">
                        <span className="font-medium px-2 py-0.5 rounded-md bg-gray-100">{item.type}</span>
                        <span>•</span>
                        <span>{item.date}</span>
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <SearchIcon className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">No results found</h3>
          <p className="text-gray-500 max-w-md mx-auto">
            We couldn't find any matches for "{query}". Try checking your spelling or using more general keywords.
          </p>
        </div>
      )}
    </div>
  );
}
