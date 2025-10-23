"use client"

import { useState, useEffect } from "react"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

interface ConditionalOptions {
  fear_dominant?: Array<{ id: string; label: string }>
  excitement_dominant?: Array<{ id: string; label: string }>
}

interface FollowUp {
  id: string
  title: string
  type: string
  conditional_options: ConditionalOptions
}

interface SliderBalanceQuestionProps {
  leftAnchor: string
  rightAnchor: string
  middle: string
  followUp?: FollowUp
  onChange: (response: { balance: number; followUp?: string }) => void
  value?: { balance: number; followUp?: string }
}

export function SliderBalanceQuestion({
  leftAnchor,
  rightAnchor,
  middle,
  followUp,
  onChange,
  value = { balance: 50 },
}: SliderBalanceQuestionProps) {
  const [balance, setBalance] = useState<number>(value.balance)
  const [followUpResponse, setFollowUpResponse] = useState<string>(value.followUp || "")

  useEffect(() => {
    onChange({ balance, followUp: followUpResponse })
  }, [balance, followUpResponse, onChange])

  const handleBalanceChange = (newValue: number[]) => {
    setBalance(newValue[0])
  }

  const getBalanceLabel = () => {
    if (balance < 30) return leftAnchor
    if (balance > 70) return rightAnchor
    return middle
  }

  const getFollowUpOptions = () => {
    if (!followUp) return []
    if (balance < 40) return followUp.conditional_options.fear_dominant || []
    if (balance > 60) return followUp.conditional_options.excitement_dominant || []
    return []
  }

  const followUpOptions = getFollowUpOptions()

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>{leftAnchor}</span>
          <span className="font-medium text-dark-turquoise">{getBalanceLabel()}</span>
          <span>{rightAnchor}</span>
        </div>

        <Slider value={[balance]} onValueChange={handleBalanceChange} min={0} max={100} step={1} className="my-6" />

        <div className="text-center text-sm text-muted-foreground">
          {balance}% towards {balance < 50 ? "fear" : "excitement"}
        </div>
      </div>

      {followUpOptions.length > 0 && followUp && (
        <div className="space-y-3 pt-4 border-t">
          <Label className="text-base font-medium text-dark-turquoise">{followUp.title}</Label>
          <RadioGroup value={followUpResponse} onValueChange={setFollowUpResponse}>
            {followUpOptions.map((option) => (
              <div
                key={option.id}
                className={`flex items-start space-x-3 rounded-md border p-3 hover:bg-green-shadow/10 transition-colors ${
                  followUpResponse === option.id ? "border-blue-yenko bg-blue-yenko/5" : ""
                }`}
                onClick={() => setFollowUpResponse(option.id)}
              >
                <RadioGroupItem
                  value={option.id}
                  id={`followup-${option.id}`}
                  className="touch-manipulation mt-0.5 pointer-events-none"
                />
                <Label htmlFor={`followup-${option.id}`} className="cursor-pointer flex-grow">
                  {option.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      )}
    </div>
  )
}
