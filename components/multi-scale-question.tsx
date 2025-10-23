"use client"

import { useState, useEffect } from "react"

interface ScaleOption {
  min: number
  max: number
  labels: Record<number, string>
}

interface MultiScaleItem {
  id: string
  label: string
  scale: ScaleOption
}

interface MultiScaleQuestionProps {
  items: MultiScaleItem[]
  onChange: (responses: Record<string, number>) => void
  value?: Record<string, number>
}

export function MultiScaleQuestion({ items, onChange, value = {} }: MultiScaleQuestionProps) {
  const [responses, setResponses] = useState<Record<string, number>>(value)

  useEffect(() => {
    onChange(responses)
  }, [responses, onChange])

  const handleScaleChange = (itemId: string, scaleValue: number) => {
    setResponses((prev) => ({
      ...prev,
      [itemId]: scaleValue,
    }))
  }

  if (!items || items.length === 0) {
    return (
      <div className="p-4 border border-gray-300 bg-gray-50 rounded">
        <p className="text-gray-600">No scale items provided.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {items.map((item, index) => {
        return (
          <div key={item.id} className="space-y-3 p-4 border rounded-lg">
            <div className="text-base font-medium text-dark-turquoise">{item.label}</div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                {Object.entries(item.scale.labels).map(([value, label]) => (
                  <div key={value} className="text-center flex-1">
                    <div className="text-xs text-gray-600 mb-1">{value}</div>
                    <div className="text-xs text-gray-600 px-1">{label}</div>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center gap-2">
                {Array.from({ length: item.scale.max - item.scale.min + 1 }, (_, i) => {
                  const scaleValue = item.scale.min + i
                  const isSelected = responses[item.id] === scaleValue
                  return (
                    <button
                      key={scaleValue}
                      type="button"
                      onClick={() => handleScaleChange(item.id, scaleValue)}
                      className={`w-10 h-10 rounded-full border-2 transition-colors text-sm font-medium ${
                        isSelected
                          ? "bg-blue-600 border-blue-600 text-white"
                          : "border-gray-300 hover:border-blue-600 bg-white text-gray-700"
                      }`}
                    >
                      {scaleValue}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
