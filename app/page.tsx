"use client"
import { redirect } from "next/navigation"

// Sample questions for the assessment
const questions = [
  {
    id: "idea-clarity",
    title: "Where are you in your creative journey?",
    type: "single" as const,
    options: [
      { id: "exploring", label: "Just exploring interesting areas" },
      { id: "concept", label: "Have a general concept but details are fuzzy" },
      { id: "clear-idea", label: "Clear idea but unsure how to execute" },
      { id: "implementation", label: "Working on implementation but facing challenges" },
      { id: "other", label: "Other" },
    ],
  },
  {
    id: "skills",
    title: "Which of these skills do you already feel confident in?",
    description: "Select all that apply",
    type: "multiple" as const,
    options: [
      { id: "design", label: "Design/Creative work" },
      { id: "technical", label: "Technical development" },
      { id: "marketing", label: "Marketing/Communication" },
      { id: "business", label: "Business strategy" },
      { id: "project", label: "Project management" },
      { id: "other", label: "Other" },
    ],
  },
  {
    id: "confidence-level",
    title: "How confident are you in your ability to execute your idea?",
    description: "Drag the slider to indicate your confidence level",
    type: "slider" as const,
    sliderProps: {
      min: 1,
      max: 10,
      step: 1,
      defaultValue: 5,
      labels: ["Not confident", "Somewhat confident", "Very confident"],
      valueSuffix: "/10",
    },
  },
  {
    id: "priorities",
    title: "What matters most to you about your idea right now? Rank these in order of importance",
    description: "Drag and drop to reorder",
    type: "ranking" as const,
    options: [
      { id: "speed", label: "Keeping Costs Low While Exploring Ideas" },
      { id: "quality", label: "Making sure what I build offers real value" },
      { id: "cost", label: "Building something that could grow bigger over time" },
      { id: "feedback", label: "User feedback and iteration" },
      { id: "scalability", label: "Helping me build valuable skills whilst occupying my time" },
    ],
  },
  {
    id: "time-commitment",
    title: "How much time can you realistically dedicate to your project weekly?",
    type: "single" as const,
    options: [
      { id: "few-hours", label: "Just a few hours on weekends" },
      { id: "5-10", label: "5-10 hours spread throughout the week" },
      { id: "10-20", label: "10-20 hours (part-time focus)" },
      { id: "20-plus", label: "20+ hours (significant commitment)" },
      { id: "other", label: "Other" },
    ],
  },
  {
    id: "resource access",
    title: "What resources do you already have access to?",
    description: "Select all that apply",
    type: "multiple" as const,
    options: [
      { id: "personal", label: "Some personal savings I could use" },
      { id: "family/peers", label: "Friends or family who could help" },
      { id: "time", label: "Free time to work on this" },
      { id: "network", label: "Connections in this industry" },
      { id: "skills", label: "Specific skills or equipment" },
      { id: "other", label: "Other" },
    ],
  },
  {
    id: "motivation",
    title: "What are your motivations for pursuing this idea?",
    description: "Select all that apply",
    type: "multiple" as const,
    options: [
      { id: "build", label: "Building something people love" },
      { id: "financial", label: "Financial independence" },
      { id: "learning", label: "Learning new skills" },
      { id: "problem", label: "Solving a problem I care about" },
      { id: "other", label: "Other" },
    ],
  },
  {
    id: "learning-style",
    title: "How do you prefer to learn new skills?",
    description: "Select all that apply",
    type: "multiple" as const,
    options: [
      { id: "video", label: "Video tutorials" },
      { id: "reading", label: "Reading articles/books" },
      { id: "interactive", label: "Interactive exercises" },
      { id: "mentors", label: "Learning from mentors" },
      { id: "trial", label: "Trial and error" },
      { id: "other", label: "Other" },
    ],
  },
]

export default function Home() {
  redirect("/assessment")
}
