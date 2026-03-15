import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900 font-sans">
      <Navbar />
      
      {/* Top Ad Banner Placeholder */}
      <div className="w-full bg-gray-100 border-b border-gray-200 py-3 hidden sm:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-center">
          <div className="w-[728px] h-[90px] bg-gray-200 rounded-lg flex flex-col items-center justify-center text-gray-400 border border-dashed border-gray-300">
            <span className="text-xs uppercase tracking-widest font-bold mb-1">Advertisement</span>
            <span className="text-sm">Google AdSense / Test Series Promo</span>
          </div>
        </div>
      </div>

      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
