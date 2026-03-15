import { Link } from 'react-router-dom';
import { Building2, Train, Landmark, Shield, MapPin, GraduationCap } from 'lucide-react';

const categories = [
  { name: 'SSC Jobs', icon: Building2, color: 'bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-100 hover:border-blue-200' },
  { name: 'Railway Jobs', icon: Train, color: 'bg-orange-50 text-orange-600 border-orange-100 hover:bg-orange-100 hover:border-orange-200' },
  { name: 'Banking Jobs', icon: Landmark, color: 'bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-100 hover:border-emerald-200' },
  { name: 'Defence Jobs', icon: Shield, color: 'bg-red-50 text-red-600 border-red-100 hover:bg-red-100 hover:border-red-200' },
  { name: 'State Jobs', icon: MapPin, color: 'bg-purple-50 text-purple-600 border-purple-100 hover:bg-purple-100 hover:border-purple-200' },
  { name: 'Teaching Jobs', icon: GraduationCap, color: 'bg-amber-50 text-amber-600 border-amber-100 hover:bg-amber-100 hover:border-amber-200' },
];

export default function CategoryGrid() {
  return (
    <section className="mb-16">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Browse by Category</h2>
        <Link to="/latest-jobs" className="text-indigo-600 hover:text-indigo-800 font-medium text-sm flex items-center gap-1">
          View All
        </Link>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <Link
              key={category.name}
              to={`/latest-jobs?category=${category.name.toLowerCase().replace(' ', '-')}`}
              className={`flex flex-col items-center justify-center p-6 rounded-2xl border transition-all duration-200 ${category.color}`}
            >
              <Icon className="h-8 w-8 mb-3" />
              <span className="font-semibold text-sm text-center text-gray-900">{category.name}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
