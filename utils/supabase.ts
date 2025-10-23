import { createClient } from "@supabase/supabase-js"

// Type definitions for our database tables
export type AssessmentResponse = {
  id: string
  email: string
  created_at: string
  responses: Record<string, any>
}

// Create a single supabase client for the entire app
export const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)

// Function to get all assessment responses
export async function getAllAssessmentResponses(): Promise<{ data: AssessmentResponse[] | null; error: any }> {
  const { data, error } = await supabase
    .from("assessment_responses")
    .select("*")
    .order("created_at", { ascending: false })

  return { data, error }
}

// Function to get assessment responses by email
export async function getAssessmentResponsesByEmail(
  email: string,
): Promise<{ data: AssessmentResponse[] | null; error: any }> {
  const { data, error } = await supabase
    .from("assessment_responses")
    .select("*")
    .eq("email", email)
    .order("created_at", { ascending: false })

  return { data, error }
}

// Function to get a single assessment response by ID
export async function getAssessmentResponseById(id: string): Promise<{ data: AssessmentResponse | null; error: any }> {
  const { data, error } = await supabase.from("assessment_responses").select("*").eq("id", id).single()

  return { data, error }
}

// Function to save assessment responses
export async function saveAssessmentResponses(
  email: string,
  responses: Record<string, any>,
): Promise<{ success: boolean; error: any }> {
  const { error } = await supabase.from("assessment_responses").insert([{ email, responses }])

  if (error) {
    console.error("Error saving assessment responses:", error)
    return { success: false, error: error.message }
  }

  return { success: true, error: null }
}
