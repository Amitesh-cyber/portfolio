import { ExternalLink, Brain, Music, Map, Calendar } from "lucide-react";

const projects = [
  {
    icon: <Map size={24} />,
    title: "AI-Based Tourism Guide & Recommendation",
    period: "Nov '25 – Dec '25",
    description:
      "Enables users to explore and receive AI-based tourism recommendations tailored to their interests. Provides destination details with cultural highlights for better travel decision-making.",
    points: [
      "AI-powered destination recommendations based on user interests",
      "Cultural highlights and travel insights generation",
      "Flask-powered dynamic interface for interactive UX",
    ],
    tech: ["Python", "Flask", "Machine Learning", "HTML/CSS"],
    color: "primary",
  },
  {
    icon: <Brain size={24} />,
    title: "AI-Based Digital Makeup Assistant (Chatbot)",
    period: "Aug '25 – Sep '25",
    description:
      "Enhances user experience by providing smart makeup product recommendations via AI. Utilizes machine learning to recommend products based on skin type and preferences.",
    points: [
      "ML-powered product recommendations by skin type",
      "NLP-driven chatbot for seamless user interaction",
      "Responsive UI with structured backend API workflow",
    ],
    tech: ["Python", "ML", "NLP", "Flask", "HTML/CSS"],
    color: "accent",
  },
  {
    icon: <Music size={24} />,
    title: "Spotify Data Analytics System",
    period: "Apr '25 – May '25",
    description:
      "Analyzes datasets and converts raw data into meaningful visual insights. Automates data cleaning, trend detection, and reporting workflows.",
    points: [
      "Converts raw data into rich visual insights with Matplotlib",
      "Automates data cleaning and trend detection pipelines",
      "SQL-backed storage for fast querying and management",
    ],
    tech: ["Python", "Pandas", "Matplotlib", "SQL"],
    color: "primary",
  },
  {
    icon: <Calendar size={24} />,
    title: "AI-Based Event Planner Website",
    period: "Sep '24 – Nov '24",
    description:
      "AI-powered Event Planner built with Flask for automated event assistance. Integrated Gemini API to generate event ideas, schedules, themes, and budget plans.",
    points: [
      "Gemini API integration for AI event idea generation",
      "Automated schedule, theme, and budget planning",
      "Clean UI with complete Flask backend and routing",
    ],
    tech: ["Python", "Flask", "Gemini API"],
    color: "accent",
  },
];

const colorMap: Record<string, string> = {
  primary: "text-primary border-primary/30 bg-primary/10",
  accent: "text-accent border-accent/30 bg-accent/10",
};

const techColorMap: Record<string, string> = {
  primary: "bg-primary/10 text-primary border border-primary/20",
  accent: "bg-accent/10 text-accent border border-accent/20",
};

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-secondary/20">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="section-heading mb-3">What I've Built</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Featured <span className="text-gradient-accent">Projects</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="card-glass rounded-2xl p-8 hover:border-primary/40 transition-all group flex flex-col"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl ${colorMap[project.color]}`}>
                  {project.icon}
                </div>
                <span className="text-xs font-mono text-muted-foreground">{project.period}</span>
              </div>

              <h3 className="text-lg font-bold text-foreground mb-3 leading-snug">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                {project.description}
              </p>

              <ul className="space-y-2 mb-6 flex-1">
                {project.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-primary mt-0.5 flex-shrink-0">▸</span>
                    {point}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className={`text-xs px-2 py-1 rounded-md font-mono ${techColorMap[project.color]}`}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
