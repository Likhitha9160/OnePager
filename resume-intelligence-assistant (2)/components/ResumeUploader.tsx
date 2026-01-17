
import React, { useState } from 'react';
import { Upload, HelpCircle, Briefcase, Wand2, Sparkles, FileText, CheckCircle2 } from 'lucide-react';

interface Props {
  onProcess: (file: File, jobTitle: string, instructions: string) => void;
}

export const ResumeUploader: React.FC<Props> = ({ onProcess }) => {
  const [file, setFile] = useState<File | null>(null);
  const [jobTitle, setJobTitle] = useState('');
  const [instructions, setInstructions] = useState('');

  const presets = [
    "Make it ATS-friendly",
    "Quantify achievements",
    "Focus on leadership",
    "Highlight technical skills",
    "Simplify for non-tech HR"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (file && jobTitle) {
      onProcess(file, jobTitle, instructions);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 space-y-8">
      <div className="space-y-6">
        {/* File Upload Section */}
        <label className="block">
          <span className="text-slate-800 font-bold mb-3 flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            Resume Document
          </span>
          <div className={`mt-1 flex flex-col items-center justify-center px-6 pt-8 pb-8 border-2 border-dashed rounded-2xl transition-all cursor-pointer ${file ? 'border-blue-400 bg-blue-50/50' : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'}`}>
            <input 
              type="file" 
              className="sr-only" 
              accept=".pdf,.doc,.docx" 
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
            <div className="space-y-2 text-center">
              {file ? (
                <div className="flex flex-col items-center animate-in zoom-in-95 duration-300">
                  <CheckCircle2 className="h-12 w-12 text-blue-500 mb-2" />
                  <p className="text-sm font-bold text-slate-800">{file.name}</p>
                  <button 
                    type="button" 
                    onClick={(e) => { e.preventDefault(); setFile(null); }}
                    className="text-xs text-red-500 hover:underline mt-1"
                  >
                    Change file
                  </button>
                </div>
              ) : (
                <>
                  <Upload className="mx-auto h-12 w-12 text-slate-400 group-hover:text-blue-500" />
                  <p className="text-sm text-slate-600 font-medium">Click to upload or drag and drop</p>
                  <p className="text-xs text-slate-400">PDF, DOCX up to 10MB</p>
                </>
              )}
            </div>
          </div>
        </label>

        {/* Inputs Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <label className="text-slate-800 font-bold flex items-center gap-2 text-sm">
              <Briefcase className="w-4 h-4 text-blue-600" />
              Target Role
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Full Stack Engineer"
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none bg-slate-50/50"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
            />
          </div>
          <div className="space-y-3">
            <label className="text-slate-800 font-bold flex items-center gap-2 text-sm">
              <HelpCircle className="w-4 h-4 text-blue-600" />
              Special Requests
            </label>
            <input
              type="text"
              placeholder="e.g. Add more cloud keywords..."
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none bg-slate-50/50"
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
            />
          </div>
        </div>

        {/* Presets */}
        <div className="space-y-3">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Quick Instructions</p>
          <div className="flex flex-wrap gap-2">
            {presets.map(preset => (
              <button
                key={preset}
                type="button"
                onClick={() => setInstructions(preset)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${instructions === preset ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-200 text-slate-600 hover:border-blue-400'}`}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 p-4 rounded-xl flex items-start gap-3">
            <div className="p-1.5 bg-blue-500 rounded-lg">
                <Wand2 className="w-4 h-4 text-white" />
            </div>
            <div>
                <p className="text-xs text-slate-300 font-medium">
                    <span className="text-blue-400 font-bold">Pro Tip:</span> Our AI will automatically identify missing industry keywords and suggest metric-driven improvements.
                </p>
            </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={!file || !jobTitle}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold py-5 rounded-xl shadow-lg shadow-blue-200/50 transition-all flex items-center justify-center gap-3 group overflow-hidden relative"
      >
        <div className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-[200%] transition-transform duration-700" />
        <Sparkles className="w-5 h-5 group-hover:animate-pulse" />
        <span className="text-lg">Generate Professional PPT</span>
      </button>
    </form>
  );
};
