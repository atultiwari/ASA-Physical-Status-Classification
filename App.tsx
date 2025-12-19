
import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { PatientInput } from './components/PatientInput';
import { ResultsDisplay } from './components/ResultsDisplay';
import { HistorySidebar } from './components/HistorySidebar';
import { SettingsModal } from './components/SettingsModal';
import { analyzePatientHistory } from './services/geminiService';
import { saveCase, fetchCases } from './services/supabaseService';
import { AppSettings, ASAResult, CaseRecord } from './types';

const App: React.FC = () => {
  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('anesth_settings');
    return saved ? JSON.parse(saved) : { geminiApiKey: '', supabaseUrl: '', supabaseAnonKey: '' };
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentResult, setCurrentResult] = useState<ASAResult | null>(null);
  const [currentInput, setCurrentInput] = useState('');
  const [history, setHistory] = useState<CaseRecord[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('anesth_settings', JSON.stringify(settings));
    if (settings.supabaseUrl && settings.supabaseAnonKey) {
      loadHistory();
    }
  }, [settings]);

  const loadHistory = async () => {
    try {
      const cases = await fetchCases(settings.supabaseUrl, settings.supabaseAnonKey);
      setHistory(cases);
    } catch (err) {
      console.error("Failed to load history", err);
    }
  };

  const handleAnalyze = async (text: string) => {
    if (!settings.geminiApiKey) {
      setIsSettingsOpen(true);
      setError("Please provide a Gemini API Key to begin analysis.");
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    setCurrentInput(text);

    try {
      const result = await analyzePatientHistory(text, settings.geminiApiKey);
      setCurrentResult(result);
      
      if (settings.supabaseUrl && settings.supabaseAnonKey) {
        await saveCase(settings.supabaseUrl, settings.supabaseAnonKey, {
          patient_input: text,
          asa_result: result.asaClass,
          explanation: result.justification,
          comorbidities: result.identifiedComorbidities
        });
        loadHistory();
      }
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred during clinical analysis.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSelectHistory = (record: CaseRecord) => {
    setCurrentInput(record.patient_input);
    setCurrentResult({
      asaClass: record.asa_result as any,
      identifiedComorbidities: record.comorbidities,
      justification: record.explanation,
      systemicImpact: "Loaded from history."
    });
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-50">
      <Header 
        onOpenSettings={() => setIsSettingsOpen(true)} 
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />
      
      <div className="flex flex-1 overflow-hidden">
        <HistorySidebar 
          isOpen={isSidebarOpen} 
          records={history} 
          onSelect={handleSelectHistory} 
        />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded shadow-sm">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-amber-700">
                    <strong>Medical Disclaimer:</strong> This tool is for educational and decision-support purposes only and does not replace clinical judgment. Final ASA status must be determined by a qualified physician.
                  </p>
                </div>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
                <p className="text-sm text-red-700 font-medium">{error}</p>
              </div>
            )}

            <PatientInput 
              onAnalyze={handleAnalyze} 
              isAnalyzing={isAnalyzing} 
              initialValue={currentInput}
            />

            {currentResult && !isAnalyzing && (
              <ResultsDisplay result={currentResult} />
            )}
            
            {isAnalyzing && (
              <div className="flex flex-col items-center justify-center py-12 space-y-4">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900"></div>
                <p className="text-slate-600 animate-pulse">Analyzing clinical severity and systemic impact...</p>
              </div>
            )}
          </div>
        </main>
      </div>

      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
        settings={settings}
        onSave={setSettings}
      />
    </div>
  );
};

export default App;
