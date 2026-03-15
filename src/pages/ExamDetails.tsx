import { Link } from 'react-router-dom';
import { FileText, Download, CheckCircle2, BookOpen, BrainCircuit } from 'lucide-react';

export default function ExamDetails() {
  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-500">
      {/* Header */}
      <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full blur-3xl -z-10" />
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center font-bold text-2xl">
            SSC
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">SSC CGL 2026</h1>
            <p className="text-gray-500">Staff Selection Commission Combined Graduate Level</p>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-4 mb-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-sm font-medium border border-emerald-200">
            <CheckCircle2 className="h-4 w-4" /> Application Active
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-sm font-medium border border-gray-200">
            Last Date: 15 May 2026
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-gray-100 pt-8">
          <div>
            <p className="text-sm text-gray-500 mb-1">Total Vacancies</p>
            <p className="font-bold text-gray-900 text-lg">15,000+</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Age Limit</p>
            <p className="font-bold text-gray-900 text-lg">18-32 Years</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Qualification</p>
            <p className="font-bold text-gray-900 text-lg">Graduation</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Salary</p>
            <p className="font-bold text-gray-900 text-lg">Level 4 to 8</p>
          </div>
        </div>
      </div>

      {/* Content Sections */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          {/* Important Dates */}
          <section className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <FileText className="h-5 w-5 text-indigo-600" /> Important Dates
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <span className="text-gray-600">Application Start</span>
                <span className="font-medium text-gray-900">15 April 2026</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <span className="text-gray-600">Last Date to Apply</span>
                <span className="font-medium text-red-600">15 May 2026</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <span className="text-gray-600">Tier 1 Exam Date</span>
                <span className="font-medium text-indigo-600">15-25 July 2026</span>
              </div>
            </div>
          </section>

          {/* Syllabus Overview */}
          <section className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-indigo-600" /> Syllabus Overview (Tier 1)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-2">General Intelligence</h3>
                <p className="text-sm text-gray-500">25 Questions • 50 Marks</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-2">General Awareness</h3>
                <p className="text-sm text-gray-500">25 Questions • 50 Marks</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-2">Quantitative Aptitude</h3>
                <p className="text-sm text-gray-500">25 Questions • 50 Marks</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-2">English Comprehension</h3>
                <p className="text-sm text-gray-500">25 Questions • 50 Marks</p>
              </div>
            </div>
            <button className="mt-4 w-full py-3 text-indigo-600 font-medium hover:bg-indigo-50 rounded-xl transition-colors flex items-center justify-center gap-2">
              Download Full Syllabus PDF <Download className="h-4 w-4" />
            </button>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Action Cards */}
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-6 text-white shadow-md">
            <h3 className="text-xl font-bold mb-2">Ready to Apply?</h3>
            <p className="text-indigo-100 text-sm mb-6">Make sure you have all required documents before starting.</p>
            <button className="w-full bg-white text-indigo-600 hover:bg-gray-50 font-bold py-3 px-4 rounded-xl transition-colors shadow-sm">
              Apply Online Now
            </button>
            <button className="w-full mt-3 bg-indigo-800/50 hover:bg-indigo-800 text-white border border-indigo-400/30 font-semibold py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2">
              Official Notification <Download className="h-4 w-4" />
            </button>
          </div>

          {/* Study Material */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-4">Study Material</h3>
            <div className="space-y-3">
              <Link to="/mock-test" className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all group">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-100">
                    <BrainCircuit className="h-4 w-4" />
                  </div>
                  <span className="font-medium text-gray-700 group-hover:text-gray-900">Mock Tests</span>
                </div>
              </Link>
              <Link to="/syllabus" className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all group">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg group-hover:bg-emerald-100">
                    <FileText className="h-4 w-4" />
                  </div>
                  <span className="font-medium text-gray-700 group-hover:text-gray-900">Previous Papers</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
