"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ScoreGaugeProps {
    score: number; // 0-100
}

export function ScoreGauge({ score }: ScoreGaugeProps) {
    const [animatedScore, setAnimatedScore] = useState(0)

    useEffect(() => {
        const timer = setTimeout(() => setAnimatedScore(score), 100)
        return () => clearTimeout(timer)
    }, [score])

    // Color logic based on score
    // High score = Objectivity = Blue/Indigo
    // Low score = Subjectivity/Emotion = Red/Orange (or just muted?) - Let's use gradient or distinct colors

    let colorClass = "bg-indigo-500"
    if (score < 40) colorClass = "bg-rose-500"
    else if (score < 70) colorClass = "bg-amber-500"

    return (
        <Card className="border-none bg-slate-800/50 backdrop-blur-sm">
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-slate-400">
                    오늘의 자기 객관화 지수
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex items-end justify-between mb-2">
                    <span className="text-4xl font-bold text-white transition-all duration-1000">
                        {animatedScore}
                    </span>
                    <span className="text-sm text-slate-400 mb-1">/ 100</span>
                </div>

                {/* Progress Bar Background */}
                <div className="h-4 w-full bg-slate-700/50 rounded-full overflow-hidden">
                    {/* Animated Fill */}
                    <div
                        className={cn("h-full transition-all duration-1000 ease-out rounded-full", colorClass)}
                        style={{ width: `${animatedScore}%` }}
                    />
                </div>

                <p className="mt-2 text-xs text-slate-500 text-right">
                    {score >= 80 ? "매우 객관적임" : score >= 50 ? "균형 잡힘" : "감정적 몰입 상태"}
                </p>
            </CardContent>
        </Card>
    )
}
