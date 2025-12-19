
import React from 'react';
import { CaseRecord } from '../types';

interface HistorySidebarProps {
  isOpen: boolean;
  records: CaseRecord[];
  onSelect: (record: CaseRecord) => void;
}

export const HistorySidebar: React.FC<HistorySidebarProps> = ({ isOpen, records, onSelect }) => {
  if (!isOpen) return null;

  return (
    <aside className="w-80 bg-white border-r border-slate-200 flex flex-col h-full shadow-sm">
      <div className="p-4 border-b border-slate-100">
        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Case History</h2>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {records.length === 0 ? (
          <div className="p-8 text-center">
            <div className="text-slate-200 mb-2">
              <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-sm text-slate-400">No saved cases yet</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-50">
            {records.map((record) => (
              <button
                key={record.id}
                onClick={() => onSelect(record)}
                className="w-full text-left p-4 hover:bg-slate-50 transition-colors group"
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded text-xs">
                    ASA {record.asa_result}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {new Date(record.created_at).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-xs text-slate-500 line-clamp-2 italic mb-2">
                  "{record.patient_input}"
                </p>
                <div className="flex flex-wrap gap-1">
                  {record.comorbidities.slice(0, 2).map((c, i) => (
                    <span key={i} className="text-[10px] bg-blue-50 text-blue-600 px-1 rounded">
                      {c}
                    </span>
                  ))}
                  {record.comorbidities.length > 2 && (
                    <span className="text-[10px] text-slate-300">+{record.comorbidities.length - 2} more</span>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
      
      <div className="p-4 border-t border-slate-100 bg-slate-50">
        <p className="text-[10px] text-slate-400 leading-tight">
          Cases are stored securely in your Supabase instance. Clear browser history to log out.
        </p>
      </div>
    </aside>
  );
};
