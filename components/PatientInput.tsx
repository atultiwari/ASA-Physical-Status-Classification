
import React, { useState, useEffect } from 'react';

interface PatientInputProps {
  onAnalyze: (text: string) => void;
  isAnalyzing: boolean;
  initialValue?: string;
}

export const PatientInput: React.FC<PatientInputProps> = ({ onAnalyze, isAnalyzing, initialValue = '' }) => {
  const [text, setText] = useState(initialValue);

  useEffect(() => {
    setText(initialValue);
  }, [initialValue]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim().length < 10) return;
    onAnalyze(text);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
        <h2 className="text-lg font-semibold text-slate-800">Pre-Anaesthesia History</h2>
        <span className="text-xs text-slate-400 font-medium uppercase">Step 1: Patient Data</span>
      </div>
      <form onSubmit={handleSubmit} className="p-6">
        <div className="relative">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste raw pre-op clinical notes here (e.g., '65M, PMHx: DMII, HTN on lisinopril, CAD s/p stenting 2018, mild OSA...')"
            className="w-full h-48 p-4 text-slate-700 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
            disabled={isAnalyzing}
          />
          <div className="absolute bottom-3 right-3 text-xs text-slate-400">
            {text.length} characters
          </div>
        </div>
        
        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-slate-500 max-w-md">
            The AI will extract comorbidities and suggest an ASA class based on standard physical status guidelines.
          </p>
          <button
            type="submit"
            disabled={isAnalyzing || text.trim().length < 10}
            className={`flex items-center space-x-2 px-6 py-2.5 rounded-lg font-semibold transition-all ${
              isAnalyzing || text.trim().length < 10
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                : 'bg-slate-900 text-white hover:bg-slate-800 shadow-md active:scale-95'
            }`}
          >
            <span>Analyze ASA Status</span>
            {!isAnalyzing && (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
