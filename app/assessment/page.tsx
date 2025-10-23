"use client"

import { useState, useEffect } from "react"
import { AssessmentLayout } from "@/components/assessment-layout"
import { WelcomeScreen } from "@/components/welcome-screen"
import { PathSelection } from "@/components/path-selection"
import { QuestionCard } from "@/components/question-card"
import { ResponseSummary } from "@/components/response-summary"
import { EmailRegistration } from "@/components/email-registration"
import { saveAssessmentResponses } from "@/utils/supabase"
import { questionPaths } from "@/data/question-paths"
import { CompletionCard } from "@/components/completion-card"
import { DevNavigation } from "@/components/dev-navigation"
import { FounderTypeSummary } from "@/components/founder-type-summary"
import { analyzeFounderType } from "@/utils/founder-type-analyzer"

export default function Assessment() {
  const [currentStep, setCurrentStep] = useState(0)
  const [selectedPath, setSelectedPath] = useState<string | null>(null)
  const [responses, setResponses] = useState<Record<string, any>>({})
  const [isComplete, setIsComplete] = useState(false)
  const [showSummary, setShowSummary] = useState(false)
  const [showEmailRegistration, setShowEmailRegistration] = useState(false)
  const [showFounderType, setShowFounderType] = useState(false)
  const [userEmail, setUserEmail] = useState("")
  const [userName, setUserName] = useState("")
  const [saveError, setSaveError] = useState<string | null>(null)

  // Get questions for the selected path with fallback for removed paths
  const questions = selectedPath ? questionPaths[selectedPath] || [] : []

  // Calculate total steps including welcome, path selection, questions, summary, email registration, and completion
  const totalSteps = selectedPath ? questions.length + 4 : userName ? 2 : 1

  // Check for developer mode via URL parameter on initial load
  useEffect(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search)
      const devPath = urlParams.get("path")
      const devQuestion = urlParams.get("q")

      if (devPath && questionPaths[devPath]) {
        setSelectedPath(devPath)
        setUserName(userName || "Developer")

        if (devQuestion) {
          const questionIndex = Number.parseInt(devQuestion, 10)
          if (!isNaN(questionIndex) && questionIndex >= 0 && questionIndex < questionPaths[devPath].length) {
            setCurrentStep(questionIndex + 2) // +2 for welcome and path selection
          } else {
            setCurrentStep(2) // First question
          }
        } else {
          setCurrentStep(2) // First question
        }
      }
    }
  }, [])

  // Check for devMode parameter and ensure it persists during navigation
  useEffect(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search)
      const devMode = urlParams.get("devMode") === "true"

      // If devMode is enabled via URL, make sure it stays enabled when navigating
      if (devMode) {
        const handleNavigation = () => {
          const currentUrl = new URL(window.location.href)
          if (!currentUrl.searchParams.has("devMode")) {
            currentUrl.searchParams.set("devMode", "true")
            window.history.replaceState({}, "", currentUrl.toString())
          }
        }

        window.addEventListener("popstate", handleNavigation)
        return () => window.removeEventListener("popstate", handleNavigation)
      }
    }
  }, [])

  const handleNameSubmit = (name: string) => {
    setUserName(name)
    setCurrentStep(1) // Move to path selection
  }

  const handlePathSelection = (path: string) => {
    // Only allow valid paths
    if (path === "idea-developers" || path === "idea-explorers") {
      setSelectedPath(path)
      setCurrentStep(2) // Move to first question
    }
  }

  const handleNext = (response: any) => {
    setResponses((prev) => ({
      ...prev,
      [response.questionId]: response.response,
    }))

    // Check if we've completed the last question
    if (currentStep >= questions.length + 1) {
      setShowEmailRegistration(true)
      return
    }

    // Otherwise, just increment the step
    setCurrentStep((prev) => prev + 1)
  }

  const handleBack = () => {
    if (showSummary) {
      setShowSummary(false)
      setShowEmailRegistration(true)
      return
    }

    if (showEmailRegistration) {
      setShowEmailRegistration(false)
      setCurrentStep(questions.length + 1)
      return
    }

    if (currentStep > 2) {
      setCurrentStep((prev) => prev - 1)
    } else if (currentStep === 2) {
      // Go back to path selection
      setSelectedPath(null)
      setCurrentStep(1)
      // Clear responses for the path
      setResponses({})
    } else if (currentStep === 1) {
      // Go back to welcome screen
      setCurrentStep(0)
      setUserName("")
    }
  }

  const handleEdit = (questionIndex: number) => {
    setCurrentStep(questionIndex + 2) // +2 because we have welcome and path selection before questions
    setShowSummary(false)
    setShowEmailRegistration(false)
  }

  const handleSubmitSummary = async () => {
    try {
      // Save final assessment data to Supabase
      const { success, error } = await saveAssessmentResponses(userEmail, {
        ...responses,
        path: selectedPath,
        name: userName,
      })

      if (!success) {
        throw new Error(error || "Failed to save your assessment data")
      }

      // Go directly to completion
      setShowSummary(false)
      setIsComplete(true)
      setSaveError(null)
    } catch (err: any) {
      setSaveError(err.message || "There was an error saving your assessment. Please try again.")
    }
  }

  const handleEmailSubmit = async (email: string): Promise<void> => {
    try {
      // Save assessment data to Supabase
      const { success, error } = await saveAssessmentResponses(email, {
        ...responses,
        path: selectedPath,
        name: userName,
      })

      if (!success) {
        throw new Error(error || "Failed to save your assessment data")
      }

      setUserEmail(email)
      setShowEmailRegistration(false)
      setShowFounderType(true)
      setSaveError(null)
    } catch (err: any) {
      throw new Error(err.message || "Failed to register. Please try again.")
    }
  }

  const handleStartOver = () => {
    setCurrentStep(0)
    setSelectedPath(null)
    setResponses({})
    setIsComplete(false)
    setShowSummary(false)
    setShowEmailRegistration(false)
    setShowFounderType(false)
    setUserEmail("")
    setUserName("")
    setSaveError(null)
  }

  const handleBackFromCompletion = () => {
    setIsComplete(false)
    setShowFounderType(true)
  }

  // Developer navigation handler
  const handleDevNavigation = (path: string, questionIndex: number) => {
    setSelectedPath(path)
    setUserName(userName || "Developer")
    setCurrentStep(questionIndex + 2) // +2 for welcome and path selection

    // Update URL for easy sharing/bookmarking specific questions
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href)
      url.searchParams.set("path", path)
      url.searchParams.set("q", questionIndex.toString())

      // Preserve devMode parameter if it exists
      if (url.searchParams.get("devMode") === "true") {
        url.searchParams.set("devMode", "true")
      }

      window.history.replaceState({}, "", url.toString())
    }
  }

  // Function to generate summary based on responses
  const generateSummary = (responses: Record<string, any>, path: string, name: string): string => {
    // Simple summary generation based on responses
    const pathName = path === "idea-developers" ? "idea development" : "idea exploration"
    const summaryIntro = `Hi ${name || "there"}! Based on your ${pathName} assessment, here's a summary of your responses:`

    const summaryPoints = []

    // Add path-specific insights
    if (path === "idea-developers") {
      // Idea stage
      if (responses["idea-stage"] === "thoughts-possibilities") {
        summaryPoints.push(
          "You're in the early ideation stage. Focus on validating your idea by talking to potential users.",
        )
      } else if (responses["idea-stage"] === "getting-feedback") {
        summaryPoints.push(
          "You're already gathering feedback, which is great! Continue to refine your understanding of the problem.",
        )
      } else if (responses["idea-stage"] === "working-on-test" || responses["idea-stage"] === "something-to-try") {
        summaryPoints.push(
          "You've made significant progress by creating something testable. Focus on gathering user feedback and iterating.",
        )
      }

      // Biggest challenge
      if (responses["biggest-challenge"] === "technical") {
        summaryPoints.push(
          "Consider using no-code tools or finding a technical co-founder to overcome your technical challenges.",
        )
      } else if (responses["biggest-challenge"] === "validation") {
        summaryPoints.push("To validate your idea, try setting up simple landing pages or conducting user interviews.")
      } else if (responses["biggest-challenge"] === "resources") {
        summaryPoints.push("Look into bootstrapping strategies or small grants to overcome resource constraints.")
      } else if (responses["biggest-challenge"] === "time") {
        summaryPoints.push(
          "Try breaking down your project into smaller tasks that can be completed in short time blocks.",
        )
      }
    } else if (path === "idea-explorers") {
      // Personality type insights
      if (responses["personality-type"] && Array.isArray(responses["personality-type"])) {
        if (responses["personality-type"].includes("fresh-perspective-creator")) {
          summaryPoints.push("Your creative approach to problem-solving will help you identify unique opportunities.")
        }
        if (responses["personality-type"].includes("system-optimizer")) {
          summaryPoints.push("Your analytical mindset will help you improve existing systems and processes.")
        }
        if (responses["personality-type"].includes("connection-builder")) {
          summaryPoints.push("Your people skills will be valuable in building communities around your ideas.")
        }
      }

      // Industry interests
      if (responses["industry-interests"] && Array.isArray(responses["industry-interests"])) {
        const industries = responses["industry-interests"]
        if (industries.length > 0) {
          const industryNames = industries
            .map((id) => {
              switch (id) {
                case "creative-entertainment":
                  return "creative and entertainment"
                case "health-wellness":
                  return "health and wellness"
                case "sustainability-impact":
                  return "sustainability and impact"
                case "finance-business-tools":
                  return "finance and business tools"
                case "education-learning":
                  return "education and learning"
                default:
                  return id
              }
            })
            .join(", ")
          summaryPoints.push(`Your interest in ${industryNames} provides fertile ground for idea exploration.`)
        }
      }
    }

    // Add general insights based on common questions
    if (responses["time-commitment"]) {
      if (responses["time-commitment"] === "few-hours") {
        summaryPoints.push("With limited time available, focus on small, achievable milestones to maintain momentum.")
      } else if (responses["time-commitment"] === "full-time") {
        summaryPoints.push("Your full-time commitment puts you in a great position to make rapid progress.")
      }
    }

    // Combine all points into a summary
    return `${summaryIntro}\n\n${summaryPoints.map((point) => `• ${point}`).join("\n\n")}\n\nKeep up the great work!`
  }

  // Welcome screen
  if (currentStep === 0 && !userName) {
    return (
      <AssessmentLayout currentStep={0} totalSteps={1} showProgress={false}>
        <WelcomeScreen onNext={handleNameSubmit} />
        <DevNavigation paths={questionPaths} onNavigate={handleDevNavigation} />
      </AssessmentLayout>
    )
  }

  // Path selection screen
  if (currentStep === 1 && !selectedPath) {
    return (
      <AssessmentLayout currentStep={1} totalSteps={2} showProgress={false}>
        <PathSelection onSelectPath={handlePathSelection} userName={userName} />
        <DevNavigation paths={questionPaths} onNavigate={handleDevNavigation} />
      </AssessmentLayout>
    )
  }

  // Founder Type Summary screen
  if (showFounderType) {
    const founderType = analyzeFounderType(responses, selectedPath || "")

    return (
      <AssessmentLayout currentStep={totalSteps - 1} totalSteps={totalSteps - 1} showProgress={false}>
        <FounderTypeSummary
          userName={userName}
          founderType={founderType}
          onContinue={() => {
            setShowFounderType(false)
            setShowSummary(true)
          }}
        />
        <DevNavigation paths={questionPaths} onNavigate={handleDevNavigation} />
      </AssessmentLayout>
    )
  }

  // Completion screen
  if (isComplete) {
    const summary = generateSummary(responses, selectedPath || "", userName)

    return (
      <AssessmentLayout currentStep={totalSteps - 2} totalSteps={totalSteps - 2}>
        <CompletionCard
          userEmail={userEmail}
          selectedPath={selectedPath || ""}
          onStartOver={handleStartOver}
          onBack={handleBackFromCompletion}
          userName={userName}
          responses={responses} // Add this line
        />
        <DevNavigation paths={questionPaths} onNavigate={handleDevNavigation} />
      </AssessmentLayout>
    )
  }

  // Summary view
  if (showSummary) {
    return (
      <AssessmentLayout currentStep={questions.length} totalSteps={totalSteps - 2}>
        <ResponseSummary
          responses={responses}
          questions={questions}
          onSubmit={handleSubmitSummary}
          onEdit={handleEdit}
          userEmail={userEmail}
          saveError={saveError}
          selectedPath={selectedPath || ""}
        />
        <DevNavigation paths={questionPaths} onNavigate={handleDevNavigation} />
      </AssessmentLayout>
    )
  }

  // Email registration view
  if (showEmailRegistration) {
    return (
      <AssessmentLayout currentStep={questions.length} totalSteps={totalSteps - 2}>
        <EmailRegistration onSubmit={handleEmailSubmit} onBack={handleBack} />
        <DevNavigation paths={questionPaths} onNavigate={handleDevNavigation} />
      </AssessmentLayout>
    )
  }

  // Assessment questions
  const questionIndex = currentStep - 2 // -2 because we have welcome and path selection before questions
  if (questionIndex >= questions.length) {
    // If we've gone beyond the questions array, show email registration
    if (!showEmailRegistration) {
      setShowEmailRegistration(true)
    }
    return null
  }

  const currentQuestion = questions[questionIndex]

  // Handle case where questions array is empty (removed path)
  if (!currentQuestion) {
    // Redirect back to path selection
    setSelectedPath(null)
    setCurrentStep(1)
    return null
  }

  return (
    <AssessmentLayout currentStep={currentStep - 1} totalSteps={totalSteps - 2}>
      <QuestionCard
        key={currentQuestion.id}
        id={currentQuestion.id}
        title={currentQuestion.title}
        description={currentQuestion.description}
        type={currentQuestion.type}
        options={currentQuestion.options}
        sliderProps={currentQuestion.sliderProps}
        onNext={handleNext}
        onBack={handleBack}
        showBack={currentStep > 2}
        initialValue={responses[currentQuestion.id]}
        isFirstQuestion={currentStep === 2}
        onBackToIntro={() => {
          setSelectedPath(null)
          setCurrentStep(1)
        }}
        required={currentQuestion.required}
        conditionalField={currentQuestion.conditionalField}
        conditionalInput={currentQuestion.conditionalInput}
        insights={currentQuestion.insights}
      />
      <DevNavigation paths={questionPaths} onNavigate={handleDevNavigation} />
    </AssessmentLayout>
  )
}
