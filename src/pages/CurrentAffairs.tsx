import { Link } from 'react-router-dom';
import { Newspaper, Calendar, Search, Download } from 'lucide-react';

const newsItems = [
  { id: 1, title: 'Union Budget 2026 Highlights: Key Takeaways for Competitive Exams', date: 'March 14, 2026', category: 'Economy', readTime: '5 min read' },
  { id: 2, title: 'New Appointments in RBI and SEBI (March 2026)', date: 'March 13, 2026', category: 'Appointments', readTime: '3 min read' },
  { id: 3, title: 'India wins 5 Gold Medals in Asian Athletics Championship', date: 'March 12, 2026', category: 'Sports', readTime: '4 min read' },
  { id: 4, title: 'ISRO successfully launches new communication satellite GSAT-26', date: 'March 11, 2026', category: 'Science & Tech', readTime: '6 min read' },
  { id: 5, title: 'G20 Summit 2026: Major Agreements and Declarations', date: 'March 10, 2026', category: 'International', readTime: '7 min read' },
];

export default function CurrentAffairs() {
  return (
    <div className="max-w-5xl mx-auto animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Newspaper className="h-8 w-8 text-indigo-600" />
            Daily Current Affairs
          </h1>
          <p className="text-gray-500 mt-2">Stay updated with the latest national and international news for exams.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search news..." 
              className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 w-full md:w-64"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {newsItems.map((item) => (
            <article key={item.id} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700">
                  {item.category}
                </span>
                <span className="text-sm text-gray-500 flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> {item.date}
                </span>
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-3 hover:text-indigo-600 transition-colors">
                <Link to={`/current-affairs/${item.id}`}>{item.title}</Link>
              </h2>
              <p className="text-gray-600 mb-4 line-clamp-2">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500 font-medium">{item.readTime}</span>
                <Link to={`/current-affairs/${item.id}`} className="text-indigo-600 font-medium hover:text-indigo-800 text-sm flex items-center gap-1">
                  Read Full Article
                </Link>
              </div>
            </article>
          ))}
          
          <div className="flex justify-center mt-8">
            <button className="px-6 py-2 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors">
              Load More
            </button>
          </div>
        </div>

        <div className="space-y-6">
          {/* Monthly PDF Downloads */}
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-6 text-white shadow-md">
            <h3 className="text-xl font-bold mb-2">Monthly PDF Capsules</h3>
            <p className="text-indigo-100 text-sm mb-6">Download compiled current affairs for quick revision.</p>
            
            <div className="space-y-3">
              <button className="w-full bg-white text-indigo-600 hover:bg-gray-50 font-semibold py-3 px-4 rounded-xl transition-colors flex items-center justify-between group">
                <span>February 2026</span>
                <Download className="h-4 w-4 text-indigo-400 group-hover:text-indigo-600" />
              </button>
              <button className="w-full bg-indigo-800/50 hover:bg-indigo-800 text-white border border-indigo-400/30 font-semibold py-3 px-4 rounded-xl transition-colors flex items-center justify-between">
                <span>January 2026</span>
                <Download className="h-4 w-4" />
              </button>
              <button className="w-full bg-indigo-800/50 hover:bg-indigo-800 text-white border border-indigo-400/30 font-semibold py-3 px-4 rounded-xl transition-colors flex items-center justify-between">
                <span>December 2025</span>
                <Download className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Daily Quiz Promo */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-2">Test Your Knowledge</h3>
            <p className="text-sm text-gray-500 mb-4">Take today's current affairs quiz to check your retention.</p>
            <Link to="/quiz/current-affairs" className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-xl font-semibold transition-colors">
              Start Daily Quiz
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
