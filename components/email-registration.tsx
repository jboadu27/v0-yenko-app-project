"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { MailOpenIcon as EnvelopeOpen, Loader2 } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface EmailRegistrationProps {
  onSubmit: (email: string) => Promise<void>
  onBack: () => void
}

export function EmailRegistration({ onSubmit, onBack }: EmailRegistrationProps) {
  const [email, setEmail] = useState("")
  const [isValid, setIsValid] = useState(true)
  const [agreeToTerms, setAgreeToTerms] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!validateEmail(email)) {
      setIsValid(false)
      return
    }

    setIsValid(true)
    setIsSubmitting(true)

    try {
      await onSubmit(email)
    } catch (err: any) {
      setError(err.message || "Failed to register. Please try again.")
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-lg border-green-shadow/30 overflow-hidden">
      <CardHeader className="text-center bg-dark-turquoise text-white rounded-t-xl">
        <div className="mx-auto mb-4 w-12 h-12 flex items-center justify-center rounded-full bg-blue-yenko/10">
          <EnvelopeOpen className="h-6 w-6 text-blue-yenko" />
        </div>
        <CardTitle className="text-2xl">Share Your Email To View Your Creative Founder Summary🚀</CardTitle>
        <CardDescription className="text-lg mt-2 text-white/90">
          Enter your email to see the suggested creative ventures
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="pt-6 px-6">
          <div className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={!isValid ? "border-red-500" : ""}
                required
              />
              {!isValid && <p className="text-sm text-red-500">Please enter a valid email address</p>}
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="terms"
                checked={agreeToTerms}
                onCheckedChange={(checked) => setAgreeToTerms(checked as boolean)}
                required
              />
              <Label htmlFor="terms" className="text-sm text-muted-foreground">
                I agree to receive emails about my assessment results and personalised recommendations
              </Label>
            </div>

            <div className="pt-2">
              <p className="text-sm text-muted-foreground">
                We'll use your email to send you your personalised roadmap and occasional updates. You can unsubscribe
                at any time.
              </p>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between pt-2 pb-6">
          <Button type="button" variant="outline" onClick={onBack} disabled={isSubmitting}>
            Back
          </Button>
          <Button
            type="submit"
            className="bg-blue-yenko hover:bg-blue-yenko/90"
            disabled={!email || !agreeToTerms || isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Registering...
              </>
            ) : (
              "Register & View Results"
            )}
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}
