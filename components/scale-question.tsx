"use client"

import { useState, useEffect } from "react"

interface ScaleOption {
  min: number
  max: number
  labels: Record<number, string>
}

interface ScaleQuestionProps {
  scale: ScaleOption
  onChange: (value: number) => void
  value?: number
}

export function ScaleQuestion({ scale, onChange, value }: ScaleQuestionProps) {
  const [selectedValue, setSelectedValue] = useState<number>(value || scale.min)

  useEffect(() => {
    onChange(selectedValue)
  }, [selectedValue, onChange])

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        {Object.entries(scale.labels).map(([scaleValue, label]) => (
          <div key={scaleValue} className="text-center flex-1">
            <div className="text-xs text-muted-foreground mb-1">{scaleValue}</div>
            <div className="text-xs text-muted-foreground px-1">{label}</div>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center gap-2">
        {Array.from({ length: scale.max - scale.min + 1 }, (_, i) => {
          const scaleValue = scale.min + i
          return (
            <button
              key={scaleValue}
              type="button"
              onClick={() => setSelectedValue(scaleValue)}
              className={`w-10 h-10 rounded-full border-2 transition-colors ${
                selectedValue === scaleValue
                  ? "bg-blue-yenko border-blue-yenko text-white"
                  : "border-gray-300 hover:border-blue-yenko"
              }`}
            >
              {scaleValue}
            </button>
          )
        })}
      </div>
    </div>
  )
}
