import { Search, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <div className="relative bg-indigo-900 rounded-3xl overflow-hidden mb-12">
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover opacity-20"
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          alt="Students studying"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900 via-indigo-900/90 to-transparent" />
      </div>
      
      <div className="relative px-6 py-16 sm:px-12 sm:py-24 lg:py-32 lg:px-16 max-w-4xl">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl mb-6">
          Your Gateway to <span className="text-indigo-400">Government Jobs</span>
        </h1>
        <p className="mt-6 text-xl text-indigo-100 max-w-2xl mb-10">
          Get the latest Sarkari jobs, results, admit cards, syllabus, previous papers, and mock tests for SSC, UPSC, Banking, Railway, and State exams.
        </p>
        
        <div className="mt-10 max-w-xl">
          <div className="relative flex items-center">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-6 w-6 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-12 pr-4 py-4 rounded-full border-0 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-lg shadow-lg"
              placeholder="Search exams, jobs, syllabus..."
            />
            <button className="absolute right-2 top-2 bottom-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 rounded-full font-medium transition-colors flex items-center gap-2">
              Search
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <div className="flex items-center gap-2 text-indigo-100 text-sm font-medium">
            <span className="bg-indigo-800/50 px-3 py-1 rounded-full border border-indigo-700/50">Trending:</span>
          </div>
          <Link to="/exam/ssc-cgl" className="text-indigo-200 hover:text-white text-sm font-medium transition-colors bg-indigo-800/30 px-3 py-1 rounded-full border border-indigo-700/30 hover:bg-indigo-700/50">SSC CGL 2026</Link>
          <Link to="/exam/rrb-ntpc" className="text-indigo-200 hover:text-white text-sm font-medium transition-colors bg-indigo-800/30 px-3 py-1 rounded-full border border-indigo-700/30 hover:bg-indigo-700/50">RRB NTPC</Link>
          <Link to="/exam/upsc-cse" className="text-indigo-200 hover:text-white text-sm font-medium transition-colors bg-indigo-800/30 px-3 py-1 rounded-full border border-indigo-700/30 hover:bg-indigo-700/50">UPSC CSE</Link>
        </div>
      </div>
    </div>
  );
}
