import { Link } from 'react-router-dom';
import { Newspaper, Download, ChevronRight } from 'lucide-react';

const news = [
  { id: 1, title: 'Union Budget 2026 Highlights: Key Takeaways for Exams', date: 'Mar 14' },
  { id: 2, title: 'New Appointments in RBI and SEBI (March 2026)', date: 'Mar 13' },
  { id: 3, title: 'India wins 5 Gold Medals in Asian Athletics Championship', date: 'Mar 12' },
  { id: 4, title: 'ISRO successfully launches new communication satellite', date: 'Mar 11' },
];

export default function CurrentAffairsSection() {
  return (
    <section className="mb-16">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Newspaper className="h-6 w-6 text-indigo-600" />
          Daily Current Affairs
        </h2>
        <Link to="/current-affairs" className="text-indigo-600 hover:text-indigo-800 font-medium text-sm flex items-center gap-1">
          Read More
        </Link>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 bg-gray-50/50">
            <h3 className="font-bold text-lg text-gray-900">Today's Top Headlines</h3>
          </div>
          <ul className="divide-y divide-gray-100">
            {news.map((item) => (
              <li key={item.id}>
                <Link to={`/current-affairs/${item.id}`} className="flex items-start gap-4 p-4 hover:bg-gray-50 transition-colors group">
                  <div className="flex-shrink-0 w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex flex-col items-center justify-center font-bold text-sm border border-indigo-100">
                    <span>{item.date.split(' ')[1]}</span>
                    <span className="text-[10px] uppercase">{item.date.split(' ')[0]}</span>
                  </div>
                  <div className="flex-grow">
                    <h4 className="text-base font-medium text-gray-900 group-hover:text-indigo-600 transition-colors line-clamp-2">
                      {item.title}
                    </h4>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-indigo-600 shrink-0 self-center" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
          
          <div>
            <div className="inline-flex items-center justify-center p-3 bg-white/20 rounded-xl mb-6 backdrop-blur-sm">
              <Download className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Free PDF Notes</h3>
            <p className="text-indigo-100 mb-6">
              Download monthly current affairs capsules, static GK notes, and previous year question papers.
            </p>
          </div>
          
          <div className="space-y-3">
            <button className="w-full bg-white text-indigo-600 hover:bg-gray-50 font-semibold py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2">
              March 2026 Capsule <Download className="h-4 w-4" />
            </button>
            <button className="w-full bg-indigo-700/50 hover:bg-indigo-700 text-white border border-indigo-400/30 font-semibold py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2">
              Static GK Notes <Download className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
