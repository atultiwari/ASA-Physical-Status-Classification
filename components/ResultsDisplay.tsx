
import React from 'react';
import { ASAResult } from '../types';
import { ASA_DEFINITIONS } from '../constants';

interface ResultsDisplayProps {
  result: ASAResult;
}

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result }) => {
  const baseClass = result.asaClass.replace('E', '') as keyof typeof ASA_DEFINITIONS;
  const isEmergency = result.asaClass.includes('E');

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 bg-slate-900 flex justify-between items-center text-white">
          <h2 className="text-lg font-semibold">Classification Results</h2>
          <span className="text-xs text-slate-400 font-medium uppercase">Step 2: Decision Support</span>
        </div>
        
        <div className="p-6">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-shrink-0 flex flex-col items-center">
              <div className="text-sm font-bold text-slate-500 uppercase mb-1">ASA Class</div>
              <div className="relative">
                <div className="w-32 h-32 flex items-center justify-center bg-slate-100 border-4 border-slate-900 rounded-full">
                  <span className="text-5xl font-black text-slate-900">{result.asaClass}</span>
                </div>
                {isEmergency && (
                  <div className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-black px-2 py-1 rounded border-2 border-white shadow-sm uppercase">
                    Emergency
                  </div>
                )}
              </div>
            </div>

            <div className="flex-1 space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Definition</h3>
                <p className="text-lg font-medium text-slate-800 italic">
                  "{ASA_DEFINITIONS[baseClass] || 'Definition not found.'}"
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Systemic Impact</h3>
                <p className="text-slate-700 leading-relaxed">
                  {result.systemicImpact}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="flex items-center text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
                <svg className="w-4 h-4 mr-2 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
                Identified Comorbidities
              </h3>
              <div className="flex flex-wrap gap-2">
                {result.identifiedComorbidities.map((item, idx) => (
                  <span key={idx} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium border border-blue-100">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="flex items-center text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
                <svg className="w-4 h-4 mr-2 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Justification
              </h3>
              <ul className="space-y-2">
                {result.justification.map((point, idx) => (
                  <li key={idx} className="flex items-start text-sm text-slate-600">
                    <span className="text-slate-400 mr-2">•</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
