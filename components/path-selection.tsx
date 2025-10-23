"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LightbulbIcon, CompassIcon } from "lucide-react"

interface PathSelectionProps {
  onSelectPath: (path: string) => void
  userName?: string
}

export function PathSelection({ onSelectPath, userName }: PathSelectionProps) {
  const paths = [
    {
      id: "idea-developers",
      title: "I have an idea and need help building it",
      description: "Get guidance on validation, Idea development, and next steps",
      icon: LightbulbIcon,
    },
    {
      id: "idea-explorers",
      title: "I'm exploring potential ideas",
      description: "Discover areas that match your skills and interests",
      icon: CompassIcon,
    },
  ]

  // Create personalized title
  const getTitle = () => {
    if (userName) {
      return `Hey ${userName}! What brings you to Yenko?`
    }
    return "What brings you to Yenko?"
  }

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-lg border-green-shadow/30 overflow-hidden">
      <CardHeader className="bg-dark-turquoise text-white rounded-t-xl">
        <CardTitle className="text-2xl">{getTitle()}</CardTitle>
      </CardHeader>
      <CardContent className="pt-6 space-y-4">
        {paths.map((path) => (
          <div
            key={path.id}
            className="p-4 border rounded-lg cursor-pointer hover:bg-green-shadow/10 transition-colors flex items-start"
            onClick={() => onSelectPath(path.id)}
          >
            <div className="mr-4 mt-1">
              <path.icon className="h-6 w-6 text-blue-yenko" />
            </div>
            <div>
              <h3 className="font-medium text-lg text-dark-turquoise">{path.title}</h3>
              <p className="text-muted-foreground">{path.description}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
