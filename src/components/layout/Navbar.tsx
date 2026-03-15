import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Bell, Search, BookOpen } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const searchRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { name: 'Latest Jobs', path: '/latest-jobs' },
    { name: 'JEE & NEET Free Test', path: 'https://jee-neet-quiz-app.vercel.app/', external: true },
    { name: 'Admit Card', path: '/admit-card' },
    { name: 'Results', path: '/results' },
    { name: 'Syllabus', path: '/syllabus' },
    { name: 'Mock Test', path: '/mock-test' },
    { name: 'Current Affairs', path: '/current-affairs' },
  ];

  const notifications = [
    { id: 1, text: 'SSC CGL 2026 Notification Released', time: '2 hours ago', unread: true },
    { id: 2, text: 'RRB NTPC Admit Card Available', time: '5 hours ago', unread: true },
    { id: 3, text: 'New Mock Test added for UPSC', time: '1 day ago', unread: true },
    { id: 4, text: 'SBI PO Results Declared', time: '2 days ago', unread: false },
  ];

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearchOpen(false);
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <BookOpen className="h-8 w-8 text-indigo-600" />
              <span className="font-bold text-xl tracking-tight text-indigo-900">SarkariPrep</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              link.external ? (
                <a
                  key={link.name}
                  href={link.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-indigo-600 font-medium transition-colors"
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-gray-600 hover:text-indigo-600 font-medium transition-colors"
                >
                  {link.name}
                </Link>
              )
            ))}
            
            <div className="flex items-center gap-4 border-l pl-4">
              {/* Search Dropdown */}
              <div className="relative" ref={searchRef}>
                <button 
                  className="text-gray-500 hover:text-indigo-600 transition-colors flex items-center justify-center p-1"
                  onClick={() => {
                    setIsSearchOpen(!isSearchOpen);
                    setIsNotificationsOpen(false);
                  }}
                >
                  <Search className="h-5 w-5" />
                </button>
                
                {isSearchOpen && (
                  <div className="absolute right-0 mt-3 w-72 bg-white rounded-lg shadow-xl border border-gray-100 p-3 z-50 animate-in fade-in slide-in-from-top-2">
                    <form onSubmit={handleSearch} className="flex items-center bg-gray-50 rounded-md px-3 py-2 border border-gray-200 focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500 transition-all">
                      <Search className="h-4 w-4 text-gray-400 mr-2 shrink-0" />
                      <input
                        type="text"
                        placeholder="Search exams, jobs..."
                        className="bg-transparent border-none outline-none w-full text-sm text-gray-800 placeholder-gray-400"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        autoFocus
                      />
                    </form>
                  </div>
                )}
              </div>

              {/* Notifications Dropdown */}
              <div className="relative" ref={notifRef}>
                <button 
                  className="text-gray-500 hover:text-indigo-600 transition-colors relative flex items-center justify-center p-1"
                  onClick={() => {
                    setIsNotificationsOpen(!isNotificationsOpen);
                    setIsSearchOpen(false);
                  }}
                >
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full transform translate-x-1/4 -translate-y-1/4">
                    3
                  </span>
                </button>

                {isNotificationsOpen && (
                  <div className="absolute right-0 mt-3 w-80 bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2">
                    <div className="bg-gray-50 px-4 py-3 border-b border-gray-100 flex justify-between items-center">
                      <h3 className="text-sm font-bold text-gray-800">Notifications</h3>
                      <button className="text-xs text-indigo-600 hover:text-indigo-800 font-medium">Mark all as read</button>
                    </div>
                    <div className="max-h-[320px] overflow-y-auto">
                      {notifications.map(n => (
                        <div key={n.id} className={`px-4 py-3 border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors ${n.unread ? 'bg-indigo-50/30' : ''}`}>
                          <div className="flex justify-between items-start gap-2">
                            <p className={`text-sm ${n.unread ? 'text-gray-900 font-medium' : 'text-gray-700'}`}>{n.text}</p>
                            {n.unread && <span className="w-2 h-2 bg-indigo-600 rounded-full shrink-0 mt-1.5"></span>}
                          </div>
                          <p className="text-xs text-gray-500 mt-1">{n.time}</p>
                        </div>
                      ))}
                    </div>
                    <div className="px-4 py-3 text-center border-t border-gray-100 bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer">
                      <span className="text-sm text-indigo-600 font-semibold">View All Notifications</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Mobile menu button & icons */}
          <div className="flex items-center md:hidden gap-3">
            {/* Mobile Search */}
            <button 
              className="text-gray-500 hover:text-indigo-600 transition-colors p-2"
              onClick={() => {
                setIsSearchOpen(!isSearchOpen);
                setIsNotificationsOpen(false);
                setIsOpen(false);
              }}
            >
              <Search className="h-5 w-5" />
            </button>

            {/* Mobile Notifications */}
            <button 
              className="text-gray-500 hover:text-indigo-600 transition-colors relative p-2"
              onClick={() => {
                setIsNotificationsOpen(!isNotificationsOpen);
                setIsSearchOpen(false);
                setIsOpen(false);
              }}
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                3
              </span>
            </button>

            <button
              onClick={() => {
                setIsOpen(!isOpen);
                setIsSearchOpen(false);
                setIsNotificationsOpen(false);
              }}
              className="text-gray-500 hover:text-indigo-600 focus:outline-none p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Search Dropdown */}
      {isSearchOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white p-4 absolute w-full shadow-lg z-40 animate-in slide-in-from-top-2">
          <form onSubmit={handleSearch} className="flex items-center bg-gray-50 rounded-lg px-3 py-2.5 border border-gray-200 focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500">
            <Search className="h-5 w-5 text-gray-400 mr-2 shrink-0" />
            <input
              type="text"
              placeholder="Search exams, jobs, results..."
              className="bg-transparent border-none outline-none w-full text-base text-gray-800 placeholder-gray-400"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
          </form>
        </div>
      )}

      {/* Mobile Notifications Dropdown */}
      {isNotificationsOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white absolute w-full shadow-lg z-40 animate-in slide-in-from-top-2">
          <div className="bg-gray-50 px-4 py-3 border-b border-gray-100 flex justify-between items-center">
            <h3 className="text-sm font-bold text-gray-800">Notifications</h3>
            <button className="text-xs text-indigo-600 hover:text-indigo-800 font-medium">Mark all as read</button>
          </div>
          <div className="max-h-[60vh] overflow-y-auto">
            {notifications.map(n => (
              <div key={n.id} className={`px-4 py-3 border-b border-gray-50 hover:bg-gray-50 cursor-pointer ${n.unread ? 'bg-indigo-50/30' : ''}`}>
                <div className="flex justify-between items-start gap-2">
                  <p className={`text-sm ${n.unread ? 'text-gray-900 font-medium' : 'text-gray-700'}`}>{n.text}</p>
                  {n.unread && <span className="w-2 h-2 bg-indigo-600 rounded-full shrink-0 mt-1.5"></span>}
                </div>
                <p className="text-xs text-gray-500 mt-1">{n.time}</p>
              </div>
            ))}
          </div>
          <div className="px-4 py-3 text-center border-t border-gray-100 bg-gray-50 hover:bg-gray-100 cursor-pointer">
            <span className="text-sm text-indigo-600 font-semibold">View All Notifications</span>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t absolute w-full bg-white shadow-lg z-40 animate-in slide-in-from-top-2">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              link.external ? (
                <a
                  key={link.name}
                  href={link.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={link.name}
                  to={link.path}
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              )
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
