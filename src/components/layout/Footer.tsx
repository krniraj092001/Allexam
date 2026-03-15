import { Link } from 'react-router-dom';
import { BookOpen, Send, Youtube, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <BookOpen className="h-8 w-8 text-indigo-400" />
              <span className="font-bold text-xl tracking-tight text-white">SarkariPrep</span>
            </Link>
            <p className="text-gray-400 text-sm mb-4">
              Your trusted platform for the latest government jobs, results, admit cards, and exam preparation.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Send className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-100">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/latest-jobs" className="hover:text-indigo-400 transition-colors">Latest Jobs</Link></li>
              <li><Link to="/admit-card" className="hover:text-indigo-400 transition-colors">Admit Card</Link></li>
              <li><Link to="/results" className="hover:text-indigo-400 transition-colors">Results</Link></li>
              <li><Link to="/syllabus" className="hover:text-indigo-400 transition-colors">Syllabus</Link></li>
              <li><Link to="/mock-test" className="hover:text-indigo-400 transition-colors">Mock Tests</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-100">Top Exams</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/exam/ssc-cgl" className="hover:text-indigo-400 transition-colors">SSC CGL</Link></li>
              <li><Link to="/exam/upsc-cse" className="hover:text-indigo-400 transition-colors">UPSC CSE</Link></li>
              <li><Link to="/exam/rrb-ntpc" className="hover:text-indigo-400 transition-colors">RRB NTPC</Link></li>
              <li><Link to="/exam/ibps-po" className="hover:text-indigo-400 transition-colors">IBPS PO</Link></li>
              <li><Link to="/exam/sbi-clerk" className="hover:text-indigo-400 transition-colors">SBI Clerk</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-100">Legal</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/about" className="hover:text-indigo-400 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-indigo-400 transition-colors">Contact Us</Link></li>
              <li><Link to="/privacy" className="hover:text-indigo-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/disclaimer" className="hover:text-indigo-400 transition-colors">Disclaimer</Link></li>
              <li><Link to="/terms" className="hover:text-indigo-400 transition-colors">Terms & Conditions</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} SarkariPrep. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Made with ❤️ for aspirants.</p>
        </div>
      </div>
    </footer>
  );
}
