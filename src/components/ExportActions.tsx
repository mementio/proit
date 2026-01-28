import { Button } from "@/components/ui/button"
import { Download, Save } from "lucide-react"

interface ExportActionsProps {
    onSaveToLocal: () => void;
    onDownloadPDF: () => void;
    isSaving?: boolean;
}

export function ExportActions({ onSaveToLocal, onDownloadPDF }: ExportActionsProps) {
    return (
        <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={onSaveToLocal} className="h-8 text-xs gap-2">
                <Save className="h-3.5 w-3.5" />
                저장하기
            </Button>
            <Button variant="outline" size="sm" onClick={onDownloadPDF} className="h-8 text-xs gap-2">
                <Download className="h-3.5 w-3.5" />
                PDF 다운로드
            </Button>
        </div>
    )
}
