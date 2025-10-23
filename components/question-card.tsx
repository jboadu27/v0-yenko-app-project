"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { SliderQuestion } from "@/components/slider-question"
import { RankingQuestion } from "@/components/ranking-question"
import { MultiScaleQuestion } from "@/components/multi-scale-question"
import { DualScaleQuestion } from "@/components/dual-scale-question"
import { SliderBalanceQuestion } from "@/components/slider-balance-question"
import { ScaleQuestion } from "@/components/scale-question"
import { InfoIcon, RotateCcw } from "lucide-react"

interface Option {
  id: string
  label: string
}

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

interface DualScaleItem {
  id: string
  label: string
  confidence_scale: ScaleOption
  interest_scale: ScaleOption
}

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

interface Insight {
  condition: {
    id?: string
    value?: string | string[]
    range?: number[]
  }
  text: string
}

interface QuestionProps {
  id: string
  title: string
  description?: string
  type:
    | "single"
    | "multiple"
    | "text"
    | "slider"
    | "ranking"
    | "scale"
    | "multi-scale"
    | "dual-scale"
    | "slider-balance"
  options?: Option[]
  scale?: ScaleOption
  scales?: MultiScaleItem[]
  items?: DualScaleItem[]
  left_anchor?: string
  right_anchor?: string
  middle?: string
  follow_up?: FollowUp
  sliderProps?: {
    min: number
    max: number
    step: number
    labels?: string[]
    defaultValue?: number
    valuePrefix?: string
    valueSuffix?: string
  }
  onNext: (response: any) => void
  onBack?: () => void
  showBack: boolean
  initialValue?: any
  isFirstQuestion: boolean
  onBackToIntro?: () => void
  required: boolean
  conditionalField?: string
  conditionalInput?: string
  insights?: Insight[]
}

