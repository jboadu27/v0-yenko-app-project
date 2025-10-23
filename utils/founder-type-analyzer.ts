// Types of creative founders
export interface FounderType {
  id: string
  title: string
  description: string
  strengths: string[]
  iconUrl: string
}

// Define the founder types
const founderTypes: Record<string, FounderType> = {
  visionary_explorer: {
    id: "visionary_explorer",
    title: "Visionary Explorer",
    description:
      "You're a big-picture thinker who sees possibilities where others don't. You're driven by curiosity and have a natural ability to spot emerging trends and opportunities.",
    strengths: [
      "Identifying innovative opportunities before they become obvious",
      "Connecting seemingly unrelated concepts into new ideas",
      "Inspiring others with your vision and enthusiasm",
      "Adapting quickly to changing circumstances",
    ],
    iconUrl: "/images/yenko-icon.png", // Using the existing icon as placeholder
  },
  systematic_builder: {
    id: "systematic_builder",
    title: "Systematic Builder",
    description:
      "You're methodical and structured in your approach to creating. You excel at breaking down complex problems into manageable steps and building reliable solutions.",
    strengths: [
      "Creating scalable systems and processes",
      "Turning abstract ideas into concrete plans",
      "Maintaining focus on long-term objectives",
      "Finding practical solutions to complex challenges",
    ],
    iconUrl: "/images/yenko-icon.png",
  },
  community_connector: {
    id: "community_connector",
    title: "Community Connector",
    description:
      "You have a natural talent for bringing people together around ideas. You understand what motivates others and how to build meaningful relationships that drive projects forward.",
    strengths: [
      "Building engaged communities around your ventures",
      "Understanding user needs and pain points intuitively",
      "Creating authentic connections with stakeholders",
      "Gathering valuable feedback to improve your ideas",
    ],
    iconUrl: "/images/yenko-icon.png",
  },
  analytical_innovator: {
    id: "analytical_innovator",
    title: "Analytical Innovator",
    description:
      "You combine creative thinking with data-driven decision making. You're skilled at analyzing information to uncover insights that lead to innovative solutions.",
    strengths: [
      "Making informed decisions based on evidence and analysis",
      "Identifying patterns and opportunities in complex data",
      "Testing and validating ideas methodically",
      "Optimizing processes and solutions for better results",
    ],
    iconUrl: "/images/yenko-icon.png",
  },
  creative_problem_solver: {
    id: "creative_problem_solver",
    title: "Creative Problem Solver",
    description:
      "You have a knack for finding unconventional solutions to challenging problems. You're resourceful and adaptable, with a hands-on approach to creating.",
    strengths: [
      "Developing innovative solutions with limited resources",
      "Approaching problems from multiple perspectives",
      "Rapidly prototyping and iterating on ideas",
      "Turning constraints into creative opportunities",
    ],
    iconUrl: "/images/yenko-icon.png",
  },
}

// Analyze responses to determine founder type
export function analyzeFounderType(responses: Record<string, any>, path: string): FounderType {
  // Initialize scores for each founder type
  const scores: Record<string, number> = {
    visionary_explorer: 0,
    systematic_builder: 0,
    community_connector: 0,
    analytical_innovator: 0,
    creative_problem_solver: 0,
  }

  // Analyze responses for idea developers path
  if (path === "idea-developers") {
    // Analyze motivation driver
    if (responses["motivation-driver"] === "solve-problem") {
      scores.creative_problem_solver += 2
    } else if (responses["motivation-driver"] === "impact-others") {
      scores.community_connector += 2
    } else if (responses["motivation-driver"] === "creative-expression") {
      scores.visionary_explorer += 2
    }

    // Analyze learning style
    if (responses["learning-style"] === "dive-deep") {
      scores.analytical_innovator += 1
    } else if (responses["learning-style"] === "learn-by-doing") {
      scores.creative_problem_solver += 1
    } else if (responses["learning-style"] === "structured-courses") {
      scores.systematic_builder += 1
    } else if (responses["learning-style"] === "community-learning") {
      scores.community_connector += 1
    }

    // Analyze biggest challenge
    if (responses["biggest-challenge"] === "validation") {
      scores.analytical_innovator += 1
    } else if (responses["biggest-challenge"] === "technical") {
      scores.systematic_builder += 1
    }
  }

  // Analyze responses for idea explorers path
  else if (path === "idea-explorers") {
    // Analyze personality type
    if (responses["personality-type"] && Array.isArray(responses["personality-type"])) {
      if (responses["personality-type"].includes("fresh-perspective-creator")) {
        scores.visionary_explorer += 2
      }
      if (responses["personality-type"].includes("system-optimizer")) {
        scores.systematic_builder += 2
      }
      if (responses["personality-type"].includes("connection-builder")) {
        scores.community_connector += 2
      }
      if (responses["personality-type"].includes("opportunity-spotter")) {
        scores.visionary_explorer += 1
        scores.analytical_innovator += 1
      }
      if (responses["personality-type"].includes("hands-on-explorer")) {
        scores.creative_problem_solver += 2
      }
    }

    // Analyze exploration approach
    if (responses["exploration-approach"] && Array.isArray(responses["exploration-approach"])) {
      if (responses["exploration-approach"].includes("research")) {
        scores.analytical_innovator += 1
      }
      if (responses["exploration-approach"].includes("talking")) {
        scores.community_connector += 1
      }
      if (responses["exploration-approach"].includes("experimenting")) {
        scores.creative_problem_solver += 1
      }
    }

    // Analyze success definition
    if (responses["success-definition"] && Array.isArray(responses["success-definition"])) {
      if (responses["success-definition"].includes("solving-problems")) {
        scores.creative_problem_solver += 1
      }
      if (responses["success-definition"].includes("connecting-people")) {
        scores.community_connector += 1
      }
    }
  }

  // Find the founder type with the highest score
  let highestScore = 0
  let founderTypeId = "visionary_explorer" // Default

  Object.entries(scores).forEach(([typeId, score]) => {
    if (score > highestScore) {
      highestScore = score
      founderTypeId = typeId
    }
  })

  return founderTypes[founderTypeId]
}
