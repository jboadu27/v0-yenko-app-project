"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { CheckCircle, Sparkles, ArrowRight } from 'lucide-react'
import { analyzeFounderType } from "@/utils/founder-type-analyzer"

interface CompletionCardProps {
  userEmail: string
  selectedPath: string
  onStartOver: () => void
  onBack: () => void
  userName?: string
  summary?: string
  responses?: Record<string, any> // Add responses to show founder type
}

export function CompletionCard({ 
  userEmail, 
  selectedPath, 
  onStartOver, 
  onBack, 
  userName, 
  responses = {} 
}: CompletionCardProps) {
  const greeting = userName ? `${userName}` : "there"
  const founderType = analyzeFounderType(responses, selectedPath)

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6">
      {/* Main Thank You Card */}
      <Card className="shadow-lg border-green-shadow/30 overflow-hidden">
        <CardHeader className="text-center bg-dark-turquoise text-white rounded-t-xl py-8">
          <div className="mx-auto mb-4 w-16 h-16 flex items-center justify-center rounded-full bg-white">
            <CheckCircle className="h-10 w-10 text-blue-yenko" />
          </div>
          <CardTitle className="text-3xl mb-2">
            Thank you, {greeting}! 🎉
          </CardTitle>
          <CardDescription className="text-lg text-white/90">
            You've completed the Yenko Creative Founder Assessment
          </CardDescription>
        </CardHeader>
        
        <CardContent className="pt-8 px-8">
          {/* Founder Type Result */}
          <div className="bg-gradient-to-r from-blue-50 to-green-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-semibold text-dark-turquoise mb-2">Your Creative Founder Type</h3>
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-12 h-12 rounded-full bg-blue-yenko/10 flex items-center justify-center">
                <Sparkles className="h-6 w-6 text-blue-yenko" />
              </div>
              <div>
                <h4 className="text-lg font-medium text-dark-turquoise">{founderType.title}</h4>
                <p className="text-gray-600 text-sm">Based on your responses</p>
              </div>
            </div>
            <p className="text-gray-700">{founderType.description}</p>
          </div>

          {/* Thank you message */}
          <div className="text-center mb-6">
            <p className="text-gray-700 text-lg mb-2">
              Your insights help us understand how creative minds work and what support they need most.
            </p>
            <p className="text-gray-600">
              We've saved your responses and founder type for when our full platform launches.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Coming Soon Card */}
      <Card className="border-blue-100 shadow-md">
        <CardContent className="p-6">
          <div className="text-center">
            <div className="mx-auto mb-4 w-12 h-12 flex items-center justify-center rounded-full bg-blue-50">
              <ArrowRight className="h-6 w-6 text-blue-yenko" />
            </div>
            <h3 className="text-xl font-semibold text-dark-turquoise mb-3">Coming Soon in V2 🚀</h3>
            <p className="text-gray-700 mb-4">
              We're building something special based on assessments like yours:
            </p>
            <ul className="text-left space-y-2 mb-6 max-w-md mx-auto">
              <li className="flex items-start">
                <span className="inline-block w-2 h-2 rounded-full bg-blue-yenko mr-3 mt-2 flex-shrink-0"></span>
                <span>Personalised roadmaps tailored to your founder type</span>
              </li>
              <li className="flex items-start">
                <span className="inline-block w-2 h-2 rounded-full bg-blue-yenko mr-3 mt-2 flex-shrink-0"></span>
                <span>Curated resources and tools for your creative journey</span>
              </li>
              <li className="flex items-start">
                <span className="inline-block w-2 h-2 rounded-full bg-blue-yenko mr-3 mt-2 flex-shrink-0"></span>
                <span>Community connections with like-minded creators</span>
              </li>
              <li className="flex items-start">
                <span className="inline-block w-2 h-2 rounded-full bg-blue-yenko mr-3 mt-2 flex-shrink-0"></span>
                <span>Step-by-step guidance from idea to execution</span>
              </li>
            </ul>
            <p className="text-blue-yenko font-medium">
              Stay tuned for your personalised creative roadmap! 🗺️
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-center space-x-4">
        <Button variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button variant="outline" onClick={onStartOver}>
          Take Assessment Again
        </Button>
      </div>
    </div>
  )
}
