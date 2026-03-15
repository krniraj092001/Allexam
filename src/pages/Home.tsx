import Hero from '../components/home/Hero';
import CategoryGrid from '../components/home/CategoryGrid';
import JobBoard from '../components/home/JobBoard';
import ExamCountdown from '../components/home/ExamCountdown';
import QuizSection from '../components/home/QuizSection';
import CurrentAffairsSection from '../components/home/CurrentAffairsSection';

export default function Home() {
  return (
    <div className="animate-in fade-in duration-500">
      <Hero />
      <CategoryGrid />
      <JobBoard />
      <ExamCountdown />
      <QuizSection />
      <CurrentAffairsSection />
    </div>
  );
}
