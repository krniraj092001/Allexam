import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, FileText, Award, BookOpen } from 'lucide-react';

const mockJobs = [
  { id: 1, title: 'SSC CGL 2026 Notification Out', date: 'Mar 14', isNew: true },
  { id: 2, title: 'RRB NTPC Recruitment 2026', date: 'Mar 13', isNew: true },
  { id: 3, title: 'UPSC CSE Prelims Online Form', date: 'Mar 12', isNew: false },
  { id: 4, title: 'SBI PO Vacancy 2026 Apply Online', date: 'Mar 10', isNew: false },
  { id: 5, title: 'UP Police Constable Recruitment', date: 'Mar 09', isNew: false },
];

const mockJeeNeet = [
  { id: 1, title: 'JEE Main Full Mock Test', date: 'Free', isNew: true, externalLink: 'https://jee-neet-quiz-app.vercel.app/' },
  { id: 2, title: 'NEET UG Biology Chapter-wise', date: 'Free', isNew: true, externalLink: 'https://jee-neet-quiz-app.vercel.app/' },
  { id: 3, title: 'JEE Advanced Previous Year', date: 'Free', isNew: false, externalLink: 'https://jee-neet-quiz-app.vercel.app/' },
  { id: 4, title: 'NEET Physics Full Length', date: 'Free', isNew: false, externalLink: 'https://jee-neet-quiz-app.vercel.app/' },
];

const mockAdmitCards = [
  { id: 1, title: 'SSC CHSL Tier 1 Admit Card', date: 'Mar 14', isNew: true },
  { id: 2, title: 'UPSC NDA Admit Card 2026', date: 'Mar 12', isNew: false },
  { id: 3, title: 'IBPS Clerk Mains Call Letter', date: 'Mar 11', isNew: false },
  { id: 4, title: 'Airforce Agniveer Admit Card', date: 'Mar 08', isNew: false },
];

const mockResults = [
  { id: 1, title: 'SSC GD Constable Result 2026', date: 'Mar 13', isNew: true },
  { id: 2, title: 'UPSC CDS 1 Final Result', date: 'Mar 10', isNew: false },
  { id: 3, title: 'SBI Clerk Prelims Result', date: 'Mar 09', isNew: false },
  { id: 4, title: 'CTET Jan 2026 Result', date: 'Mar 05', isNew: false },
];

function BoardColumn({ title, icon: Icon, items, viewAllLink, colorClass, isExternalViewAll }: any) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full">
      <div className={`p-4 border-b border-gray-100 flex items-center gap-3 ${colorClass}`}>
        <div className="p-2 bg-white/20 rounded-lg">
          <Icon className="h-5 w-5 text-white" />
        </div>
        <h3 className="font-bold text-lg text-white">{title}</h3>
      </div>
      
      <div className="p-0 flex-grow">
        <ul className="divide-y divide-gray-100">
          {items.map((item: any) => {
            const content = (
              <>
                <div className="flex flex-col gap-1 pr-4">
                  <span className="text-sm font-medium text-gray-900 group-hover:text-indigo-600 transition-colors line-clamp-2">
                    {item.title}
                  </span>
                  <span className="text-xs text-gray-500">{item.date}</span>
                </div>
                {item.isNew && (
                  <span className="shrink-0 bg-red-100 text-red-600 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
                    New
                  </span>
                )}
              </>
            );

            return (
              <li key={item.id}>
                {item.externalLink ? (
                  <a 
                    href={item.externalLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start justify-between p-4 hover:bg-gray-50 transition-colors group"
                  >
                    {content}
                  </a>
                ) : (
                  <Link 
                    to={`/exam/${item.id}`} 
                    className="flex items-start justify-between p-4 hover:bg-gray-50 transition-colors group"
                  >
                    {content}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
      
      <div className="p-4 border-t border-gray-100 bg-gray-50 mt-auto">
        {isExternalViewAll ? (
          <a 
            href={viewAllLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors w-full"
          >
            View All <ArrowRight className="h-4 w-4" />
          </a>
        ) : (
          <Link 
            to={viewAllLink} 
            className="flex items-center justify-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors w-full"
          >
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </div>
  );
}

export default function JobBoard() {
  return (
    <section className="mb-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        <BoardColumn 
          title="Latest Jobs" 
          icon={Briefcase} 
          items={mockJobs} 
          viewAllLink="/latest-jobs"
          colorClass="bg-gradient-to-r from-blue-600 to-indigo-600"
        />
        <BoardColumn 
          title="JEE & NEET Free Test" 
          icon={BookOpen} 
          items={mockJeeNeet} 
          viewAllLink="https://jee-neet-quiz-app.vercel.app/"
          colorClass="bg-gradient-to-r from-purple-500 to-pink-600"
          isExternalViewAll={true}
        />
        <BoardColumn 
          title="Admit Card" 
          icon={FileText} 
          items={mockAdmitCards} 
          viewAllLink="/admit-card"
          colorClass="bg-gradient-to-r from-emerald-500 to-teal-600"
        />
        <BoardColumn 
          title="Results" 
          icon={Award} 
          items={mockResults} 
          viewAllLink="/results"
          colorClass="bg-gradient-to-r from-orange-500 to-red-500"
        />
      </div>
    </section>
  );
}