export function QuestionCard({
  id,
  title,
  description,
  type,
  options = [],
  scale,
  scales = [],
  items = [],
  left_anchor,
  right_anchor,
  middle,
  follow_up,
  sliderProps,
  onNext,
  onBack,
  showBack = true,
  initialValue,
  isFirstQuestion = false,
  onBackToIntro,
  required = true,
  conditionalField,
  conditionalInput,
  insights = [],
}: QuestionProps) {
  const [singleSelection, setSingleSelection] = useState<string>("")
  const [multipleSelection, setMultipleSelection] = useState<string[]>([])
  const [textResponse, setTextResponse] = useState<string>("")
  const [sliderResponse, setSliderResponse] = useState<number>(0)
  const [rankingResponse, setRankingResponse] = useState<string[]>([])
  const [scaleResponse, setScaleResponse] = useState<number>(0)
  const [multiScaleResponse, setMultiScaleResponse] = useState<Record<string, number>>({})
  const [dualScaleResponse, setDualScaleResponse] = useState<Record<string, { confidence: number; interest: number }>>(
    {},
  )
  const [sliderBalanceResponse, setSliderBalanceResponse] = useState<{ balance: number; followUp?: string }>({
    balance: 50,
  })
  const [otherText, setOtherText] = useState<string>("")
  const [currentInsight, setCurrentInsight] = useState<string | null>(null)
  const [selectionLimitReached, setSelectionLimitReached] = useState<boolean>(false)
  const [showRotationPrompt, setShowRotationPrompt] = useState(false)

  // Check if we should show rotation prompt for slider questions on mobile
  useEffect(() => {
    const checkOrientation = () => {
      if (type === "slider" && typeof window !== "undefined") {
        const isMobile = window.innerWidth < 768
        const isPortrait = window.innerHeight > window.innerWidth
        setShowRotationPrompt(isMobile && isPortrait)
      }
    }

    checkOrientation()
    window.addEventListener("resize", checkOrientation)
    window.addEventListener("orientationchange", checkOrientation)

    return () => {
      window.removeEventListener("resize", checkOrientation)
      window.removeEventListener("orientationchange", checkOrientation)
    }
  }, [type])

  const useGridLayout = () => {
    return (
      options.some(
        (option) =>
          option.label.includes(":") &&
          ["personality-type", "skills-assessment", "interests", "idea-stage", "industry-interests"].includes(id),
      ) ||
      [
        "motivation-driver",
        "skills-to-use",
        "exploration-approach",
        "industry-interests",
        "success-definition",
        "project-preference",
        "biggest-fear",
        "success-vision",
        "biggest-challenge",
        "learning-style", // Add this line
      ].includes(id)
    )
  }

  // Define getSelectionLimit function first
  const getSelectionLimit = () => {
    // Check if description contains "Select up to 2"
    if (description && description.toLowerCase().includes("select up to 2")) {
      return 2
    }

    // Check if description contains "Select up to 3"
    if (description && description.toLowerCase().includes("select up to 3")) {
      return 3
    }

    // Specific questions with selection limits
    if (
      id === "personality-type" ||
      id === "skills-to-use" ||
      id === "exploration-approach" ||
      id === "industry-interests" ||
      id === "success-definition" ||
      id === "project-preference" ||
      id === "motivation-driver"
    ) {
      return 2
    }

    // Default: no limit
    return Number.POSITIVE_INFINITY
  }

  const selectionLimit = getSelectionLimit()

  useEffect(() => {
    if (initialValue !== undefined && initialValue !== null) {
      if (type === "single") {
        if (typeof initialValue === "object" && initialValue !== null && initialValue.selection) {
          setSingleSelection(initialValue.selection)
          setOtherText(initialValue.otherText || "")
        } else if (typeof initialValue === "string") {
          setSingleSelection(initialValue)
          setOtherText("")
        } else {
          setSingleSelection("")
          setOtherText("")
        }
      } else if (type === "multiple") {
        if (
          typeof initialValue === "object" &&
          initialValue !== null &&
          initialValue.selections &&
          Array.isArray(initialValue.selections)
        ) {
          setMultipleSelection(initialValue.selections.slice(0, selectionLimit))
          setOtherText(initialValue.otherText || "")
        } else if (Array.isArray(initialValue)) {
          setMultipleSelection(initialValue.slice(0, selectionLimit))
          setOtherText("")
        } else {
          setMultipleSelection([])
          setOtherText("")
        }
      } else if (type === "text") {
        setTextResponse(typeof initialValue === "string" ? initialValue : "")
      } else if (type === "slider" && sliderProps) {
        setSliderResponse(
          typeof initialValue === "number" ? initialValue : (sliderProps.defaultValue ?? sliderProps.min ?? 0),
        )
      } else if (type === "ranking") {
        setRankingResponse(Array.isArray(initialValue) ? initialValue : [])
      } else if (type === "scale") {
        setScaleResponse(typeof initialValue === "number" ? initialValue : (scale?.min ?? 1))
      } else if (type === "multi-scale") {
        setMultiScaleResponse(typeof initialValue === "object" && initialValue !== null ? initialValue : {})
      } else if (type === "dual-scale") {
        setDualScaleResponse(typeof initialValue === "object" ? initialValue : {})
      } else if (type === "slider-balance") {
        setSliderBalanceResponse(typeof initialValue === "object" ? initialValue : { balance: 50 })
      }
    } else {
      // Reset all states
      setSingleSelection("")
      setMultipleSelection([])
      setTextResponse("")
      setSliderResponse(sliderProps?.defaultValue ?? sliderProps?.min ?? 0)
      setRankingResponse([])
      setScaleResponse(scale?.min ?? 1)
      setMultiScaleResponse({})
      setDualScaleResponse({})
      setSliderBalanceResponse({ balance: 50 })
      setOtherText("")
    }
    setCurrentInsight(null)
  }, [id, type, initialValue, sliderProps, scale, selectionLimit])

  // Update selection limit reached state when multiple selection changes
  useEffect(() => {
    if (type === "multiple") {
      setSelectionLimitReached(multipleSelection.length >= selectionLimit)
    }
  }, [multipleSelection, selectionLimit, type])

  useEffect(() => {
    if (insights.length > 0) {
      let matchedInsightText: string | null = null

      if (type === "single" && singleSelection) {
        const matched = insights.find(
          (insight) => insight.condition.id === id && insight.condition.value === singleSelection,
        )
        matchedInsightText = matched?.text || null
      } else if (type === "multiple" && multipleSelection.length > 0) {
        const matched = insights.find((insight) => {
          if (insight.condition.id !== id) return false
          if (Array.isArray(insight.condition.value)) {
            return insight.condition.value.some((val) => multipleSelection.includes(val))
          }
          return multipleSelection.includes(insight.condition.value as string)
        })
        matchedInsightText = matched?.text || null
      } else if (type === "scale" && scaleResponse) {
        const matched = insights.find((insight) => {
          if (insight.condition.range) {
            const [min, max] = insight.condition.range
            return scaleResponse >= min && scaleResponse <= max
          }
          return false
        })
        matchedInsightText = matched?.text || null
      } else if (type === "multi-scale") {
        const matched = insights.find((insight) => {
          if (insight.condition.id && insight.condition.range) {
            const value = multiScaleResponse[insight.condition.id]
            if (value) {
              const [min, max] = insight.condition.range
              return value >= min && value <= max
            }
          }
          return false
        })
        matchedInsightText = matched?.text || null
      }

      setCurrentInsight(matchedInsightText)
    } else {
      setCurrentInsight(null)
    }
  }, [singleSelection, multipleSelection, scaleResponse, multiScaleResponse, id, insights, type])

  const handleMultipleChange = (optionId: string) => {
    setMultipleSelection((prev) => {
      const isCurrentlySelected = prev.includes(optionId)
      if (isCurrentlySelected) {
        return prev.filter((item) => item !== optionId)
      } else {
        if (prev.length < selectionLimit) {
          return [...prev, optionId]
        }
        return prev
      }
    })
  }

  const showOtherInput = () => {
    if (type === "single" && conditionalField) {
      return singleSelection === conditionalField
    }
    if (type === "multiple" && conditionalField) {
      return multipleSelection.includes(conditionalField || "")
    }
    return false
  }

  const handleNext = () => {
    let response
    if (type === "single") {
      response = singleSelection === conditionalField ? { selection: singleSelection, otherText } : singleSelection
    } else if (type === "multiple") {
      response = multipleSelection.includes(conditionalField || "")
        ? { selections: multipleSelection, otherText }
        : multipleSelection
    } else if (type === "text") {
      response = textResponse
    } else if (type === "slider") {
      response = sliderResponse
    } else if (type === "ranking") {
      response = rankingResponse
    } else if (type === "scale") {
      response = scaleResponse
    } else if (type === "multi-scale") {
      response = multiScaleResponse
    } else if (type === "dual-scale") {
      response = dualScaleResponse
    } else if (type === "slider-balance") {
      response = sliderBalanceResponse
    }
    onNext({ questionId: id, response })
  }

  const isNextDisabled = () => {
    if (!required) return false
    if (type === "single") {
      if (!singleSelection) return true
      if (singleSelection === conditionalField && otherText.trim() === "") return true
    } else if (type === "multiple") {
      if (multipleSelection.length === 0) return true
      if (multipleSelection.includes(conditionalField || "") && otherText.trim() === "") return true
    } else if (type === "text") {
      if (textResponse.trim() === "") return true
    } else if (type === "ranking") {
      if (rankingResponse.length === 0) return true
    } else if (type === "scale") {
      if (!scaleResponse) return true
    } else if (type === "multi-scale") {
      if (!scales || scales.length === 0) return true
      // Check if all scales have responses
      const requiredScales = scales.map((scale) => scale.id)
      const responseKeys = Object.keys(multiScaleResponse)
      return !requiredScales.every((scaleId) => responseKeys.includes(scaleId))
    } else if (type === "dual-scale") {
      if (Object.keys(dualScaleResponse).length === 0) return true
    } else if (type === "slider-balance") {
      if (sliderBalanceResponse.balance === undefined) return true
    }
    return false
  }

  const isCheckboxDisabled = (optionId: string) => {
    if (type === "multiple") {
      return !multipleSelection.includes(optionId) && multipleSelection.length >= selectionLimit
    }
    return false
  }

  const gridLayout = useGridLayout()

  // Rotation prompt for slider questions on mobile
  if (showRotationPrompt) {
    return (
      <div className="w-full max-w-2xl mx-auto space-y-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-center space-x-3">
          <RotateCcw className="h-6 w-6 text-blue-yenko flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-blue-yenko">Better Experience Available</p>
            <p className="text-xs text-blue-700 mt-1">
              Rotate your phone to landscape mode for easier interaction with this question
            </p>
          </div>
        </div>

        <Card className="w-full shadow-lg border-green-shadow/30 overflow-hidden">
          <CardHeader className="bg-dark-turquoise text-white rounded-t-xl">
            <CardTitle className="text-xl">{title}</CardTitle>
            {description && <p className="mt-2 text-white/90">{description}</p>}
          </CardHeader>
          <CardContent className="pt-6">
            {type === "slider" && sliderProps && (
              <SliderQuestion
                min={sliderProps.min}
                max={sliderProps.max}
                step={sliderProps.step}
                labels={sliderProps.labels}
                defaultValue={sliderProps.defaultValue}
                valuePrefix={sliderProps.valuePrefix}
                valueSuffix={sliderProps.valueSuffix}
                value={sliderResponse}
                onChange={setSliderResponse}
              />
            )}

            {currentInsight && (
              <div className="mt-6 p-4 bg-green-shadow/20 rounded-lg flex">
                <InfoIcon className="h-5 w-5 text-blue-yenko mr-2 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-medium text-dark-turquoise">Quick Insight</h4>
                  <p className="text-sm text-muted-foreground">{currentInsight}</p>
                </div>
              </div>
            )}
          </CardContent>
          <CardFooter className="flex justify-between pt-2 pb-4">
            <Button
              variant="outline"
              onClick={isFirstQuestion ? onBackToIntro : onBack}
              disabled={!showBack && !isFirstQuestion}
            >
              Back
            </Button>
            <div className="flex space-x-2">
              {!required && (
                <Button variant="ghost" onClick={handleNext}>
                  Skip
                </Button>
              )}
              <Button onClick={handleNext} disabled={isNextDisabled()} className="bg-blue-yenko hover:bg-blue-yenko/90">
                Continue
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>
    )
  }

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-lg border-green-shadow/30 overflow-hidden">
      <CardHeader className="bg-dark-turquoise text-white rounded-t-xl">
        <CardTitle className="text-xl">{title}</CardTitle>
        {description && <p className="mt-2 text-white/90">{description}</p>}
      </CardHeader>
      <CardContent className="pt-6">
        {type === "single" && (
          <RadioGroup value={singleSelection} onValueChange={setSingleSelection} className="space-y-3">
            <div className={gridLayout ? "grid grid-cols-1 sm:grid-cols-2 gap-3" : "space-y-3"}>
              {options.map((option) => (
                <div
                  key={option.id}
                  className={`flex items-start space-x-3 rounded-md border p-4 hover:bg-green-shadow/10 transition-colors ${
                    singleSelection === option.id ? "border-blue-yenko bg-blue-yenko/5" : ""
                  }`}
                  onClick={() => setSingleSelection(option.id)}
                >
                  <RadioGroupItem
                    value={option.id}
                    id={`${id}-${option.id}`}
                    className="touch-manipulation mt-0.5 pointer-events-none"
                  />
                  <div className="flex-1">
                    {option.label.includes(":") && gridLayout ? (
                      <>
                        <Label
                          htmlFor={`${id}-${option.id}`}
                          className="cursor-pointer text-lg font-medium text-dark-turquoise block"
                        >
                          {option.label.split(":")[0]}
                        </Label>
                        <p className="text-muted-foreground mt-1">{option.label.split(":")[1]?.trim()}</p>
                      </>
                    ) : (
                      <Label htmlFor={`${id}-${option.id}`} className={`cursor-pointer flex-grow`}>
                        {option.label}
                      </Label>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </RadioGroup>
        )}

        {type === "multiple" && (
          <>
            {selectionLimit < Number.POSITIVE_INFINITY && (
              <div className="mb-4 flex items-center">
                <div className="text-sm text-muted-foreground">
                  {multipleSelection.length} of {selectionLimit} selected
                </div>
              </div>
            )}
            <div className={gridLayout ? "grid grid-cols-1 sm:grid-cols-2 gap-3" : "space-y-3"}>
              {options.map((option) => (
                <div
                  key={option.id}
                  className={`flex items-start space-x-3 rounded-md border p-4 hover:bg-green-shadow/10 transition-colors ${
                    multipleSelection.includes(option.id) ? "border-blue-yenko bg-blue-yenko/5" : ""
                  } ${isCheckboxDisabled(option.id) ? "opacity-50" : ""}`}
                  onClick={() => handleMultipleChange(option.id)}
                >
                  <Checkbox
                    id={`${id}-${option.id}`}
                    checked={multipleSelection.includes(option.id)}
                    onCheckedChange={() => handleMultipleChange(option.id)}
                    className="touch-manipulation mt-0.5 pointer-events-none"
                    disabled={isCheckboxDisabled(option.id)}
                  />
                  <div className="flex-1">
                    {option.label.includes(":") && gridLayout ? (
                      <>
                        <Label
                          htmlFor={`${id}-${option.id}`}
                          className="cursor-pointer text-lg font-medium text-dark-turquoise block"
                        >
                          {option.label.split(":")[0]}
                        </Label>
                        <p className="text-muted-foreground mt-1">{option.label.split(":")[1]?.trim()}</p>
                      </>
                    ) : (
                      <Label htmlFor={`${id}-${option.id}`} className="cursor-pointer flex-grow">
                        {option.label.includes('"') && id === "current-situation" ? (
                          <>
                            {option.label.split('"')[0]}
                            <em>"{option.label.split('"')[1]}"</em>
                            {option.label.split('"')[2]}
                          </>
                        ) : (
                          option.label
                        )}
                      </Label>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {showOtherInput() && (
          <div className="mt-3 pl-7">
            <Label htmlFor="other-text" className="text-sm text-muted-foreground mb-1 block">
              {conditionalInput || "Please specify:"}
            </Label>
            <Input
              id="other-text"
              value={otherText}
              onChange={(e) => setOtherText(e.target.value)}
              placeholder="Enter your response..."
              className="max-w-md"
            />
          </div>
        )}

        {type === "text" && (
          <Textarea
            placeholder="Share your thoughts here..."
            value={textResponse}
            onChange={(e) => setTextResponse(e.target.value)}
            className="min-h-[120px]"
          />
        )}

        {type === "slider" && sliderProps && (
          <SliderQuestion
            min={sliderProps.min}
            max={sliderProps.max}
            step={sliderProps.step}
            labels={sliderProps.labels}
            defaultValue={sliderProps.defaultValue}
            valuePrefix={sliderProps.valuePrefix}
            valueSuffix={sliderProps.valueSuffix}
            value={sliderResponse}
            onChange={setSliderResponse}
          />
        )}

        {type === "ranking" && (
          <RankingQuestion options={options} value={rankingResponse} onChange={setRankingResponse} />
        )}

        {type === "scale" && scale && <ScaleQuestion scale={scale} value={scaleResponse} onChange={setScaleResponse} />}

        {type === "multi-scale" && scales && scales.length > 0 && (
          <MultiScaleQuestion items={scales} value={multiScaleResponse} onChange={setMultiScaleResponse} />
        )}

        {type === "dual-scale" && items.length > 0 && (
          <DualScaleQuestion items={items} value={dualScaleResponse} onChange={setDualScaleResponse} />
        )}

        {type === "slider-balance" && left_anchor && right_anchor && middle && (
          <SliderBalanceQuestion
            leftAnchor={left_anchor}
            rightAnchor={right_anchor}
            middle={middle}
            followUp={follow_up}
            value={sliderBalanceResponse}
            onChange={setSliderBalanceResponse}
          />
        )}

        {currentInsight && (
          <div className="mt-6 p-4 bg-green-shadow/20 rounded-lg flex">
            <InfoIcon className="h-5 w-5 text-blue-yenko mr-2 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-medium text-dark-turquoise">Quick Insight</h4>
              <p className="text-sm text-muted-foreground">{currentInsight}</p>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-between pt-2 pb-4">
        <Button
          variant="outline"
          onClick={isFirstQuestion ? onBackToIntro : onBack}
          disabled={!showBack && !isFirstQuestion}
        >
          Back
        </Button>
        <div className="flex space-x-2">
          {!required && (
            <Button variant="ghost" onClick={handleNext}>
              Skip
            </Button>
          )}
          <Button onClick={handleNext} disabled={isNextDisabled()} className="bg-blue-yenko hover:bg-blue-yenko/90">
            Continue
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}
