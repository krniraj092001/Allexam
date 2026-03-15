import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Clock, Info, User, Menu, Trophy, ArrowRight, Home } from 'lucide-react';
import { sscCglQuestions } from '../data/ssc-cgl-questions';

const defaultMockQuestions = [
  {
    id: 1,
    text: "Who was recently appointed as the new Chairperson of SEBI?",
    options: ["Madhabi Puri Buch", "Ajay Tyagi", "U.K. Sinha", "C.B. Bhave"],
    correctAnswer: 0,
  },
  {
    id: 2,
    text: "Which country won the ICC Men's Cricket World Cup 2023?",
    options: ["India", "Australia", "England", "New Zealand"],
    correctAnswer: 1,
  },
  {
    id: 3,
    text: "What is the capital of Australia?",
    options: ["Sydney", "Melbourne", "Canberra", "Perth"],
    correctAnswer: 2,
  },
];

type QuestionStatus = 'not_visited' | 'not_answered' | 'answered' | 'marked' | 'answered_marked';

export default function Quiz() {
  const { id } = useParams();
  const questions = id === 'ssc-cgl-full' ? sscCglQuestions : defaultMockQuestions;

  const sections = questions.length === 100 ? [
    { name: 'General Intelligence and Reasoning', start: 0, end: 25 },
    { name: 'General Awareness', start: 25, end: 50 },
    { name: 'Quantitative Aptitude', start: 50, end: 75 },
    { name: 'English Comprehension', start: 75, end: 100 },
  ] : [
    { name: 'General Section', start: 0, end: questions.length }
  ];

  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [status, setStatus] = useState<Record<number, QuestionStatus>>({ 0: 'not_answered' });
  const [timeLeft, setTimeLeft] = useState(60 * 60); // 60 mins
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [showPalette, setShowPalette] = useState(false);

  const activeSectionIndex = sections.findIndex(s => currentQ >= s.start && currentQ < s.end);
  const activeSection = sections[activeSectionIndex];

  // Timer
  useEffect(() => {
    if (isSubmitted || timeLeft <= 0) {
      if (timeLeft <= 0 && !isSubmitted) handleSubmit();
      return;
    }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, isSubmitted]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h > 0 ? h.toString().padStart(2, '0') + ':' : ''}${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const goToQuestion = (index: number) => {
    if (index >= 0 && index < questions.length) {
      setCurrentQ(index);
      setStatus(prev => ({
        ...prev,
        [index]: prev[index] && prev[index] !== 'not_visited' ? prev[index] : 'not_answered'
      }));
      setShowPalette(false); // close palette on mobile after selection
    }
  };

  const handleOptionSelect = (optionIndex: number) => {
    setAnswers(prev => ({ ...prev, [currentQ]: optionIndex }));
  };

  const handleSaveAndNext = () => {
    const hasAnswered = answers[currentQ] !== undefined;
    setStatus(prev => ({
      ...prev,
      [currentQ]: hasAnswered ? 'answered' : 'not_answered'
    }));
    goToQuestion(currentQ + 1);
  };

  const handleMarkAndNext = () => {
    const hasAnswered = answers[currentQ] !== undefined;
    setStatus(prev => ({
      ...prev,
      [currentQ]: hasAnswered ? 'answered_marked' : 'marked'
    }));
    goToQuestion(currentQ + 1);
  };

  const handleClearResponse = () => {
    setAnswers(prev => {
      const newAnswers = { ...prev };
      delete newAnswers[currentQ];
      return newAnswers;
    });
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    setShowResults(true);
  };

  // Calculate stats for legend
  const stats = {
    answered: 0,
    not_answered: 0,
    not_visited: 0,
    marked: 0,
    answered_marked: 0
  };

  for (let i = 0; i < questions.length; i++) {
    const st = status[i] || 'not_visited';
    stats[st]++;
  }

  const getStatusClass = (st: QuestionStatus) => {
    switch(st) {
      case 'answered': return 'bg-[#2ecc71] text-white border-[#27ae60] rounded-t-lg rounded-b-sm';
      case 'not_answered': return 'bg-[#e74c3c] text-white border-[#c0392b] rounded-t-lg rounded-b-sm';
      case 'marked': return 'bg-[#9b59b6] text-white border-[#8e44ad] rounded-full';
      case 'answered_marked': return 'bg-[#9b59b6] text-white border-[#8e44ad] rounded-full relative after:content-[""] after:absolute after:bottom-0 after:right-0 after:w-2.5 after:h-2.5 after:bg-[#2ecc71] after:rounded-full after:border after:border-white';
      default: return 'bg-[#f8f9fa] text-gray-700 border-gray-300 rounded-md';
    }
  };

  if (showResults) {
    let totalScore = 0;
    let correct = 0;
    let incorrect = 0;
    let unattempted = 0;
    
    questions.forEach((q, i) => {
      if (answers[i] === undefined) {
        unattempted++;
      } else if (answers[i] === q.correctAnswer) {
        correct++;
        totalScore += 2;
      } else {
        incorrect++;
        totalScore -= 0.5;
      }
    });

    return (
      <div className="fixed inset-0 z-50 bg-gray-50 overflow-y-auto font-sans">
        <div className="max-w-4xl mx-auto my-8 bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-[#2185d0] px-6 py-10 text-white text-center">
            <Trophy className="h-20 w-20 mx-auto mb-4 text-yellow-300 drop-shadow-lg" />
            <h1 className="text-4xl font-bold mb-3">Test Submitted Successfully!</h1>
            <p className="text-blue-100 text-lg">Here is your performance analysis for {id?.replace(/-/g, ' ').toUpperCase()}</p>
          </div>
          
          <div className="p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 text-center shadow-sm">
                <div className="text-4xl font-black text-[#2185d0] mb-2">{totalScore.toFixed(2)}</div>
                <div className="text-sm font-bold text-gray-500 uppercase tracking-wider">Total Score</div>
                <div className="text-xs text-gray-400 mt-1">Out of {questions.length * 2}</div>
              </div>
              <div className="bg-green-50 p-6 rounded-xl border border-green-200 text-center shadow-sm">
                <div className="text-4xl font-black text-green-600 mb-2">{correct}</div>
                <div className="text-sm font-bold text-green-800 uppercase tracking-wider">Correct</div>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200 text-center shadow-sm">
                <div className="text-4xl font-black text-red-600 mb-2">{incorrect}</div>
                <div className="text-sm font-bold text-red-800 uppercase tracking-wider">Incorrect</div>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 text-center shadow-sm">
                <div className="text-4xl font-black text-gray-600 mb-2">{unattempted}</div>
                <div className="text-sm font-bold text-gray-500 uppercase tracking-wider">Unattempted</div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button onClick={() => window.location.reload()} className="px-8 py-4 bg-blue-50 text-blue-700 font-bold rounded-xl hover:bg-blue-100 transition-colors flex items-center justify-center gap-2">
                Retake Test
              </button>
              <Link to="/mock-test" className="px-8 py-4 bg-[#2185d0] text-white font-bold rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 shadow-md">
                Back to Mock Tests <ArrowRight className="h-5 w-5" />
              </Link>
              <Link to="/" className="px-8 py-4 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                <Home className="h-5 w-5" /> Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const question = questions[currentQ];

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col font-sans">
      {/* Top Header */}
      <header className="bg-[#2185d0] text-white h-14 flex items-center justify-between px-4 shadow-md shrink-0 relative z-50">
        <div className="flex items-center gap-3">
          <div className="font-black text-xl tracking-wider italic">TESTBOOK</div>
        </div>
        <div className="font-semibold text-lg hidden md:block">
          {id?.replace(/-/g, ' ').toUpperCase()}
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-black/20 px-3 py-1.5 rounded-md border border-white/10">
            <Clock className="h-4 w-4 text-blue-100" />
            <span className="font-mono font-bold text-lg tracking-wider">{formatTime(timeLeft)}</span>
          </div>
          <button className="lg:hidden p-1.5 hover:bg-white/10 rounded" onClick={() => setShowPalette(!showPalette)}>
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Left Pane */}
        <div className="flex-1 flex flex-col border-r border-gray-300 bg-white min-w-0">
          {/* Section Tabs */}
          <div className="flex overflow-x-auto border-b border-gray-300 bg-[#f8f9fa] shrink-0 custom-scrollbar">
            {sections.map((sec, idx) => (
              <button
                key={idx}
                onClick={() => goToQuestion(sec.start)}
                className={`px-5 py-3 text-sm font-semibold whitespace-nowrap border-r border-gray-300 transition-colors ${
                  activeSectionIndex === idx 
                    ? 'bg-[#2185d0] text-white' 
                    : 'text-gray-700 hover:bg-gray-200'
                }`}
              >
                {sec.name}
              </button>
            ))}
          </div>

          {/* Question Header */}
          <div className="flex items-center justify-between px-6 py-3 border-b border-gray-200 shrink-0 bg-white">
            <h2 className="font-bold text-lg text-gray-800">Question No. {currentQ + 1}</h2>
            <div className="flex items-center gap-6 text-sm">
              <div className="text-gray-600 hidden sm:block">
                View in: 
                <select className="ml-2 border border-gray-300 rounded p-1 text-gray-800 focus:ring-1 focus:ring-blue-500 outline-none">
                  <option>English</option>
                  <option>Hindi</option>
                </select>
              </div>
              <div className="flex items-center gap-1.5 text-gray-600 bg-gray-50 px-3 py-1 rounded-full border border-gray-200">
                <Info className="h-4 w-4 text-[#2185d0]" />
                Marks: <span className="text-[#2ecc71] font-bold">+2</span>, <span className="text-[#e74c3c] font-bold">-0.5</span>
              </div>
            </div>
          </div>

          {/* Question Body */}
          <div className="flex-1 overflow-y-auto p-6 md:p-10 bg-white">
            <div className="text-lg text-gray-900 mb-8 font-medium leading-relaxed max-w-4xl">
              {question.text}
            </div>
            <div className="space-y-4 max-w-3xl">
              {question.options.map((opt, idx) => (
                <label 
                  key={idx} 
                  className={`flex items-start gap-4 cursor-pointer group p-3 rounded-lg border transition-colors ${
                    answers[currentQ] === idx ? 'border-blue-500 bg-blue-50/50' : 'border-transparent hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center h-6">
                    <input 
                      type="radio" 
                      name="option" 
                      className="w-4 h-4 text-[#2185d0] border-gray-400 focus:ring-[#2185d0] mt-1 cursor-pointer"
                      checked={answers[currentQ] === idx}
                      onChange={() => handleOptionSelect(idx)}
                    />
                  </div>
                  <span className="text-gray-800 text-base pt-0.5">{opt}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="border-t border-gray-300 p-4 bg-[#f8f9fa] flex flex-wrap items-center justify-between gap-4 shrink-0">
            <div className="flex gap-3">
              <button 
                onClick={handleMarkAndNext}
                className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded hover:bg-gray-100 font-semibold text-sm transition-colors shadow-sm"
              >
                Mark for Review & Next
              </button>
              <button 
                onClick={handleClearResponse}
                className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded hover:bg-gray-100 font-semibold text-sm transition-colors shadow-sm"
              >
                Clear Response
              </button>
            </div>
            <button 
              onClick={handleSaveAndNext}
              className="px-8 py-2 bg-[#2185d0] text-white rounded hover:bg-blue-700 font-semibold text-sm transition-colors shadow-sm"
            >
              Save & Next
            </button>
          </div>
        </div>

        {/* Right Pane (Question Palette) */}
        <div className={`w-80 flex flex-col bg-[#eef2f5] shrink-0 absolute lg:static right-0 top-0 bottom-0 z-40 border-l border-gray-300 shadow-2xl lg:shadow-none transition-transform duration-300 ${showPalette ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}`}>
          {/* Candidate Info */}
          <div className="p-4 flex items-center gap-4 border-b border-gray-300 bg-white shrink-0">
            <div className="w-16 h-16 bg-gray-100 rounded border border-gray-200 overflow-hidden shrink-0 flex items-center justify-center">
              <User className="w-10 h-10 text-gray-400" />
            </div>
            <div>
              <div className="text-xs text-gray-500 font-medium">Time Left:</div>
              <div className="font-mono font-bold text-xl text-gray-900">{formatTime(timeLeft)}</div>
              <div className="font-bold text-gray-800 mt-0.5 text-sm">Aspirant Name</div>
            </div>
          </div>

          {/* Legend */}
          <div className="p-4 border-b border-gray-300 bg-white grid grid-cols-2 gap-y-4 gap-x-2 text-xs shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 flex items-center justify-center text-white bg-[#2ecc71] rounded-t-md rounded-b-sm font-medium">{stats.answered}</div>
              <span className="text-gray-700 font-medium">Answered</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 flex items-center justify-center text-white bg-[#e74c3c] rounded-t-md rounded-b-sm font-medium">{stats.not_answered}</div>
              <span className="text-gray-700 font-medium">Not Answered</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 flex items-center justify-center text-gray-700 bg-[#f8f9fa] border border-gray-300 rounded-md font-medium">{stats.not_visited}</div>
              <span className="text-gray-700 font-medium">Not Visited</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 flex items-center justify-center text-white bg-[#9b59b6] rounded-full font-medium">{stats.marked}</div>
              <span className="text-gray-700 font-medium leading-tight">Marked for Review</span>
            </div>
            <div className="flex items-center gap-2 col-span-2 mt-1">
              <div className="w-7 h-7 flex items-center justify-center text-white bg-[#9b59b6] rounded-full relative after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-2.5 after:h-2.5 after:bg-[#2ecc71] after:rounded-full after:border after:border-white font-medium shrink-0">{stats.answered_marked}</div>
              <span className="text-gray-700 font-medium leading-tight">Answered & Marked for Review (will be considered for evaluation)</span>
            </div>
          </div>

          {/* Question Palette Header */}
          <div className="bg-[#2185d0] text-white px-4 py-2.5 font-bold text-sm shrink-0 flex justify-between items-center">
            <span>{activeSection.name}</span>
          </div>

          {/* Question Palette Grid */}
          <div className="flex-1 overflow-y-auto p-4 bg-[#eef2f5]">
            <div className="text-sm font-bold text-gray-700 mb-4">Choose a Question</div>
            <div className="grid grid-cols-5 gap-3">
              {Array.from({ length: activeSection.end - activeSection.start }).map((_, idx) => {
                const absoluteIndex = activeSection.start + idx;
                const st = status[absoluteIndex] || 'not_visited';
                return (
                  <button
                    key={absoluteIndex}
                    onClick={() => goToQuestion(absoluteIndex)}
                    className={`w-10 h-10 flex items-center justify-center text-sm font-bold border transition-all shadow-sm ${getStatusClass(st)} ${currentQ === absoluteIndex ? 'ring-2 ring-blue-500 ring-offset-2 scale-110 z-10' : 'hover:opacity-80'}`}
                  >
                    {absoluteIndex + 1}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Submit Button */}
          <div className="p-4 border-t border-gray-300 bg-white shrink-0">
            <button 
              onClick={handleSubmit}
              className="w-full py-3 bg-[#2ecc71] hover:bg-[#27ae60] text-white font-bold rounded shadow-sm transition-colors text-base"
            >
              Submit Test
            </button>
          </div>
        </div>
        
        {/* Mobile overlay for palette */}
        {showPalette && (
          <div 
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={() => setShowPalette(false)}
          />
        )}
      </div>
    </div>
  );
}
