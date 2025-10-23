"use client"

import { useState, useEffect } from "react"
import { Label } from "@/components/ui/label"

interface ScaleOption {
  min: number
  max: number
  labels: Record<number, string>
}

interface DualScaleItem {
  id: string
  label: string
  confidence_scale: ScaleOption
  interest_scale: ScaleOption
}

interface DualScaleQuestionProps {
  items: DualScaleItem[]
  onChange: (responses: Record<string, { confidence: number; interest: number }>) => void
  value?: Record<string, { confidence: number; interest: number }>
}

export function DualScaleQuestion({ items, onChange, value = {} }: DualScaleQuestionProps) {
  const [responses, setResponses] = useState<Record<string, { confidence: number; interest: number }>>(value)

  useEffect(() => {
    onChange(responses)
  }, [responses, onChange])

  const handleScaleChange = (itemId: string, scaleType: "confidence" | "interest", scaleValue: number) => {
    setResponses((prev) => ({
      ...prev,
      [itemId]: {
        ...prev[itemId],
        [scaleType]: scaleValue,
      },
    }))
  }

  return (
    <div className="space-y-8">
      {items.map((item) => (
        <div key={item.id} className="space-y-4 p-4 border rounded-lg">
          <Label className="text-base font-medium text-dark-turquoise">{item.label}</Label>

          {/* Confidence Scale */}
          <div className="space-y-2">
            <div className="text-sm font-medium">Confidence Level</div>
            <div className="flex justify-between items-center text-xs text-muted-foreground">
              {Object.entries(item.confidence_scale.labels).map(([value, label]) => (
                <div key={value} className="text-center flex-1 px-1">
                  {label}
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center gap-1">
              {Array.from({ length: item.confidence_scale.max - item.confidence_scale.min + 1 }, (_, i) => {
                const scaleValue = item.confidence_scale.min + i
                return (
                  <button
                    key={scaleValue}
                    type="button"
                    onClick={() => handleScaleChange(item.id, "confidence", scaleValue)}
                    className={`w-8 h-8 rounded-full border-2 transition-colors text-xs ${
                      responses[item.id]?.confidence === scaleValue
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

          {/* Interest Scale */}
          <div className="space-y-2">
            <div className="text-sm font-medium">Interest Level</div>
            <div className="flex justify-between items-center text-xs text-muted-foreground">
              {Object.entries(item.interest_scale.labels).map(([value, label]) => (
                <div key={value} className="text-center flex-1 px-1">
                  {label}
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center gap-1">
              {Array.from({ length: item.interest_scale.max - item.interest_scale.min + 1 }, (_, i) => {
                const scaleValue = item.interest_scale.min + i
                return (
                  <button
                    key={scaleValue}
                    type="button"
                    onClick={() => handleScaleChange(item.id, "interest", scaleValue)}
                    className={`w-8 h-8 rounded-full border-2 transition-colors text-xs ${
                      responses[item.id]?.interest === scaleValue
                        ? "bg-green-shadow border-green-shadow text-dark-turquoise"
                        : "border-gray-300 hover:border-green-shadow"
                    }`}
                  >
                    {scaleValue}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
