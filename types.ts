
export type ASAClass = 'I' | 'II' | 'III' | 'IV' | 'V' | 'VI' | 'IE' | 'IIE' | 'IIIE' | 'IVE' | 'VE';

export interface ASAResult {
  asaClass: ASAClass;
  identifiedComorbidities: string[];
  justification: string[];
  systemicImpact: string;
}

export interface CaseRecord {
  id: string;
  patient_input: string;
  asa_result: string;
  explanation: string[];
  comorbidities: string[];
  created_at: string;
}

export interface AppSettings {
  geminiApiKey: string;
  supabaseUrl: string;
  supabaseAnonKey: string;
}
