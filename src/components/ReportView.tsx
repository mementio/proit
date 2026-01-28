import { AnalysisResult } from "@/types/analysis";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, Search, Heart, Lightbulb, Zap } from "lucide-react";

interface ReportViewProps {
    result: AnalysisResult;
}

export function ReportView({ result }: ReportViewProps) {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700" id="report-view">

            {/* 1. Meta Analysis - The "Hidden Intent" */}
            <Card className="bg-indigo-950/30 border-indigo-500/30">
                <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2 text-indigo-300">
                        <Search className="w-5 h-5" />
                        메타 분석 (행간 읽기)
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-indigo-100 leading-relaxed italic">
                        "{result.metaAnalysis}"
                    </p>
                </CardContent>
            </Card>

            {/* Grid for 3 Core Sections */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Psychological */}
                <Card className="bg-slate-800/40 border-slate-700 hover:bg-slate-800/60 transition-colors">
                    <CardHeader>
                        <CardTitle className="text-base flex items-center gap-2 text-rose-300">
                            <Brain className="w-4 h-4" />
                            심리학적 관점
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
                            {result.psychologicalAnalysis}
                        </p>
                    </CardContent>
                </Card>

                {/* Logical */}
                <Card className="bg-slate-800/40 border-slate-700 hover:bg-slate-800/60 transition-colors">
                    <CardHeader>
                        <CardTitle className="text-base flex items-center gap-2 text-amber-300">
                            <Zap className="w-4 h-4" />
                            논리적 오류
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
                            {result.logicalFallacies}
                        </p>
                    </CardContent>
                </Card>

                {/* Emotional */}
                <Card className="bg-slate-800/40 border-slate-700 hover:bg-slate-800/60 transition-colors">
                    <CardHeader>
                        <CardTitle className="text-base flex items-center gap-2 text-sky-300">
                            <Heart className="w-4 h-4" />
                            반복되는 감정
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
                            {result.emotionalPatterns}
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Actionable Solutions */}
            <Card className="bg-emerald-950/20 border-emerald-500/20">
                <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2 text-emerald-400">
                        <Lightbulb className="w-5 h-5" />
                        실행 가능한 솔루션
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-emerald-100/90 leading-relaxed whitespace-pre-wrap">
                        {result.actionableSolutions}
                    </p>
                </CardContent>
            </Card>

        </div>
    )
}
