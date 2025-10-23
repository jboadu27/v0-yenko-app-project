"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ChevronUp, ChevronDown } from "lucide-react"

interface RankingOption {
  id: string
  label: string
}

interface RankingQuestionProps {
  options: RankingOption[]
  onChange: (rankedOptions: string[]) => void
  value?: string[]
}

export function RankingQuestion({ options, onChange, value }: RankingQuestionProps) {
  const [items, setItems] = useState<RankingOption[]>(() => {
    if (value && value.length === options.length) {
      return value.map((id) => options.find((opt) => opt.id === id)!)
    }
    return [...options]
  })

  // Update the parent component whenever items change
  useEffect(() => {
    onChange(items.map((item) => item.id))
  }, [items, onChange])

  const moveItem = (index: number, direction: "up" | "down") => {
    const newItems = [...items]

    if (direction === "up" && index > 0) {
      // Swap with the item above
      ;[newItems[index - 1], newItems[index]] = [newItems[index], newItems[index - 1]]
    } else if (direction === "down" && index < items.length - 1) {
      // Swap with the item below
      ;[newItems[index], newItems[index + 1]] = [newItems[index + 1], newItems[index]]
    }

    setItems(newItems)
  }

  return (
    <div className="space-y-2">
      {items.map((item, index) => (
        <div key={item.id} className="flex items-center p-3 bg-white rounded-md border border-slate-200 shadow-sm">
          <div className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-yenko text-white font-medium text-sm mr-3">
            {index + 1}
          </div>

          <span className="flex-grow">{item.label}</span>

          <div className="flex flex-col ml-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 text-slate-400 hover:text-dark-turquoise"
              onClick={() => moveItem(index, "up")}
              disabled={index === 0}
            >
              <ChevronUp className="h-4 w-4" />
              <span className="sr-only">Move up</span>
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 text-slate-400 hover:text-dark-turquoise"
              onClick={() => moveItem(index, "down")}
              disabled={index === items.length - 1}
            >
              <ChevronDown className="h-4 w-4" />
              <span className="sr-only">Move down</span>
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}
