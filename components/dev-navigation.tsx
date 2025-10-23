"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ChevronDown, ChevronUp } from "lucide-react"

interface DevNavigationProps {
  paths: Record<string, any[]>
  onNavigate: (path: string, questionIndex: number) => void
}

export function DevNavigation({ paths, onNavigate }: DevNavigationProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedPath, setSelectedPath] = useState<string | null>(null)
  const [isDevMode, setIsDevMode] = useState(() => {
    // Check if we're in development mode
    if (process.env.NODE_ENV === "development") {
      return true
    }

    // Check for dev mode parameter in URL (for preview deployments)
    if (typeof window !== "undefined") {
      return window.location.search.includes("devMode=true")
    }

    return false
  })

  // Only show in development mode or when devMode parameter is present
  if (!isDevMode) {
    return null
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="bg-white shadow-md border-gray-300"
      >
        {isOpen ? (
          <>
            <ChevronDown className="h-4 w-4 mr-1" />
            Hide Dev Nav
          </>
        ) : (
          <>
            <ChevronUp className="h-4 w-4 mr-1" />
            Dev Nav
          </>
        )}
      </Button>

      {isOpen && (
        <Card className="p-4 mt-2 w-80 max-h-96 overflow-auto shadow-lg">
          <h3 className="font-medium mb-2">Developer Navigation</h3>
          <div className="space-y-2">
            {Object.keys(paths).map((path) => (
              <div key={path} className="space-y-1">
                <Button
                  variant="subtle"
                  size="sm"
                  className="w-full justify-start text-left"
                  onClick={() => setSelectedPath(selectedPath === path ? null : path)}
                >
                  {path}
                  {selectedPath === path ? (
                    <ChevronUp className="h-3 w-3 ml-1" />
                  ) : (
                    <ChevronDown className="h-3 w-3 ml-1" />
                  )}
                </Button>

                {selectedPath === path && (
                  <div className="pl-4 space-y-1">
                    {paths[path].map((question, index) => (
                      <Button
                        key={question.id}
                        variant="ghost"
                        size="sm"
                        className="w-full justify-start text-left text-xs"
                        onClick={() => onNavigate(path, index)}
                      >
                        {index + 1}.{" "}
                        {question.title.length > 25 ? question.title.substring(0, 25) + "..." : question.title}
                      </Button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="mt-3 pt-2 border-t text-xs text-gray-500">
            This navigation is only visible in development mode
          </div>
        </Card>
      )}
    </div>
  )
}
