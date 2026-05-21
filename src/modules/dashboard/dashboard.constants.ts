export const SIDEBAR_NAV_ITEMS = [
  { id: "autopilot", label: "Autopilot hub", icon: "🤖" },
  { id: "home", label: "Home", icon: "🏠", isActive: true },
  { id: "more", label: "More", icon: "⋯" },
];

export const AI_FEATURES = [
  { id: "sidekick", label: "AI Sidekick", icon: "✨" },
  { id: "vibe", label: "Vibe", icon: "🌈" },
  { id: "workflows", label: "AI Workflows", icon: "⚙️" },
  { id: "agents", label: "AI Agents", icon: "🤖" },
  { id: "notetaker", label: "AI Notetaker", icon: "📝" },
];

export const TEAM_TREE = [
  {
    id: "team",
    label: "My team",
    icon: "👥",
    children: [
      { id: "tasks", label: "Tasks", icon: "✓" },
      { id: "sprints", label: "Sprints", icon: "🏃" },
      { id: "epics", label: "Epics", icon: "📚" },
      { id: "bugs", label: "Bugs Queue", icon: "🐛" },
      { id: "retro", label: "Retrospectives", icon: "🔄" },
      { id: "guide", label: "Getting Started", icon: "📖" },
    ],
  },
];

export const RECENTLY_VISITED_CARDS = [
  {
    id: "1",
    name: "Project Alpha",
    icon: "📊",
    preview: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    path: "Team / Projects / Project Alpha",
    isFavorite: false,
  },
  {
    id: "2",
    name: "Q1 Roadmap",
    icon: "🗺️",
    preview: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    path: "Team / Planning / Q1 Roadmap",
    isFavorite: true,
  },
  {
    id: "3",
    name: "Customer Feedback",
    icon: "💬",
    preview: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    path: "Team / Feedback / Customer Feedback",
    isFavorite: false,
  },
  {
    id: "4",
    name: "Marketing Sprint",
    icon: "📢",
    preview: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
    path: "Team / Sprints / Marketing Sprint",
    isFavorite: true,
  },
];

export const LEARNING_RESOURCES = [
  {
    id: "getting-started",
    title: "Getting started",
    subtitle: "Learn how monday.com works",
    icon: "🎯",
    color: "#0073ea",
  },
  {
    id: "help-center",
    title: "Help center",
    subtitle: "Learn and get support",
    icon: "❓",
    color: "#9775fa",
  },
];
