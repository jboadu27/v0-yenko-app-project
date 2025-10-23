export const questionPaths: Record<string, any[]> = {
  "idea-developers": [
    // Questions for Idea Developers path (formerly "idea-help")
    {
      id: "idea-description",
      title: "Tell us about your idea",
      description: "What problems are you looking to solve? And what ideas are you thinking of?",
      type: "text",
      required: true,
    },
    {
      id: "idea-stage",
      title: "Which of these best describes your idea stage?",
      type: "single",
      options: [
        {
          id: "thoughts-possibilities",
          label:
            "Just thoughts & ideas right now💭: I have some ideas floating around but haven't really started working on them yet",
        },
        {
          id: "getting-feedback",
          label:
            "Getting feedback from people 📝: I've been talking to friends or potential users to see if they're interested",
        },
        {
          id: "working-on-test",
          label:
            "Working on something people can test 🧑‍🍳: I'm creating a simple version to see how it works and what people think",
        },
        {
          id: "something-to-try",
          label:
            "I Have something people can try 🚀: I've built a basic version that people can actually use and give me feedback on",
        },
        {
          id: "in-business-growing",
          label:
            "In Business & Growing 🌱: I've launched my product or service and am actively working to grow my customer base and revenue.",
        },
        {
          id: "something-else",
          label: "Something else 🤔: My situation doesn't quite fit these options",
        },
      ],
      conditionalField: "something-else",
      conditionalInput: "Please describe your current stage:",
      insights: [
        {
          condition: { id: "idea-stage", value: "thoughts-possibilities" },
          text: "Having ideas is the first step! The next phase is usually talking to potential users to understand if your ideas solve real problems they face.",
        },
        {
          condition: { id: "idea-stage", value: "getting-feedback" },
          text: "Great! Getting early feedback is crucial. Focus on understanding the problems people face rather than pitching your solution right away.",
        },
        {
          condition: { id: "idea-stage", value: "working-on-test" },
          text: "Building something testable is a big step forward. Keep it simple and focus on the core problem you're solving rather than adding lots of features.",
        },
        {
          condition: { id: "idea-stage", value: "something-to-try" },
          text: "Excellent! Having something people can actually use puts you ahead of most founders. Focus on gathering user feedback and measuring how people actually use it.",
        },
        {
          condition: { id: "idea-stage", value: "in-business-growing" },
          text: "Congratulations on launching! Growth phase is exciting but challenging. Focus on understanding your best customers, optimizing your conversion funnel, and finding scalable acquisition channels.",
        },
      ],
    },
    {
      id: "skills-assessment",
      title: "Which of these do you think apply to your current skillset?",
      description: "Select all that apply",
      type: "multiple",
      options: [
        {
          id: "digital-creation",
          label:
            "Content Creation📲: You enjoy making things both offline and online - videos, graphics, writing, or other cool content.",
        },
        {
          id: "domain-expert",
          label:
            "Domain Expert🧠: You have expertise, deep knowledge, or skills in a specific industry area (e.g. creative, technical, scientific..)",
        },
        {
          id: "audience-connection",
          label: "Audience Connection👥: You're good at building communities and engaging with people online.",
        },
        {
          id: "idea-to-action",
          label: "Idea to Action📝: You have a knack for taking an idea and figuring out how to make it happen.",
        },
        {
          id: "strategic-thinking",
          label:
            "Strategic Thinking🤔: You're able to see the bigger picture, identifying opportunities, and planning the best path to achieve goals.",
        },
        { id: "other", label: "Something else unique?" },
      ],
      conditionalField: "other",
      conditionalInput: "What other strengths or talents would you like to share?",
      insights: [
        {
          condition: { id: "skills-assessment", value: ["digital-creation", "tech-know-how"] },
          text: "Your combination of digital creation and tech skills is powerful for building online products. Consider projects where you can showcase both your creative and technical abilities.",
        },
        {
          condition: { id: "skills-assessment", value: ["audience-connection"] },
          text: "Your ability to connect with audiences is invaluable. This skill can help you validate ideas, build a user base, and create products people actually want.",
        },
        {
          condition: { id: "skills-assessment", value: ["idea-to-action"] },
          text: "Your execution skills are rare and valuable. Many people have ideas, but few can turn them into reality. This is a key entrepreneurial strength.",
        },
        {
          condition: { id: "skills-assessment", value: ["strategic-thinking"] },
          text: "Strategic thinking helps you make better decisions and avoid common pitfalls. Use this skill to plan your approach and identify the most promising opportunities.",
        },
      ],
    },
    {
      id: "biggest-challenge",
      title: "What's your biggest challenge right now?",
      description: "Select up to 2 that are your biggest challenges right now",
      type: "multiple",
      options: [
        {
          id: "technical",
          label:
            "Bringing My Idea to Life 🌱: I have the vision, but I'm struggling with the execution—turning my idea into something tangible that people can use.",
        },
        {
          id: "validation",
          label:
            "Proving There's Real Need ✅: I'm not sure if people actually want this or if there's genuine demand for my idea",
        },
        {
          id: "resources",
          label:
            "Finding Resources/Funding 💰: I need money, tools, or other resources to move forward but don't know where to get them",
        },
        {
          id: "time",
          label:
            "Finding Time to Work On It ⏰: I'm juggling other commitments and struggling to dedicate enough time to make progress",
        },
        {
          id: "other",
          label: "Something Else 🤔: My biggest challenge is different from these options",
        },
      ],
      conditionalField: "other",
      conditionalInput: "What's your biggest challenge?",
      insights: [
        {
          condition: { id: "biggest-challenge", value: "technical" },
          text: "Many successful founders outsource technical development initially. We can help you find the right resources or learn the necessary skills.",
        },
        {
          condition: { id: "biggest-challenge", value: "validation" },
          text: "User validation is critical. We can help you set up interviews and tests to validate your idea before investing too much time.",
        },
        {
          condition: { id: "biggest-challenge", value: "resources" },
          text: "Funding challenges are incredibly common.  We can help you identify relevant grants, & funding strategies to consider.",
        },
        {
          condition: { id: "biggest-challenge", value: "time" },
          text: "Balancing everything while building your idea can be difficult. We can help you identify the most important tasks to create a rhythm that works with your schedule!",
        },
      ],
    },
    {
      id: "motivation-driver",
      title: "What's really driving you to build this?",
      description: "Select up to 2 that resonate most with you",
      type: "multiple",
      options: [
        {
          id: "solve-problem",
          label: "Problem Solving 😤: I'm frustrated by a problem I face regularly and want to fix it",
        },
        {
          id: "financial-freedom",
          label: "Financial Independence 💰: I want to build something that gives me financial freedom and security",
        },
        {
          id: "impact-others",
          label: "Making Impact 🌟: I want to make a positive difference in people's lives and help them succeed",
        },
        {
          id: "prove-myself",
          label: "Personal Achievement 💪: I want to prove I can build something meaningful and worthwhile",
        },
        {
          id: "creative-expression",
          label: "Creative Challenge 🎨: This feels like the ultimate way to express my creativity and vision",
        },
        { id: "other", label: "Something else 🤔" },
      ],
      conditionalField: "other",
      conditionalInput: "What drives you to build this?",
    },
    {
      id: "past-attempts",
      title: "Have you tried building ideas before?",
      type: "single",
      options: [
        { id: "first-time", label: "This is my first real attempt 🌱" },
        { id: "few-attempts", label: "I've started a few things but didn't finish them 🔄" },
        { id: "launched-before", label: "I've actually launched something before 🚀" },
        { id: "serial-tinkerer", label: "I'm always building little projects and experiments 🧪" },
        { id: "other", label: "Other" },
      ],
      conditionalField: "other",
      conditionalInput: "Please describe your previous experience:",
    },
    {
      id: "biggest-fear",
      title: "What worries you most about this journey?",
      description: "Select up to 2 that worry you most",
      type: "multiple",
      options: [
        {
          id: "waste-time",
          label: "Wasted Effort 😰: Spending months building something nobody actually wants or needs",
        },
        {
          id: "not-technical",
          label:
            "Lacking the Right Skills 🧩: I'm not confident that I have the skills or knowledge to bring my idea to life yet",
        },
        {
          id: "competition",
          label: "Competition Pressure 🏃‍♂️: Someone else building it better and faster while I'm still figuring it out",
        },
        {
          id: "giving-up",
          label: "Lost Motivation 😔: Losing motivation and giving up like I have with previous projects",
        },
        {
          id: "imposter-syndrome",
          label: "Imposter Syndrome 🤷‍♂️: Not being 'good enough' or having what it takes to succeed",
        },
        {
          id: "other",
          label: "Something else keeps me up at night 🌙",
        },
      ],
      conditionalField: "other",
      conditionalInput: "What worries you most?",
    },
    {
      id: "success-vision",
      title: "If this works out, what does success look like to you?",
      description: "Select up to 2 that resonate most with you",
      type: "multiple",
      options: [
        {
          id: "quit-job",
          label: "Career Freedom 🏃‍♂️: I can quit my day job and work on this full-time",
        },
        {
          id: "meaningful-impact",
          label: "Life-Changing Impact 💝: Thousands of people tell me this changed their lives",
        },
        {
          id: "financial-security",
          label: "Financial Security 🏠: I'm financially secure and can support my family",
        },
        {
          id: "respect-recognition",
          label: "Recognition & Respect 🎖️: People see me as someone who builds things that matter",
        },
        {
          id: "personal-fulfillment",
          label: "Personal Fulfillment ✨: I feel proud and fulfilled by what I've created",
        },
        {
          id: "other",
          label: "Different Vision 🔮 (other): My vision is different",
        },
      ],
      conditionalField: "other",
      conditionalInput: "What does success look like to you?",
    },
    {
      id: "learning-style",
      title: "How do you prefer to learn and tackle new challenges?",
      description: "Select all that apply",
      type: "multiple",
      options: [
        {
          id: "dive-deep",
          label: "Deep Research 📚: I research everything thoroughly before starting",
        },
        {
          id: "learn-by-doing",
          label: "Learning by Doing 🏊‍♂️: I jump in and figure it out as I go",
        },
        {
          id: "find-mentors",
          label: "Mentorship & Guidance 🧭: I seek out people who've done it before",
        },
        {
          id: "community-learning",
          label: "Community Learning 👥: I learn best in groups and communities",
        },
        {
          id: "structured-courses",
          label: "Structured Approach 📋: I prefer step-by-step courses and frameworks",
        },
        {
          id: "other",
          label: "Other",
        },
      ],
      conditionalField: "other",
      conditionalInput: "How do you prefer to learn?",
    },
    {
      id: "time-commitment",
      title: "How much time can you dedicate to your idea weekly?",
      description: "Drag the slider to indicate your weekly time commitment",
      type: "slider",
      sliderProps: {
        min: 0,
        max: 25,
        step: 1,
        defaultValue: 3,
        labels: ["Spare time only", "Regular schedule", "Full commitment"],
        valueSuffix: " hours/week",
      },
      insights: [
        {
          condition: { id: "time-commitment", range: [0, 4] },
          text: "With limited time, focus on validating your idea first. Use no-code tools and templates to move quickly without a large time investment.",
        },
        {
          condition: { id: "time-commitment", range: [20, 25] },
          text: "With your significant time commitment, you're well-positioned to make rapid progress. Make sure you're validating as you build to stay on the right track.",
        },
        {
          condition: { id: "time-commitment", range: [5, 12] },
          text: "This is a good amount of time to make steady progress. Focus on consistent weekly habits and break your work into manageable chunks.",
        },
        {
          condition: { id: "time-commitment", range: [13, 19] },
          text: "With this level of commitment, you can tackle more ambitious projects. Consider setting monthly milestones to track your progress.",
        },
      ],
    },
    {
      id: "additional-concerns",
      title: "Is there anything else you'd like to share?",
      description: "Any other concerns, thoughts, or context about your journey that we haven't covered yet?",
      type: "text",
      required: false,
    },
  ],
  "idea-explorers": [
    // Questions for Idea Explorers path (formerly "exploration")
    {
      id: "interests",
      title: "Which areas spark your interests?",
      description: "Select all that apply",
      type: "multiple",
      options: [
        {
          id: "creative-content",
          label: "🎨 Creative & Content: Building apps, content, or experiences that people love to use and share",
        },
        {
          id: "sustainability-impact",
          label:
            "🌱 Sustainability & Impact: Projects that help solve environmental or social problems in innovative ways",
        },
        {
          id: "business-side-hustles",
          label:
            "💰 Business & Side Hustles: Creating products, services, or income streams that could grow into something bigger",
        },
        {
          id: "tech-digital-tools",
          label:
            "🤖 Tech & Digital Tools: AI, automation, apps, or digital solutions that make life easier or more interesting",
        },
        {
          id: "community-connection",
          label: "🏘️ Community & Connection: Bringing people together around shared interests, causes, or experiences",
        },
        {
          id: "learning-discovery",
          label:
            "🔬 Learning & Discovery: Exploring new skills, research, or experimenting with ideas just to see what happens",
        },
        { id: "other", label: "Other" },
      ],
      conditionalField: "other",
      conditionalInput: "What other areas interest you?",
      insights: [
        {
          condition: { id: "interests", value: ["health"] },
          text: "Health & Wellness is a growing market with many opportunities. Consider focusing on specific niches like mental health, fitness tracking, or preventative care.",
        },
        {
          condition: { id: "interests", value: ["education"] },
          text: "EdTech continues to evolve rapidly. Look for opportunities in personalized learning, skill development, or educational accessibility.",
        },
      ],
    },
    {
      id: "personality-type",
      title: "Which of these skill traits best describe you?",
      description: "Select up to 2 options!",
      type: "multiple",
      options: [
        {
          id: "fresh-perspective-creator",
          label:
            "Fresh Perspective Creator 💫: I get energised by approaching problems differently and finding angles others miss.",
        },
        {
          id: "system-optimizer",
          label: "System Optimiser ⚙️: I love figuring out how things work and discovering ways to make them better.",
        },
        {
          id: "connection-builder",
          label:
            "Connection Builder 🫂: I'm motivated by understanding people's needs and bringing the right pieces together.",
        },
        {
          id: "opportunity-spotter",
          label:
            "Opportunity Spotter 🔍: I get excited discovering what's missing and seeing potential where others see gaps.",
        },
        {
          id: "experience-designer",
          label:
            "Experience Designer ✍️: I'm drawn to crafting how people interact with ideas or products to create meaningful moments.",
        },
        {
          id: "hands-on-explorer",
          label:
            "Hands-On Explorer 👐: I learn best by jumping in, testing things out, and iterating based on what I discover.",
        },
        { id: "other", label: "Other" },
      ],
      conditionalField: "other",
      conditionalInput: "What other skill trait describes you?",
      insights: [
        {
          condition: { id: "personality-type", value: "fresh-perspective-creator" },
          text: "Your creative approach to problem-solving is valuable in today's rapidly changing world.We think you might enjoy exploring: Design Innovation, Content Creation, Product Development.",
        },
        {
          condition: { id: "personality-type", value: "system-optimizer" },
          text: "Your analytical mindset helps you spot inefficiencies that others miss. Here's some areas you might enjoy exploring: Process Automation, Data Analysis, Resource Optimization.",
        },
        {
          condition: { id: "personality-type", value: "connection-builder" },
          text: "Your ability to connect people and resources is a powerful skill. Areas you might enjoy exploring: Community Building, Marketplace Solutions, Team Collaboration Tools.",
        },
        {
          condition: { id: "personality-type", value: "opportunity-spotter" },
          text: "Your talent for identifying market gaps is a key entrepreneurial skill.  You might enjoy activities like: Market Research, Trend Analysis, Opportunity Identification.",
        },
        {
          condition: { id: "personality-type", value: "experience-designer" },
          text: "Your passion for crafting experiences is valuable in today's experience-driven world. Your skills could be suited to: User Experience Design, Interactive Storytelling, Service Design.",
        },
        {
          condition: { id: "personality-type", value: "hands-on-explorer" },
          text: "Your hands-on approach to learning is highly effective. Areas you might enjoy exploring: Rapid Prototyping, A/B Testing, User Research.",
        },
      ],
    },
    {
      id: "industry-interests",
      title: "Which industries spark your interests?",
      description: "Select up to 2 that interest you most",
      type: "multiple",
      options: [
        {
          id: "creative-entertainment",
          label:
            "Creative & Entertainment 🎨: Content creation, gaming, art, music, media, or experiences that engage and inspire people",
        },
        {
          id: "health-wellness",
          label:
            "Health & Wellness 💚: Mental health, fitness, nutrition, self-care, or helping people live better lives",
        },
        {
          id: "sustainability-impact",
          label:
            "Sustainability & Impact 🌱: Environmental solutions, social causes, or projects that make a positive difference",
        },
        {
          id: "finance-business-tools",
          label:
            "Finance & Business Tools 💰: Apps, services, or solutions that help people manage money, work, or grow their careers",
        },
        {
          id: "education-learning",
          label: "Education & Learning 🎓: New ways to teach, learn, or share knowledge and skills with others",
        },
        {
          id: "community-social-connection",
          label:
            "Community & Social Connection 🏘️: Bringing people together, building networks, or solving social challenges",
        },
        {
          id: "tech-digital-innovation",
          label: "Tech & Digital Innovation 🤖: AI, automation, apps, or digital tools that solve everyday problems",
        },
        {
          id: "lifestyle-consumer",
          label:
            "Lifestyle & Consumer 🛍️: Products, services, or experiences that improve daily life, fashion, food, or travel",
        },
        { id: "other", label: "Other" },
      ],
      conditionalField: "other",
      conditionalInput: "What other industry interests you?",
      insights: [
        {
          condition: { id: "industry-interests", value: ["creative-entertainment"] },
          text: "You're drawn to creative and engaging experiences. Consider projects that combine art, technology, and storytelling.",
        },
        {
          condition: { id: "industry-interests", value: ["health-wellness"] },
          text: "You're passionate about helping people live better lives. Consider ventures focused on mental health, fitness, or nutrition.",
        },
        {
          condition: { id: "industry-interests", value: ["sustainability-impact"] },
          text: "You care about making a positive impact on the world. Consider projects focused on environmental solutions or social causes.",
        },
        {
          condition: { id: "industry-interests", value: ["finance-business-tools"] },
          text: "You're interested in helping people manage their finances and careers. Consider building apps or services that improve productivity or financial literacy.",
        },
        {
          condition: { id: "industry-interests", value: ["education-learning"] },
          text: "You're passionate about education and knowledge sharing. Consider ventures that create new ways to teach, learn, or connect with others.",
        },
        {
          condition: { id: "industry-interests", value: ["community-social-connection"] },
          text: "You're drawn to building communities and solving social challenges. Consider projects that bring people together or address social issues.",
        },
        {
          condition: { id: "industry-interests", value: ["tech-digital-innovation"] },
          text: "You're excited about the potential of technology to solve problems. Consider building apps or digital tools that make life easier.",
        },
        {
          condition: { id: "industry-interests", value: ["lifestyle-consumer"] },
          text: "You're interested in improving people's daily lives through products and services. Consider ventures focused on fashion, food, or travel.",
        },
      ],
    },
    {
      id: "current-situation",
      title: "Which of these best describes your current situation?",
      type: "single",
      options: [
        { id: "plenty-time", label: '"I have plenty of time and want to dive deep"' },
        { id: "juggling-commitments", label: '"I\'m juggling this with other commitments"' },
        { id: "test-quickly", label: '"I want to test ideas quickly before committing"' },
        { id: "build-income", label: '"I\'m looking to build something that could become income"' },
        { id: "learn-grow", label: '"I want to learn and grow through exploration"' },
        { id: "other", label: "Other" },
      ],
      conditionalField: "other",
      conditionalInput: "Please describe your current situation:",
    },
    {
      id: "skills-to-use",
      title: "What skills would you like to use in your venture?",
      description: "Select up to 2 that you'd most like to apply",
      type: "multiple",
      options: [
        { id: "creative", label: "Creative/Design" },
        { id: "technical", label: "Technical/Development" },
        { id: "analytical", label: "Analytical/Research" },
        { id: "communication", label: "Communication/Marketing" },
        { id: "leadership", label: "Leadership/Management" },
        { id: "other", label: "Other" },
      ],
      conditionalField: "other",
      conditionalInput: "What other skills would you like to use?",
      insights: [
        {
          condition: { id: "skills-to-use", value: ["creative", "technical"] },
          text: "Your combination of creative and technical skills is powerful. Consider product areas where user experience and functionality are equally important.",
        },
        {
          condition: { id: "skills-to-use", value: ["analytical"] },
          text: "Your analytical skills could be valuable in data-driven ventures or solving complex optimization problems.",
        },
      ],
    },
    {
      id: "exploration-approach",
      title: "When exploring a new area, which of these do you typically do?",
      description: "Select up to 2 that best describe your approach",
      type: "multiple",
      options: [
        { id: "research", label: "Reading, researching, and understanding the landscape" },
        { id: "talking", label: "Talking to people already in that space" },
        { id: "experimenting", label: "Jumping in with small experiments or prototypes" },
        { id: "community", label: "Finding communities and learning alongside others" },
        { id: "other", label: "Other" },
      ],
      conditionalField: "other",
      conditionalInput: "How do you prefer to start exploring a new area?",
      insights: [
        {
          condition: { id: "exploration-approach", value: "research" },
          text: "Your methodical approach will help you build on solid foundations. Consider setting time limits for research to avoid analysis paralysis.",
        },
        {
          condition: { id: "exploration-approach", value: "talking" },
          text: "Learning from experienced practitioners is highly efficient. Their insights can help you avoid common pitfalls and identify promising opportunities.",
        },
        {
          condition: { id: "exploration-approach", value: "experimenting" },
          text: "Your hands-on approach helps you learn quickly through direct experience. Consider documenting your findings systematically to build on what you learn.",
        },
        {
          condition: { id: "exploration-approach", value: "community" },
          text: "Learning in communities provides both knowledge and support. The connections you make can become valuable resources as you develop your ideas.",
        },
      ],
    },
    {
      id: "building-experience",
      title: "How would you describe your relationship with building ideas?",
      type: "single",
      options: [
        { id: "first-attempt", label: "This is my first serious attempt at building something" },
        { id: "started-not-finished", label: "I've started projects before but struggled to finish them" },
        { id: "completed-want-bigger", label: "I've completed projects but want to try something bigger" },
        { id: "experienced-new-area", label: "I'm experienced but exploring a completely new area" },
        { id: "other", label: "Other" },
      ],
      conditionalField: "other",
      conditionalInput: "How would you describe your experience with building ideas?",
      insights: [
        {
          condition: { id: "building-experience", value: "first-attempt" },
          text: "Everyone starts somewhere! Focus on small, achievable milestones to build confidence and momentum. Don't be afraid to start simple and iterate.",
        },
        {
          condition: { id: "building-experience", value: "started-not-finished" },
          text: "Completion is a skill that improves with practice. Consider setting smaller, more defined goals and celebrating each milestone to maintain motivation.",
        },
        {
          condition: { id: "building-experience", value: "completed-want-bigger" },
          text: "Your experience completing projects gives you a strong foundation. Apply those skills to more ambitious goals by breaking them down into manageable phases.",
        },
        {
          condition: { id: "building-experience", value: "experienced-new-area" },
          text: "Your previous experience will be valuable even in a new domain. Look for patterns and principles that transfer while being open to learning new approaches.",
        },
      ],
    },
    {
      id: "available-resources",
      title: "What resources do you realistically have available?",
      description: "Select up to 3",
      type: "multiple",
      options: [
        { id: "consistent-time", label: "5-10 hours per week consistently" },
        { id: "flexible-time", label: "Weekends and evenings when possible" },
        { id: "budget", label: "Some budget for tools/learning ($50-200/month)" },
        { id: "advisors", label: "Access to people who could help or advise" },
        { id: "network", label: "Existing network in my areas of interest" },
        { id: "just-time", label: "Just my time and enthusiasm right now" },
        { id: "other", label: "Other" },
      ],
      conditionalField: "other",
      conditionalInput: "What other resources do you have available?",
      insights: [
        {
          condition: { id: "available-resources", value: ["consistent-time"] },
          text: "Consistent time commitment is often more valuable than sporadic larger blocks. This regular rhythm will help you maintain momentum.",
        },
        {
          condition: { id: "available-resources", value: "flexible-time" },
          text: "With variable availability, focus on breaking work into small tasks that can be completed in short sessions when time allows.",
        },
        {
          condition: { id: "available-resources", value: ["budget"] },
          text: "A modest budget can significantly accelerate your progress through tools, learning resources, and possibly outsourcing certain tasks.",
        },
        {
          condition: { id: "available-resources", value: ["advisors"] },
          text: "Access to advisors is incredibly valuable. Be specific about what guidance you need and respectful of their time to maximize this resource.",
        },
        {
          condition: { id: "available-resources", value: ["network"] },
          text: "Your existing network can provide feedback, connections, and potentially early users or customers. Don't hesitate to leverage these relationships.",
        },
        {
          condition: { id: "available-resources", value: ["just-time"] },
          text: "Starting with just time and enthusiasm is perfectly valid. Focus on no-cost tools and resources while building skills that will help you attract more resources later.",
        },
      ],
    },
    {
      id: "biggest-obstacle",
      title: "What do you think might be your biggest obstacle?",
      type: "single",
      options: [
        { id: "not-knowing-start", label: "Not knowing where to start or what steps to take" },
        { id: "losing-motivation", label: "Losing motivation or momentum over time" },
        { id: "lacking-skills", label: "Not having the right skills or knowledge" },
        { id: "finding-time", label: "Finding time while managing other commitments" },
        { id: "fear-failure", label: "Fear of failure or not being good enough" },
        { id: "too-many-options", label: "Getting overwhelmed by too many possibilities" },
        { id: "other", label: "Other" },
      ],
      conditionalField: "other",
      conditionalInput: "What is your biggest obstacle?",
      insights: [
        {
          condition: { id: "biggest-obstacle", value: "not-knowing-start" },
          text: "The key is to start small and iterate. Pick one specific area that interests you and commit to exploring it for a defined period. Action creates clarity.",
        },
        {
          condition: { id: "biggest-obstacle", value: "losing-motivation" },
          text: "Motivation naturally fluctuates. Build systems and habits that don't rely on feeling motivated. Set small, regular commitments and celebrate progress.",
        },
        {
          condition: { id: "biggest-obstacle", value: "lacking-skills" },
          text: "Skills can be learned! Start with what you have and learn as you go. Many successful projects begin with people learning the necessary skills along the way.",
        },
        {
          condition: { id: "biggest-obstacle", value: "finding-time" },
          text: "Time management is about priorities and boundaries. Even 15-30 minutes of consistent daily progress can lead to significant results over time.",
        },
        {
          condition: { id: "biggest-obstacle", value: "fear-failure" },
          text: "Fear of failure is natural, but remember that 'failure' is just learning in disguise. Start with low-stakes experiments where the cost of failure is minimal.",
        },
        {
          condition: { id: "biggest-obstacle", value: "too-many-options" },
          text: "Choice paralysis is real. Set a deadline for decision-making and remember that you can always pivot later. Sometimes 'good enough' is better than perfect.",
        },
      ],
    },
    {
      id: "success-definition",
      title: "What would make this exploration feel successful to you?",
      description: "Select up to 2 most important outcomes",
      type: "multiple",
      options: [
        { id: "learning-growing", label: "Learning new skills and growing personally" },
        { id: "solving-problems", label: "Creating something that solves a real problem" },
        { id: "generating-income", label: "Building something that could generate income" },
        { id: "connecting-people", label: "Connecting with like-minded people and communities" },
        { id: "proving-completion", label: "Proving to myself I can finish what I start" },
        { id: "having-fun", label: "Having fun and staying curious about possibilities" },
        { id: "other", label: "Other" },
      ],
      conditionalField: "other",
      conditionalInput: "What would make this exploration successful for you?",
      insights: [
        {
          condition: { id: "success-definition", value: ["learning-growing"] },
          text: "Personal growth is a valuable outcome regardless of other results. Document your learning journey to see how much you've developed over time.",
        },
        {
          condition: { id: "success-definition", value: ["solving-problems"] },
          text: "Problem-solving focus will help you create meaningful value. Start by identifying problems you personally experience or observe in your community.",
        },
        {
          condition: { id: "success-definition", value: ["generating-income"] },
          text: "Income generation requires understanding market needs and monetization strategies. Focus on validating demand before building complex solutions.",
        },
        {
          condition: { id: "success-definition", value: ["connecting-people"] },
          text: "Building connections often leads to unexpected opportunities. Engage actively in communities related to your interests and be generous with your knowledge.",
        },
        {
          condition: { id: "success-definition", value: ["proving-completion"] },
          text: "Completion is a skill that builds confidence for bigger projects. Set clear, achievable milestones and celebrate each one to build momentum.",
        },
        {
          condition: { id: "success-definition", value: ["having-fun"] },
          text: "Maintaining curiosity and enjoyment is crucial for long-term success. If you're not having fun, consider adjusting your approach or exploring different areas.",
        },
      ],
    },
    {
      id: "additional-concerns",
      title: "Is there anything else you'd like to share?",
      description: "Any other concerns, thoughts, or context about your exploration that we haven't covered yet?",
      type: "text",
      required: false,
    },
  ],
  "skill-development-seekers": [
    // Questions for Skill Development Seekers path (formerly "learning")
    {
      id: "skills-to-learn",
      title: "What skills do you want to learn?",
      description: "Select all that apply",
      type: "multiple",
      options: [
        { id: "coding", label: "Coding/Development" },
        { id: "design", label: "Design" },
        { id: "marketing", label: "Marketing" },
        { id: "product", label: "Product Management" },
        { id: "business", label: "Business Strategy" },
        { id: "other", label: "Other" },
      ],
      conditionalField: "other",
      conditionalInput: "What other skills do you want to learn?",
      insights: [
        {
          condition: { id: "skills-to-learn", value: ["coding"] },
          text: "Learning to code through building real projects is highly effective. Consider starting with a small, achievable project that solves a problem you care about.",
        },
        {
          condition: { id: "skills-to-learn", value: ["design"] },
          text: "Design skills are best developed through practice and feedback. Consider redesigning existing products you use regularly as practice.",
        },
      ],
    },
    {
      id: "learning-style",
      title: "How do you prefer to learn?",
      type: "single",
      options: [
        { id: "structured", label: "Structured courses with clear progression" },
        { id: "project", label: "Project-based learning" },
        { id: "mentor", label: "With guidance from mentors" },
        { id: "self", label: "Self-directed exploration" },
        { id: "other", label: "Other" },
      ],
      conditionalField: "other",
      conditionalInput: "How do you prefer to learn?",
      insights: [
        {
          condition: { id: "learning-style", value: "structured" },
          text: "Structured learning provides a clear path. We can recommend courses that include practical projects to apply what you learn.",
        },
        {
          condition: { id: "learning-style", value: "project" },
          text: "Project-based learning is highly effective. We'll help you find projects that match your skill level and learning goals.",
        },
      ],
    },
    {
      id: "time-available",
      title: "How much time can you dedicate to learning weekly?",
      type: "single",
      options: [
        { id: "few-hours", label: "Just a few hours" },
        { id: "5-10", label: "5-10 hours" },
        { id: "10-20", label: "10-20 hours" },
        { id: "20-plus", label: "20+ hours" },
        { id: "other", label: "Other" },
      ],
      conditionalField: "other",
      conditionalInput: "How much time can you dedicate weekly?",
      insights: [
        {
          condition: { id: "time-available", value: "few-hours" },
          text: "With limited time, focus on consistent practice rather than marathon sessions. Even 30 minutes daily can lead to significant progress over time.",
        },
        {
          condition: { id: "time-available", value: "20-plus" },
          text: "With substantial time available, consider an immersive project that covers multiple skills you want to develop.",
        },
      ],
    },
    {
      id: "project-preference",
      title: "What kind of projects interest you most?",
      description: "Select up to 2 that interest you most",
      type: "multiple",
      options: [
        { id: "web", label: "Web applications" },
        { id: "mobile", label: "Mobile apps" },
        { id: "data", label: "Data analysis/visualization" },
        { id: "creative", label: "Creative/design projects" },
        { id: "hardware", label: "Hardware/IoT" },
        { id: "other", label: "Other" },
      ],
      conditionalField: "other",
      conditionalInput: "What other types of projects interest you?",
      insights: [
        {
          condition: { id: "project-preference", value: ["web"] },
          text: "Web applications are great for learning full-stack development. Consider starting with a simple tool that solves a problem you have.",
        },
        {
          condition: { id: "project-preference", value: ["mobile"] },
          text: "Mobile development teaches valuable UI/UX skills. Consider frameworks like React Native that let you build for multiple platforms.",
        },
      ],
    },
  ],
}
