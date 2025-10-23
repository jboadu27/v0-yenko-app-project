import type { ReactNode } from "react"
import { AssessmentHeader } from "./assessment-header"

interface AssessmentLayoutProps {
  children: ReactNode
  currentStep: number
  totalSteps: number
  showProgress?: boolean
}

export function AssessmentLayout({ children, currentStep, totalSteps, showProgress = true }: AssessmentLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <AssessmentHeader currentStep={currentStep} totalSteps={totalSteps} showProgress={showProgress} />
      <main className="flex-1 flex items-center justify-center p-6">{children}</main>
      <footer className="py-4 px-6 text-center text-sm text-muted-foreground border-t">
        <p>© {new Date().getFullYear()} Yenko. All rights reserved.</p>
      </footer>
    </div>
  )
}
