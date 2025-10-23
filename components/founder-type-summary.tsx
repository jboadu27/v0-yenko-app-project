"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

interface FounderTypeSummaryProps {
  userName: string
  founderType: {
    title: string
    description: string
    strengths: string[]
    iconUrl: string
  }
  onContinue: () => void
}

export function FounderTypeSummary({ userName, founderType, onContinue }: FounderTypeSummaryProps) {
  const [isReady, setIsReady] = useState(false)

  // Simulate AI generating the content
  useState(() => {
    const timer = setTimeout(() => {
      setIsReady(true)
    }, 1000)
    return () => clearTimeout(timer)
  })

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Header with personalized greeting */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-dark-turquoise mb-2">
          {userName ? `${userName}, ` : ""}Here's Your Creative Founder Type Summary!🚀
        </h1>
        <p className="text-gray-600">Based on your responses, we've identified your unique creative founder profile</p>
      </div>

      {/* Main content card with founder type */}
      <Card className="overflow-hidden border-green-shadow/30 shadow-lg mb-8">
        <div className="bg-gradient-to-r from-blue-50 to-green-50 p-8 relative overflow-hidden">
          {!isReady ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-16 h-16 border-4 border-blue-yenko border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-gray-600">Analyzing your responses...</p>
            </div>
          ) : (
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
              <div className="w-32 h-32 rounded-full bg-white shadow-md flex items-center justify-center flex-shrink-0">
                <Image
                  src={founderType.iconUrl || "/placeholder.svg"}
                  alt={founderType.title}
                  width={80}
                  height={80}
                  className="h-16 w-16 object-contain"
                />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-dark-turquoise mb-3">{founderType.title}</h2>
                <p className="text-gray-700 mb-6">{founderType.description}</p>
                <h3 className="font-medium text-blue-yenko mb-2">Your Key Strengths:</h3>
                <ul className="space-y-2">
                  {founderType.strengths.map((strength, index) => (
                    <li key={index} className="flex items-start">
                      <span className="inline-block w-5 h-5 rounded-full bg-green-shadow/50 mr-2 flex-shrink-0 mt-0.5"></span>
                      <span>{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Roadmap teaser card */}
      <Card className="border-blue-100 shadow-md mb-8">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-medium text-dark-turquoise mb-1">Your Personalised Roadmap</h3>
              <p className="text-gray-600">
                We've created a step-by-step guide to help you move forward with your creative venture
              </p>
            </div>
            <div className="bg-blue-50 p-3 rounded-full">
              <ArrowRight className="h-6 w-6 text-blue-yenko" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Continue button */}
      <div className="flex justify-center">
        <Button
          onClick={onContinue}
          className="bg-blue-yenko hover:bg-blue-yenko/90 px-8 py-6 text-lg"
          disabled={!isReady}
        >
          View Full Results
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </div>
  )
}
