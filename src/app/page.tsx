"use client"

import { useState, useEffect, useRef } from "react"
import { Brain, Sparkles, Loader2, History } from "lucide-react"
import html2canvas from "html2canvas"
import jsPDF from "jspdf"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { InputArea } from "@/components/InputArea"
import { ReportView } from "@/components/ReportView"
import { ScoreGauge } from "@/components/ScoreGauge"
import { ExportActions } from "@/components/ExportActions"
import { AnalysisResult } from "@/types/analysis"

export default function Home() {
  const [notes, setNotes] = useState("")
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [mounted, setMounted] = useState(false)

  const resultRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem("latestReport")
    if (saved) {
      try {
        setResult(JSON.parse(saved))
      } catch (e) {
        console.error("Failed to load history", e)
      }
    }
  }, [])

  const handleAnalyze = async () => {
    if (!notes.trim()) return

    setLoading(true)
    setResult(null) // Clear previous to show transition

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes }),
      })

      if (!res.ok) {
        throw new Error("Analysis failed")
      }

      const data = await res.json()
      setResult(data)

      // Save to local storage
      localStorage.setItem("latestReport", JSON.stringify(data))

    } catch (error) {
      alert("분석 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.")
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleDownloadPDF = async () => {
    if (!resultRef.current) return

    try {
      const canvas = await html2canvas(resultRef.current, {
        scale: 2,
        backgroundColor: "#0f172a", // Match background
        logging: false
      })

      const imgData = canvas.toDataURL("image/png")
      const pdf = new jsPDF("p", "mm", "a4")
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight)
      pdf.save(`self-objectification-report-${new Date().toISOString().slice(0, 10)}.pdf`)
    } catch (e) {
      console.error("PDF generation failed", e)
      alert("PDF 다운로드에 실패했습니다.")
    }
  }

  const handleSaveToLocal = () => {
    if (!result) return;
    localStorage.setItem("savedReport_" + Date.now(), JSON.stringify(result));
    alert("브라우저에 현재 리포트가 영구 저장되었습니다.");
  }

  if (!mounted) return null

  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-950/[0.2] via-slate-950 to-slate-950 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-12">

        {/* Hero Section */}
        <div className="text-center space-y-4 pt-10">
          <div className="inline-flex items-center justify-center p-3 bg-indigo-500/10 rounded-full mb-4 ring-1 ring-indigo-500/30">
            <Brain className="w-8 h-8 text-indigo-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
            자기 객관화 리포트
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            혼란스러운 감정과 생각들을 쏟아내세요.<br />
            AI 심리 분석가가 당신을 제3자의 시선으로 평론해드립니다.
          </p>
        </div>

        {/* Input Section */}
        <Card className="border-slate-800 bg-slate-900/50 backdrop-blur-sm shadow-2xl">
          <CardContent className="pt-6 space-y-4">
            <InputArea value={notes} onChange={setNotes} disabled={loading} />
            <div className="flex justify-end">
              <Button
                size="lg"
                onClick={handleAnalyze}
                disabled={loading || notes.length < 10}
                className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/20 transition-all active:scale-95"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    분석 중... (약 10초 소요)
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    객관적으로 분석하기
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Analysis Result Section */}
        {result && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-white flex items-center gap-2">
                <History className="w-6 h-6 text-slate-500" />
                분석 결과
              </h2>
              <ExportActions
                onSaveToLocal={handleSaveToLocal}
                onDownloadPDF={handleDownloadPDF}
              />
            </div>

            {/* PDF Target Area */}
            <div ref={resultRef} className="space-y-6 p-1 rounded-xl bg-slate-950/50">
              {/* Added bg wrapper for clean PDF capture */}
              <ScoreGauge score={result.objectificationScore} />
              <ReportView result={result} />
              <div className="text-center text-xs text-slate-600 pt-4 pb-2">
                Generated by Self-Objectification App on {new Date().toLocaleDateString()}
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
