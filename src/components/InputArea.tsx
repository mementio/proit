import { Textarea } from "@/components/ui/textarea"

interface InputAreaProps {
    value: string;
    onChange: (value: string) => void;
    disabled?: boolean;
}

export function InputArea({ value, onChange, disabled }: InputAreaProps) {
    return (
        <div className="w-full space-y-2">
            <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-slate-300">
                    혼란스러운 생각을 자유롭게 적어주세요
                </label>
                <span className="text-xs text-slate-500">
                    {value.length}자
                </span>
            </div>
            <Textarea
                placeholder="예: 오늘 회사에서 팀장님이 나한테만 뭐라고 하는 것 같아서 너무 화가 났어. 내가 일을 못해서 그런가 싶기도 하고... 사실은 나를 싫어하는 게 아닐까? 계속 이런 식이면 퇴사해야 할지도 몰라."
                className="min-h-[200px] bg-slate-800/50 border-slate-700 focus:border-indigo-500 text-base leading-relaxed p-4 resize-none"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                disabled={disabled}
            />
            <p className="text-xs text-slate-500 px-1">
                * 구체적인 상황과 감정을 적을수록 정밀한 분석이 가능합니다. (최소 10자 이상)
            </p>
        </div>
    )
}
