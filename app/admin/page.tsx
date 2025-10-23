import { getAllAssessmentResponses } from "@/utils/supabase"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { formatDate } from "@/utils/format-date"

export const dynamic = "force-dynamic"

export default async function AdminPage() {
  const { data: responses, error } = await getAllAssessmentResponses()

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Assessment Responses</CardTitle>
          <CardDescription>View all assessment responses submitted by users</CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
              Error loading responses: {error.message}
            </div>
          )}

          {!responses || responses.length === 0 ? (
            <div className="text-center py-6 text-gray-500">No assessment responses found</div>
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
        </CardContent>
      </Card>
    </div>
  )
}
