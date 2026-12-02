import Link from "next/link";
import { 
  Code2, 
  Terminal, 
  Globe, 
  Cpu, 
  Palette, 
  CheckCircle2,
  ArrowRight
} from "lucide-react";

export const metadata = {
  title: "Skills & Technical Matrix | Fekadu Markos",
  description:
    "A comprehensive overview of the programming languages, development technologies, software engineering practices, and creative tools of Fekadu Markos.",
};

const LEVEL_STYLES: Record<"Advanced" | "Intermediate" | "Beginner", string> = {
  Advanced: "bg-primary/15 text-primary border-primary/30",
  Intermediate: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  Beginner: "bg-amber-500/15 text-amber-400 border-amber-500/30",
};

const skillCategories = [
  {
    number: "01.",
    title: "Programming Languages",
    icon: Terminal,
    color: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    description:
      "Languages and programming fundamentals used to develop software applications, implement algorithms, and solve computational problems.",
    skills: [
      { name: "Java", level: "Advanced" as const, notes: "Core Java, object-oriented design, data structures, and desktop applications" },
      { name: "Python", level: "Intermediate" as const, notes: "Scripting, algorithm implementation, automation, and problem solving" },
      { name: "C++", level: "Intermediate" as const, notes: "Object-oriented programming, memory fundamentals, and computational logic" },
      { name: "JavaScript", level: "Intermediate" as const, notes: "ES6+ language syntax, asynchronous logic, functions, and data handling" },
      { name: "PHP", level: "Intermediate" as const, notes: "Server-side scripting fundamentals, control flow, and backend logic" },
      { name: "Dart", level: "Intermediate" as const, notes: "Object-oriented syntax and state logic for cross-platform mobile apps" },
      { name: "SQL", level: "Intermediate" as const, notes: "Relational queries, table joins, filtering, and database manipulation" },
    ],
  },
  {
    number: "02.",
    title: "Web Development",
    icon: Globe,
    color: "text-zinc-300 bg-zinc-500/10 border-zinc-500/20",
    description:
      "Modern web technologies for creating responsive, accessible, and interactive websites and web applications.",
    skills: [
      { name: "HTML5", level: "Advanced" as const, notes: "Semantic document structure, accessible markup, and clean page layouts" },
      { name: "CSS3", level: "Advanced" as const, notes: "Flexbox, CSS Grid, responsive styling, and smooth visual transitions" },
      { name: "JavaScript", level: "Intermediate" as const, notes: "Client-side DOM interactivity, event handling, and dynamic UI updates" },
      { name: "Responsive Design", level: "Advanced" as const, notes: "Mobile-first layouts, adaptive breakpoints, and multi-device usability" },
      { name: "PHP", level: "Intermediate" as const, notes: "Dynamic web page rendering, form processing, and MySQL integration" },
      { name: "MySQL", level: "Intermediate" as const, notes: "Relational database tables, CRUD operations, and structured data storage" },
    ],
  },
  {
    number: "03.",
    title: "Software & Application Development",
    icon: Cpu,
    color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    description:
      "Software development principles, application frameworks, database integration, and tools for building practical software solutions.",
    skills: [
      { name: "Java Swing", level: "Intermediate" as const, notes: "Desktop GUI interfaces, event listeners, and structured MVC layouts" },
      { name: "Flutter", level: "Intermediate" as const, notes: "Cross-platform mobile interfaces, navigation, and widget composition" },
      { name: "Database Design", level: "Intermediate" as const, notes: "Entity-relationship modeling, normalization, and relational integrity" },
      { name: "OOP", level: "Advanced" as const, notes: "Encapsulation, inheritance, polymorphism, and modular software structure" },
      { name: "REST APIs", level: "Intermediate" as const, notes: "HTTP request/response workflows, JSON payloads, and API integration" },
      { name: "Git & GitHub", level: "Intermediate" as const, notes: "Version control, branching, commits, and collaborative repositories" },
    ],
  },
  {
    number: "04.",
    title: "Graphic Design & Creative Tools",
    icon: Palette,
    color: "text-purple-400 bg-purple-500/10 border-purple-500/20",
    description:
      "Creative tools and design techniques for developing compelling visual identities, digital graphics, and user-centered interfaces.",
    skills: [
      { name: "Adobe Photoshop", level: "Advanced" as const, notes: "Photo editing, digital compositions, retouching, and visual assets" },
      { name: "Logo Design", level: "Advanced" as const, notes: "Brand emblems, geometric marks, and recognizable visual identities" },
      { name: "Poster Design", level: "Advanced" as const, notes: "Typography hierarchy, color balance, and promotional visual layouts" },
      { name: "Social Media Design", level: "Advanced" as const, notes: "Engaging campaign banners, digital posts, and visual storytelling" },
      { name: "Visual Branding", level: "Advanced" as const, notes: "Consistent color palettes, typography systems, and brand presentation" },
      { name: "UI Design", level: "Intermediate" as const, notes: "User-centered wireframes, screen layouts, and interface prototyping" },
    ],
  },
];

