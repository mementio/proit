export interface AnalysisResult {
    psychologicalAnalysis: string;
    logicalFallacies: string;
    emotionalPatterns: string;
    metaAnalysis: string;
    actionableSolutions: string;
    objectificationScore: number; // 0-100
}

export interface AnalyzeRequest {
    notes: string;
}
