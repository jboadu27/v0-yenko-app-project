"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { getAssessmentResponsesByEmail } from "@/utils/supabase"
import Link from "next/link"
import { formatDate } from "@/utils/format-date"
import { Search, Loader2 } from "lucide-react"

export default function SearchPage() {
  const [email, setEmail] = useState("")
  const [responses, setResponses] = useState<any[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email.trim()) {
      setError("Please enter an email address")
      return
    }

    setIsLoading(true)
    setError(null)
    setHasSearched(true)

    try {
      const { data, error } = await getAssessmentResponsesByEmail(email)

      if (error) {
        throw new Error(error.message)
      }

      setResponses(data)
    } catch (err: any) {
      setError(err.message || "An error occurred while searching")
      setResponses(null)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Search Responses by Email</CardTitle>
          <CardDescription>Find all assessment responses submitted by a specific email address</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email Address</Label>
              <div className="flex gap-2">
                <Input
                  id="email"
                  type="email"
                  placeholder="user@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1"
                />
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Searching...
                    </>
                  ) : (
                    <>
                      <Search className="mr-2 h-4 w-4" />
                      Search
                    </>
                  )}
                </Button>
              </div>
            </div>
          </form>

          {error && <div className="mt-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">{error}</div>}

          {hasSearched && !isLoading && (
            <div className="mt-6">
              <h3 className="text-lg font-medium mb-4">Search Results</h3>

              {!responses || responses.length === 0 ? (
                <div className="text-center py-6 text-gray-500 bg-gray-50 rounded">
                  No responses found for this email address
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-gray-50 border-b">
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Email
                        </th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date
                        </th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Questions Answered
                        </th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {responses.map((response) => (
                        <tr key={response.id} className="hover:bg-gray-50">
                          <td className="px-4 py-3 text-sm">{response.email}</td>
                          <td className="px-4 py-3 text-sm">{formatDate(response.created_at)}</td>
                          <td className="px-4 py-3 text-sm">{Object.keys(response.responses).length}</td>
                          <td className="px-4 py-3 text-sm">
                            <Link href={`/admin/responses/${response.id}`} className="text-blue-yenko hover:underline">
                              View Details
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
