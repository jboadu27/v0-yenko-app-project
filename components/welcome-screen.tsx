"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface WelcomeScreenProps {
  onNext: (name: string) => void
}

export function WelcomeScreen({ onNext }: WelcomeScreenProps) {
  const [name, setName] = useState("")

  const handleNext = () => {
    if (name.trim()) {
      onNext(name.trim())
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && name.trim()) {
      handleNext()
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-lg border-green-shadow/30 overflow-hidden">
      <CardHeader className="bg-dark-turquoise text-white rounded-t-xl text-center py-8">
        <CardTitle className="text-2xl mb-2">Welcome to Yenko App</CardTitle>
        <p className="text-white/90 text-lg">Where we help you bring your ideas into reality!</p>
      </CardHeader>

      <CardContent className="pt-8 pb-6">
        <div className="space-y-6">
          <div className="text-center">
            <h3 className="text-lg font-medium text-dark-turquoise mb-2">Let's get started!</h3>
            <p className="text-muted-foreground">To personalise your experience, could you share your name?</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm font-medium">
              Your Name
            </Label>
            <Input
              id="name"
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyPress={handleKeyPress}
              className="text-lg py-3"
              autoFocus
            />
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex justify-end pt-2 pb-6">
        <Button onClick={handleNext} disabled={!name.trim()} className="bg-blue-yenko hover:bg-blue-yenko/90 px-8">
          Start Assessment
        </Button>
      </CardFooter>
    </Card>
  )
}
