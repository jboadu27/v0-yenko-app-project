import type React from "react"
import { getAssessmentResponseById } from "@/utils/supabase"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { formatDate } from "@/utils/format-date"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export const dynamic = "force-dynamic"

export default async function ResponseDetailPage({ params }: { params: { id: string } }) {
  const { data: response, error } = await getAssessmentResponseById(params.id)

  if (error) {
    return (
      <div className="space-y-6">
        <Card>
          <CardContent className="pt-6">
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
              Error loading response: {error.message}
            </div>
            <div className="mt-4">
              <Link href="/admin">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to All Responses
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!response) {
    return (
      <div className="space-y-6">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-6 text-gray-500">Response not found</div>
            <div className="mt-4">
              <Link href="/admin">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to All Responses
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center mb-6">
        <Link href="/admin">
          <Button variant="outline" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to All Responses
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Assessment Response Details</CardTitle>
          <CardDescription>
            Submitted by {response.email} on {formatDate(response.created_at)}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {Object.entries(response.responses).map(([questionId, answer]) => (
              <div key={questionId} className="border-b pb-4 last:border-b-0">
                <h3 className="font-medium text-dark-turquoise mb-2">{questionId}</h3>
                <div className="bg-gray-50 p-3 rounded">{renderResponseValue(answer)}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function renderResponseValue(value: any): React.ReactNode {
  if (value === null || value === undefined) {
    return <span className="text-gray-400">No response</span>
  }

  if (typeof value === "string") {
    return <span>{value}</span>
  }

  if (typeof value === "number") {
    return <span>{value}</span>
  }

  if (typeof value === "boolean") {
    return <span>{value ? "Yes" : "No"}</span>
  }

  if (Array.isArray(value)) {
    return (
      <ul className="list-disc pl-5 space-y-1">
        {value.map((item, index) => (
          <li key={index}>{renderResponseValue(item)}</li>
        ))}
      </ul>
    )
  }

  if (typeof value === "object") {
    if (value.selection && value.otherText) {
      return (
        <div>
          <div>Selection: {value.selection}</div>
          <div>Other text: {value.otherText}</div>
        </div>
      )
    }

    if (value.selections && Array.isArray(value.selections)) {
      return (
        <div>
          <div>Selections:</div>
          <ul className="list-disc pl-5 space-y-1">
            {value.selections.map((item: any, index: number) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
          {value.otherText && <div>Other text: {value.otherText}</div>}
        </div>
      )
    }

    return <pre className="text-xs bg-gray-100 p-2 rounded overflow-x-auto">{JSON.stringify(value, null, 2)}</pre>
  }

  return <span>{String(value)}</span>
}
