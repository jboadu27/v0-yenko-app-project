import { getAllAssessmentResponses } from "@/utils/supabase"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export const dynamic = "force-dynamic"

export default async function AnalyticsPage() {
  const { data: responses, error } = await getAllAssessmentResponses()

  // Calculate some basic analytics
  const totalResponses = responses?.length || 0
  const uniqueEmails = new Set(responses?.map((r) => r.email)).size

  // Get the most recent response date
  const mostRecentDate =
    responses && responses.length > 0 ? new Date(responses[0].created_at).toLocaleDateString() : "N/A"

  // Count responses by day
  const responsesByDay: Record<string, number> = {}

  responses?.forEach((response) => {
    const date = new Date(response.created_at).toLocaleDateString()
    responsesByDay[date] = (responsesByDay[date] || 0) + 1
  })

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Responses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalResponses}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Unique Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{uniqueEmails}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Most Recent Response</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mostRecentDate}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Responses by Day</CardTitle>
          <CardDescription>Number of assessment responses received per day</CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
              Error loading analytics: {error.message}
            </div>
          )}

          {!responses || responses.length === 0 ? (
            <div className="text-center py-6 text-gray-500">No data available</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b">
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Responses
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {Object.entries(responsesByDay)
                    .sort((a, b) => new Date(b[0]).getTime() - new Date(a[0]).getTime())
                    .map(([date, count]) => (
                      <tr key={date} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm">{date}</td>
                        <td className="px-4 py-3 text-sm">{count}</td>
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
