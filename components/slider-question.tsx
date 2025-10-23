"use client"

import { useState } from "react"
import { Slider } from "@/components/ui/slider"

interface SliderQuestionProps {
  min: number
  max: number
  step: number
  labels?: string[]
  onChange: (value: number) => void
  value?: number
  defaultValue?: number
  showValue?: boolean
  valuePrefix?: string
  valueSuffix?: string
}

export function SliderQuestion({
  min,
  max,
  step,
  labels,
  onChange,
  value,
  defaultValue = 0,
  showValue = true,
  valuePrefix = "",
  valueSuffix = "",
}: SliderQuestionProps) {
  const [sliderValue, setSliderValue] = useState<number>(value !== undefined ? value : defaultValue)

  const handleValueChange = (newValue: number[]) => {
    setSliderValue(newValue[0])
    onChange(newValue[0])
  }

  return (
    <div className="space-y-6">
      {showValue && (
        <div className="text-center font-medium text-lg text-dark-turquoise">
          {valuePrefix}
          {sliderValue}
          {valueSuffix}
        </div>
      )}
      <div className="px-2">
        <Slider
          defaultValue={[defaultValue]}
          value={[sliderValue]}
          min={min}
          max={max}
          step={step}
          onValueChange={handleValueChange}
          className="my-6"
        />
      </div>
      {labels && (
        <div className="flex justify-between text-sm text-muted-foreground px-1">
          {labels.map((label, index) => (
            <div key={index} className="text-center">
              {label}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
