export type FindingStatus = "normal" | "attention" | "critical" | "unknown";

export interface KeyFinding {
  label: string;
  value: string;
  status: FindingStatus;
  note?: string;
}

export interface AbnormalValue {
  test: string;
  result: string;
  reference: string;
  interpretation: string;
}

export interface ReportAnalysis {
  summary: string;
  reportType: string;
  keyFindings: KeyFinding[];
  abnormalValues: AbnormalValue[];
  recommendations: string[];
  questionsForDoctor: string[];
  confidence: "high" | "medium" | "low";
  analyzedAt: string;
  mode: "ai" | "demo";
}

export interface AnalyzeRequestMeta {
  fileName?: string;
  mimeType?: string;
  charCount: number;
}
