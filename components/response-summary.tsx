"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronRight, Edit, Loader2 } from "lucide-react"
import { useState } from "react"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface SummaryProps {
  responses: Record<string, any>
  questions: any[]
  onSubmit: () => void
  onEdit: (questionIndex: number) => void
  userEmail?: string
  saveError?: string | null
  selectedPath: string
}

export function ResponseSummary({
  responses,
  questions,
  onSubmit,
  onEdit,
  userEmail,
  saveError,
  selectedPath,
}: SummaryProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Helper function to format responses based on question type
  const formatResponse = (
    questionId: string,
    response: any,
    questionType: string,
    options?: any[],
    personalityTypes?: any[],
  ) => {
    if (!response) return "No response"

    switch (questionType) {
      case "single":
        if (typeof response === "object" && response.selection === "other") {
          return `Other: ${response.otherText}`
        }
        const selectedOption = options?.find((opt) => opt.id === response)
        return selectedOption?.label || response
      case "multiple":
        if (typeof response === "object" && response.selections) {
          return (
            <ul className="list-disc pl-5 space-y-1">
              {response.selections.map((id: string) => {
                if (id === "other") {
                  return <li key={id}>Other: {response.otherText}</li>
                }
                const option = options?.find((opt) => opt.id === id)
                return <li key={id}>{option?.label || id}</li>
              })}
            </ul>
          )
        }
        if (!Array.isArray(response) || response.length === 0) return "None selected"
        return (
          <ul className="list-disc pl-5 space-y-1">
            {response.map((id) => {
              const option = options?.find((opt) => opt.id === id)
              return <li key={id}>{option?.label || id}</li>
            })}
          </ul>
        )
      case "slider":
        // Find the question to get the slider props
        const question = questions.find((q) => q.id === questionId)
        const prefix = question?.sliderProps?.valuePrefix || ""
        const suffix = question?.sliderProps?.valueSuffix || ""
        return `${prefix}${response}${suffix}`
      case "ranking":
        if (!Array.isArray(response) || response.length === 0) return "No ranking provided"
        return (
          <ol className="list-decimal pl-5 space-y-1">
            {response.map((id) => {
              const option = options?.find((opt) => opt.id === id)
              return <li key={id}>{option?.label || id}</li>
            })}
          </ol>
        )
      case "personality-grid":
        const selectedType = personalityTypes?.find((type) => type.id === response)
        return selectedType ? selectedType.label : response
      case "text":
        return response || "No response"
      default:
        return JSON.stringify(response)
    }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    await onSubmit()
    setIsSubmitting(false)
  }

  // Get path title for display with fallback for removed paths
  const getPathTitle = () => {
    switch (selectedPath) {
      case "idea-developers":
        return "Idea Development"
      case "idea-explorers":
        return "Idea Exploration"
      case "skill-development-seekers":
        return "Skill Development" // Fallback for existing records
      default:
        return "Assessment"
    }
  }

  return (
    <Card className="w-full max-w-3xl mx-auto shadow-lg border-green-shadow/30 overflow-hidden">
      <CardHeader className="bg-dark-turquoise text-white rounded-t-xl">
        <CardTitle className="text-xl">Review Your {getPathTitle()} Responses</CardTitle>
        <p className="mt-2 text-white/90">
          Please review your responses below. You can edit any response by clicking the edit button.
        </p>
      </CardHeader>
      <CardContent className="pt-6 divide-y">
        {saveError && (
          <Alert variant="destructive" className="mb-4">
            <AlertDescription>{saveError}</AlertDescription>
          </Alert>
        )}

        {questions.map((question, index) => {
          const response = responses[question.id]
          return (
            <div key={question.id} className="py-4 first:pt-0 last:pb-0">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-medium text-dark-turquoise">{question.title}</h3>
                  <div className="mt-2 text-sm">
                    {formatResponse(question.id, response, question.type, question.options, question.personalityTypes)}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="ml-2 text-blue-yenko"
                  onClick={() => onEdit(index)}
                  disabled={isSubmitting}
                >
                  <Edit className="h-4 w-4 mr-1" />
                  Edit
                </Button>
              </div>
            </div>
          )
        })}
      </CardContent>
      {userEmail && (
        <div className="px-6 bg-green-shadow/20 p-4 rounded-md mb-4 mt-4 mx-6">
          <p className="font-medium">
            Your results will be sent to: <span className="text-dark-turquoise">{userEmail}</span>
          </p>
          <p className="text-sm mt-1">A detailed breakdown of your assessment will be emailed to you.</p>
        </div>
      )}
      <CardFooter className="flex justify-between pt-4 pb-6">
        <Button variant="outline" onClick={() => onEdit(questions.length - 1)} disabled={isSubmitting}>
          Back
        </Button>
        <Button onClick={handleSubmit} className="bg-blue-yenko hover:bg-blue-yenko/90" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              Complete Assessment
              <ChevronRight className="ml-1 h-4 w-4" />
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  )
}
