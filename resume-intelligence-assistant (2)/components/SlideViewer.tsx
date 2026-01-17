
import React, { useState } from 'react';
import { ResumeProcessingResult } from '../types';
import { 
  ChevronLeft, 
  ChevronRight, 
  Layout, 
  UserCircle, 
  Briefcase, 
  GraduationCap, 
  Cpu, 
  Terminal, 
  Award,
  Zap
} from 'lucide-react';

interface Props {
  result: ResumeProcessingResult;
}

const iconMap: Record<string, React.ReactNode> = {
  "Executive Profile": <UserCircle className="w-5 h-5 text-blue-500" />,
  "Profile Summary": <UserCircle className="w-5 h-5 text-blue-500" />,
  "Technical Arsenal": <Terminal className="w-5 h-5 text-orange-500" />,
  "Technical Skills": <Cpu className="w-5 h-5 text-orange-500" />,
  "Career Milestones": <Briefcase className="w-5 h-5 text-rose-500" />,
  "Professional Experience": <Briefcase className="w-5 h-5 text-rose-500" />,
  "Strategic Projects": <Zap className="w-5 h-5 text-purple-500" />,
  "Key Projects": <Zap className="w-5 h-5 text-purple-500" />,
  "Core Competencies": <Award className="w-5 h-5 text-amber-500" />,
  "Academic & Professional Credentials": <GraduationCap className="w-5 h-5 text-emerald-500" />,
  "Education & Certifications": <GraduationCap className="w-5 h-5 text-emerald-500" />,
};

export const SlideViewer: React.FC<Props> = ({ result }) => {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const activeSlide = result.slides[activeSlideIndex];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
      {/* Sidebar Navigation */}
      <div className="lg:col-span-4 space-y-3 order-2 lg:order-1">
        <h3 className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] px-2 pb-1">Slide Outline</h3>
        <div className="space-y-2">
          {result.slides.map((slide, idx) => (
            <button
              key={idx}
              onClick={() => setActiveSlideIndex(idx)}
              className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center gap-4 ${
                activeSlideIndex === idx 
                ? 'bg-white border-blue-500 shadow-xl shadow-blue-50 text-slate-900 ring-1 ring-blue-500' 
                : 'bg-white/50 border-slate-100 text-slate-500 hover:bg-white hover:border-slate-300'
              }`}
            >
              <div className={`p-2.5 rounded-xl transition-colors ${activeSlideIndex === idx ? 'bg-blue-50' : 'bg-slate-100'}`}>
                {iconMap[slide.title] || <Layout className="w-5 h-5" />}
              </div>
              <div className="flex-1 overflow-hidden">
                 <p className={`font-bold text-sm truncate ${activeSlideIndex === idx ? 'text-blue-600' : ''}`}>{slide.title}</p>
                 <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{slide.bullets.length} Key Points</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Slide Display */}
      <div className="lg:col-span-8 space-y-6 order-1 lg:order-2">
        <div className="bg-white rounded-[2rem] shadow-2xl shadow-slate-200/60 border border-slate-100 overflow-hidden aspect-[16/10] flex flex-col relative group transition-all duration-500">
          
          {/* Header Area */}
          <div className="p-10 pb-6 flex items-start justify-between border-b border-slate-50">
            <div className="flex items-start gap-5">
              <div className="p-4 bg-slate-900 rounded-2xl text-white shadow-lg shadow-slate-200">
                 {iconMap[activeSlide.title] || <Layout className="w-8 h-8" />}
              </div>
              <div>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight leading-tight">
                  {activeSlide.title}
                </h2>
                <div className="flex items-center gap-3 mt-2">
                   <div className="h-1 w-8 bg-blue-600 rounded-full" />
                   <span className="text-xs font-black text-blue-600 uppercase tracking-[0.1em]">
                      PROFESSIONAL PORTFOLIO • {result.metadata.jobTitle}
                   </span>
                </div>
              </div>
            </div>
          </div>

          {/* Slide Content Body */}
          <div className="flex-1 p-10 overflow-y-auto bg-white">
            <ul className="space-y-6">
              {activeSlide.bullets.map((bullet, bIdx) => (
                <li key={bIdx} className="flex items-start gap-4 animate-in slide-in-from-left-4 fade-in duration-500" style={{ animationDelay: `${bIdx * 100}ms` }}>
                  <div className="mt-2.5 w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)] flex-shrink-0" />
                  <p className="text-slate-700 text-lg leading-relaxed font-semibold">
                    {bullet}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Minimal Navigation Overlays (No shading) */}
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <button 
              disabled={activeSlideIndex === 0}
              onClick={() => setActiveSlideIndex(prev => Math.max(0, prev - 1))}
              className="p-3 bg-white/90 backdrop-blur-sm shadow-xl rounded-full disabled:opacity-0 hover:scale-110 active:scale-95 transition-all border border-slate-100 pointer-events-auto opacity-0 group-hover:opacity-100"
            >
              <ChevronLeft className="w-6 h-6 text-slate-800" />
            </button>
          </div>
          <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
            <button 
              disabled={activeSlideIndex === result.slides.length - 1}
              onClick={() => setActiveSlideIndex(prev => Math.min(result.slides.length - 1, prev + 1))}
              className="p-3 bg-white/90 backdrop-blur-sm shadow-xl rounded-full disabled:opacity-0 hover:scale-110 active:scale-95 transition-all border border-slate-100 pointer-events-auto opacity-0 group-hover:opacity-100"
            >
              <ChevronRight className="w-6 h-6 text-slate-800" />
            </button>
          </div>
        </div>

        {/* Navigation Dot Indicators */}
        <div className="flex justify-center gap-4 py-2">
            {result.slides.map((_, idx) => (
                <button
                    key={idx}
                    onClick={() => setActiveSlideIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-500 ${activeSlideIndex === idx ? 'w-16 bg-blue-600' : 'w-6 bg-slate-200 hover:bg-slate-300'}`}
                />
            ))}
        </div>
      </div>
    </div>
  );
};
