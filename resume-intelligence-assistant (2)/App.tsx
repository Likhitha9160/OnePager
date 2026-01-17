
import React, { useState, useCallback } from 'react';
import { ResumeUploader } from './components/ResumeUploader';
import { SlideViewer } from './components/SlideViewer';
import { ProcessingStatus } from './components/ProcessingStatus';
import { ProcessState, ProcessStep, ResumeProcessingResult } from './types';
import { processResume } from './services/geminiService';
import { downloadPPT, downloadMaskedDOCX } from './services/downloadService';
import { Sparkles, CheckCircle2, ChevronLeft, Download, ShieldCheck } from 'lucide-react';
import mammoth from 'mammoth';

const App: React.FC = () => {
  const [processState, setProcessState] = useState<ProcessState>({
    step: ProcessStep.IDLE,
    message: '',
    progress: 0
  });
  const [result, setResult] = useState<ResumeProcessingResult | null>(null);

  const handleProcess = useCallback(async (file: File, jobTitle: string, instructions: string) => {
    try {
      setProcessState({ step: ProcessStep.EXTRACTING, message: 'Processing document...', progress: 20 });
      
      let input: { base64?: string; mimeType?: string; text?: string } = {};

      if (file.type === 'application/pdf') {
        const reader = new FileReader();
        const base64 = await new Promise<string>((resolve) => {
          reader.onload = (e) => resolve(e.target?.result as string);
          reader.readAsDataURL(file);
        });
        input = { base64, mimeType: file.type };
      } else if (file.name.endsWith('.docx') || file.type.includes('word')) {
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer });
        input = { text: result.value };
      } else {
        // Fallback to text for other types if possible
        const text = await file.text();
        input = { text };
      }
      
      setProcessState({ step: ProcessStep.ENHANCING, message: 'Gemini 3 Pro: Analyzing & Anonymizing...', progress: 50 });
      const data = await processResume(input, instructions, jobTitle);
      
      setProcessState({ step: ProcessStep.GENERATING, message: 'Finalizing layouts...', progress: 80 });
      await new Promise(r => setTimeout(r, 800));
      
      setResult(data);
      setProcessState({ step: ProcessStep.COMPLETED, message: 'Resume Processed Successfully!', progress: 100 });
    } catch (error: any) {
      console.error(error);
      const msg = error?.message?.includes('Unsupported MIME type') 
        ? 'Format not supported via cloud stream. Try PDF instead.'
        : 'Analysis failed. Please try a different file.';
      setProcessState({ step: ProcessStep.ERROR, message: msg, progress: 0 });
    }
  }, []);

  const reset = () => {
    setResult(null);
    setProcessState({ step: ProcessStep.IDLE, message: '', progress: 0 });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg shadow-lg shadow-blue-100">
            <Sparkles className="text-white w-5 h-5" />
          </div>
          <h1 className="text-xl font-black text-slate-800 tracking-tight">RESUME<span className="text-blue-600">INTEL</span></h1>
        </div>
        {result && (
          <button 
            onClick={reset}
            className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-blue-600 transition-all px-4 py-2 rounded-lg hover:bg-slate-50"
          >
            <ChevronLeft className="w-4 h-4" />
            New Analysis
          </button>
        )}
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8">
        {!result && processState.step === ProcessStep.IDLE && (
          <div className="max-w-2xl mx-auto space-y-8 py-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                Turn your Experience into a <span className="text-blue-600">Masterpiece.</span>
              </h2>
              <p className="text-lg text-slate-500 font-medium italic">Powered by Gemini 3 Pro • Privacy Redaction Included</p>
            </div>
            <ResumeUploader onProcess={handleProcess} />
          </div>
        )}

        {(processState.step !== ProcessStep.IDLE && processState.step !== ProcessStep.COMPLETED) && (
          <div className="max-w-xl mx-auto mt-24">
            <ProcessingStatus state={processState} />
          </div>
        )}

        {result && processState.step === ProcessStep.COMPLETED && (
          <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
            <div className="flex flex-col md:flex-row items-center justify-between bg-white border border-slate-100 p-6 rounded-[2rem] shadow-xl shadow-slate-100/50 gap-6">
              <div className="flex items-center gap-4">
                <div className="bg-emerald-100 p-3 rounded-2xl">
                    <CheckCircle2 className="text-emerald-600 w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900 leading-none mb-1">Success</h3>
                  <p className="text-sm text-slate-500 font-semibold italic">Confidential profile generated.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <button 
                  onClick={() => downloadPPT(result)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-black shadow-xl shadow-blue-200 transition-all flex items-center gap-2 group active:scale-95"
                >
                  <Download className="w-5 h-5 group-hover:animate-bounce" />
                  Get PPTX
                </button>
                <button 
                  onClick={() => downloadMaskedDOCX(result)}
                  className="bg-slate-900 hover:bg-black text-white px-6 py-3 rounded-2xl font-black shadow-xl shadow-slate-200 transition-all flex items-center gap-2 group active:scale-95"
                >
                  <ShieldCheck className="w-5 h-5 text-blue-400" />
                  Masked DOCX
                </button>
              </div>
            </div>

            <SlideViewer result={result} />
          </div>
        )}
      </main>

      <footer className="border-t border-slate-100 bg-white p-8 text-center mt-auto">
        <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">&copy; 2025 RESUME INTEL AI • SECURE SANDBOX</p>
      </footer>
    </div>
  );
};

export default App;