export default function SkillsPage() {
  return (
    <div className="container mx-auto max-w-6xl px-4 py-8 sm:py-16 sm:px-6">
      {/* Header */}
      <div className="max-w-3xl space-y-3 mb-10 sm:mb-14">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          <Code2 className="h-3.5 w-3.5" />
          Technical Expertise &amp; Creative Toolset
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
          Skills &amp; Technical Matrix
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          A comprehensive overview of the programming languages, development technologies, software engineering practices, and creative tools I have explored and applied through academic learning and practical projects.
        </p>
      </div>

      {/* Skills Grid: 4 Core Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {skillCategories.map((category) => {
          const Icon = category.icon;
          return (
            <div 
              key={category.number} 
              className="rounded-2xl border border-border bg-card p-6 sm:p-7 shadow-sm transition hover:border-primary/40 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl border ${category.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-foreground">
                      <span className="font-mono text-muted-foreground mr-1.5">{category.number}</span>
                      {category.title}
                    </h2>
                    <p className="text-xs text-muted-foreground">{category.skills.length} technical competencies</p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground mb-6 leading-relaxed">
                  {category.description}
                </p>

                {/* Skill List with Honest Self-Assessed Proficiency */}
                <div className="space-y-3">
                  {category.skills.map((skill) => (
                    <div 
                      key={`${category.number}-${skill.name}`}
                      className="rounded-xl border border-border/70 bg-background/60 p-3.5 text-xs sm:text-sm transition hover:bg-muted/40 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-foreground flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                          {skill.name}
                        </span>
                        <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${LEVEL_STYLES[skill.level]}`}>
                          {skill.level}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-muted-foreground pl-6 leading-relaxed">
                        {skill.notes}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Core Principles Section (Extra top spacing for visual hierarchy) */}
      <div className="mt-16 sm:mt-24 rounded-2xl border border-border bg-card p-6 sm:p-10">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground mb-8 text-center">
          Core Principles Guiding My Work
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="font-semibold text-foreground text-sm sm:text-base">
              01. Clean Code &amp; Object-Oriented Design
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Writing readable, maintainable, and reusable code through structured programming principles and sound software engineering practices.
            </p>
          </div>
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="font-semibold text-foreground text-sm sm:text-base">
              02. Responsive &amp; User-Centric Experiences
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Creating intuitive, accessible, and responsive digital experiences that prioritize usability, consistency, and user satisfaction.
            </p>
          </div>
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="font-semibold text-foreground text-sm sm:text-base">
              03. Continuous Innovation &amp; Visual Impact
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Exploring emerging technologies and creative approaches to transform ideas into meaningful digital solutions.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl border border-primary/30 bg-primary/5 p-6">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-foreground">Want to see these skills in action?</h3>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Explore my featured projects, applications, and creative designs.
          </p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Link
            href="/projects"
            className="inline-flex h-10 w-full sm:w-auto items-center justify-center rounded-lg bg-primary px-5 text-xs font-semibold text-primary-foreground shadow transition hover:bg-primary/90"
          >
            Explore My Work
            <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-10 w-full sm:w-auto items-center justify-center rounded-lg border border-border bg-card px-5 text-xs font-semibold text-foreground transition hover:bg-muted"
          >
            Let&apos;s Talk
          </Link>
        </div>
      </div>
    </div>
  );
}
