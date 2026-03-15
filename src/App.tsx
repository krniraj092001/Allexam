import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import LatestJobs from './pages/LatestJobs';
import AdmitCard from './pages/AdmitCard';
import Results from './pages/Results';
import Syllabus from './pages/Syllabus';
import MockTest from './pages/MockTest';
import CurrentAffairs from './pages/CurrentAffairs';
import ExamDetails from './pages/ExamDetails';
import Quiz from './pages/Quiz';
import Search from './pages/Search';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="latest-jobs" element={<LatestJobs />} />
          <Route path="admit-card" element={<AdmitCard />} />
          <Route path="results" element={<Results />} />
          <Route path="syllabus" element={<Syllabus />} />
          <Route path="mock-test" element={<MockTest />} />
          <Route path="current-affairs" element={<CurrentAffairs />} />
          <Route path="exam/:id" element={<ExamDetails />} />
          <Route path="quiz/:id" element={<Quiz />} />
          <Route path="search" element={<Search />} />
        </Route>
      </Routes>
    </Router>
  );
}
