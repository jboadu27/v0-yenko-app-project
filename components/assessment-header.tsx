import Image from "next/image"

interface AssessmentHeaderProps {
  currentStep: number
  totalSteps: number
  showProgress?: boolean
}

export function AssessmentHeader({ currentStep, totalSteps, showProgress = true }: AssessmentHeaderProps) {
  const progress = (currentStep / totalSteps) * 100

  return (
    <header className="w-full py-4 px-6 flex flex-col items-center border-b bg-white">
      <div className="flex items-center justify-center mb-4">
        <Image src="/images/yenko-logo.png" alt="Yenko Logo" width={120} height={80} className="h-auto" />
      </div>
      {showProgress && (
        <div className="w-full max-w-md">
          <div className="flex justify-between text-sm mb-1">
            <span className="text-dark-turquoise font-medium">Assessment Progress</span>
            <span className="text-dark-turquoise font-medium">
              {currentStep} of {totalSteps}
            </span>
          </div>
          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-yenko rounded-full transition-all duration-300 ease-in-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      )}
    </header>
  )
}
