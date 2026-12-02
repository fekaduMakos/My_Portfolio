"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Terminal, 
  Globe, 
  Cpu, 
  Palette, 
  ChevronDown, 
  ChevronUp, 
  ArrowRight,
  CheckCircle2,
  Sparkles
} from "lucide-react";

type SkillLevel = "Beginner" | "Intermediate" | "Advanced";

interface SkillItem {
  name: string;
  level: SkillLevel;
  experience: string;
  highlight: string;
  primary?: boolean;
}

interface SkillCategory {
  number: string;
  title: string;
  icon: React.ElementType;
  cardBorder: string;
  iconBox: string;
  badgeStyle: {
    bg: string;
    text: string;
    border: string;
    hoverBg: string;
    hoverBorder: string;
    glow: string;
  };
  skills: SkillItem[];
}

const skillCategories: SkillCategory[] = [
  {
    number: "01.",
    title: "Programming Languages",
    icon: Terminal,
    cardBorder: "border-blue-500/35 hover:border-blue-400/65",
    iconBox: "bg-blue-500/15 text-blue-400 border-blue-500/25",
    badgeStyle: {
      bg: "bg-[#0b1c38]/90",
      text: "text-[#38bdf8]",
      border: "border-[#1e3a8a]/70",
      hoverBg: "hover:bg-[#0f274d]",
      hoverBorder: "hover:border-[#38bdf8]/80",
      glow: "hover:shadow-[0_0_15px_rgba(56,189,248,0.2)]",
    },
    skills: [
      { name: "Java", level: "Advanced", experience: "Core Java, OOP, Java Swing, and Data Structures", highlight: "Academic & Desktop Projects", primary: true },
      { name: "Python", level: "Intermediate", experience: "Scripting, automation, algorithms, and problem solving", highlight: "Logic & Scripting", primary: true },
      { name: "C++", level: "Intermediate", experience: "Object-oriented programming and foundational computer science", highlight: "Core CS" },
      { name: "JavaScript", level: "Intermediate", experience: "ES6+ programming fundamentals and client-side web interactivity", highlight: "Programming & Web Dev", primary: true },
      { name: "PHP", level: "Intermediate", experience: "Server-side scripting, form handling, and MySQL web integration", highlight: "Backend & Web Dev", primary: true },
      { name: "Dart", level: "Intermediate", experience: "Mobile application logic and reactive widget development", highlight: "Flutter Mobile Apps" },
      { name: "SQL", level: "Advanced", experience: "Relational queries, joins, and schema modeling", highlight: "Database Systems", primary: true },
    ],
  },
  {
    number: "02.",
    title: "Web Development",
    icon: Globe,
    cardBorder: "border-zinc-500/35 hover:border-zinc-400/65",
    iconBox: "bg-zinc-500/15 text-zinc-200 border-zinc-500/25",
    badgeStyle: {
      bg: "bg-[#18181b]/95",
      text: "text-[#f4f4f5]",
      border: "border-[#2e2e36]",
      hoverBg: "hover:bg-[#27272a]",
      hoverBorder: "hover:border-[#71717a]",
      glow: "hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]",
    },
    skills: [
      { name: "HTML5", level: "Advanced", experience: "Semantic markup, accessibility, and modern page structure", highlight: "Web Standards", primary: true },
      { name: "CSS3", level: "Advanced", experience: "Responsive Flexbox, Grid, custom styling, and animations", highlight: "Modern Layouts", primary: true },
      { name: "JavaScript", level: "Intermediate", experience: "Interactive client-side logic, events, and dynamic UI", highlight: "Rich User Experience" },
      { name: "Responsive Design", level: "Advanced", experience: "Mobile-first layouts, breakpoints, and cross-device compatibility", highlight: "Multi-Device UI" },
      { name: "PHP", level: "Intermediate", experience: "Backend web architecture, sessions, and CRUD workflows", highlight: "Server-Side Logic" },
      { name: "MySQL", level: "Intermediate", experience: "Relational tables, schema design, and query execution", highlight: "Data Persistence", primary: true },
    ],
  },
  {
    number: "03.",
    title: "Software & Application Development",
    icon: Cpu,
    cardBorder: "border-emerald-500/35 hover:border-emerald-400/65",
    iconBox: "bg-emerald-500/15 text-emerald-400 border-emerald-500/25",
    badgeStyle: {
      bg: "bg-[#062417]/90",
      text: "text-[#34d399]",
      border: "border-[#065f46]/70",
      hoverBg: "hover:bg-[#0a3523]",
      hoverBorder: "hover:border-[#34d399]/80",
      glow: "hover:shadow-[0_0_15px_rgba(52,211,153,0.2)]",
    },
    skills: [
      { name: "Java Swing", level: "Advanced", experience: "Desktop GUI development, MVC structure, and event handling", highlight: "Desktop Applications" },
      { name: "Flutter", level: "Intermediate", experience: "Cross-platform Android mobile apps and responsive UI", highlight: "Mobile Engineering", primary: true },
      { name: "Database Design", level: "Advanced", experience: "ER modeling, normalization, and relational integrity", highlight: "System Modeling" },
      { name: "OOP", level: "Advanced", experience: "Encapsulation, inheritance, polymorphism, and clean structure", highlight: "Software Architecture" },
      { name: "REST APIs", level: "Intermediate", experience: "HTTP methods, JSON payloads, and client-server integration", highlight: "API Integration" },
      { name: "Git & GitHub", level: "Advanced", experience: "Version control, branching, and collaborative workflows", highlight: "Source Control", primary: true },
    ],
  },
  {
    number: "04.",
    title: "Graphic Design & Creative Tools",
    icon: Palette,
    cardBorder: "border-purple-500/35 hover:border-purple-400/65",
    iconBox: "bg-purple-500/15 text-purple-300 border-purple-500/25",
    badgeStyle: {
      bg: "bg-[#200d36]/90",
      text: "text-[#c084fc]",
      border: "border-[#581c87]/70",
      hoverBg: "hover:bg-[#2c134a]",
      hoverBorder: "hover:border-[#c084fc]/80",
      glow: "hover:shadow-[0_0_15px_rgba(192,132,252,0.2)]",
    },
    skills: [
      { name: "Adobe Photoshop", level: "Advanced", experience: "Photo manipulation, digital assets, and visual retouching", highlight: "Creative Production", primary: true },
      { name: "Logo Design", level: "Advanced", experience: "Brand emblems, identity marks, and visual storytelling", highlight: "Brand Identity" },
      { name: "Poster Design", level: "Advanced", experience: "Visual hierarchy, typography, and promotional compositions", highlight: "Visual Media" },
      { name: "Social Media Design", level: "Advanced", experience: "Engaging campaign visuals, banners, and digital graphics", highlight: "Digital Creative" },
      { name: "Visual Branding", level: "Advanced", experience: "Color systems, typography pairing, and brand consistency", highlight: "Brand Strategy" },
      { name: "UI Design", level: "Intermediate", experience: "User-centered wireframes, layouts, and interface concepts", highlight: "Interface Design", primary: true },
    ],
  },
];

// Deduplicate skills so competencies like JavaScript and PHP appear only once in the overview
const uniqueSkills: SkillItem[] = Array.from(
  new Map(
    skillCategories.flatMap((cat) => cat.skills).map((skill) => [skill.name, skill])
  ).values()
);

const LEVEL_BADGE_STYLES: Record<SkillLevel, string> = {
  Beginner: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  Intermediate: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  Advanced: "bg-primary/15 text-primary border-primary/30",
};

export function TechnicalSkillsSection() {
  const [showOverview, setShowOverview] = useState(false);
  const [showAllSkills, setShowAllSkills] = useState(false);
  const [activeSkill, setActiveSkill] = useState<SkillItem | null>(null);

  const displayedSkills = showAllSkills
    ? uniqueSkills
    : uniqueSkills.filter((s) => s.primary).slice(0, 10);

  return (
    <section className="relative w-full border-y border-border/50 bg-[#020817]">
      
      {/* Top Visual Image Frame: Matched to About Me Image Size (Zero Cards Overlapping Face) */}
      <div className="relative w-full min-h-[70vh] sm:min-h-[640px] lg:min-h-[780px] overflow-hidden flex items-start">
        {/* Background Skills Image on the Left */}
        <div className="pointer-events-none absolute inset-0 flex justify-center md:justify-start">
          <div
            className="relative h-full w-full md:w-auto flex justify-center md:justify-start"
            style={{
              WebkitMaskImage:
                "linear-gradient(to left, transparent 0%, black 24%, black 100%)",
              maskImage:
                "linear-gradient(to left, transparent 0%, black 24%, black 100%)",
            }}
          >
            <img
              src="/images/skills-bg.jpg"
              alt="Fekadu Markos Technical Expertise Workspace"
              style={{ opacity: 0.65 }}
              className="h-full w-auto max-w-full object-contain object-top md:object-left -translate-x-4 sm:-translate-x-6"
            />
          </div>
          {/* Subtle Top, Bottom & Right Vignette for Title Readability */}
          <div className="absolute inset-0 bg-gradient-to-l from-[#020817] via-[#020817]/80 md:via-[#020817]/35 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#020817]/60 via-transparent to-[#020817]" />
        </div>

        {/* Section Header Positioned Toward Top-Right */}
        <div className="relative z-10 container mx-auto max-w-6xl px-4 sm:px-6 pt-8 sm:pt-12 pb-8 flex justify-end">
          <div className="w-full max-w-xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/15 px-3.5 py-1 text-xs font-extrabold uppercase tracking-widest text-primary font-mono backdrop-blur-sm">
              03. TECHNICAL EXPERTISE
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              Technical Skills &amp; Technologies
            </h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              A diverse collection of technical and creative skills developed through academic learning, practical projects, and continuous exploration of modern technologies.
            </p>
            <div className="pt-1">
              <Link
                href="/skills"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary hover:underline"
              >
                Explore Full Matrix
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 2x2 Grid: Completely Outside & Below the Image Frame */}
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 pb-8 sm:pb-10 pt-6 space-y-6">
        {/* Overview Heading */}
        <div className="space-y-1.5">
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            My Technical Skill Set
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
            Explore the technologies, development tools, and creative disciplines I use to transform ideas into functional digital solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
          {skillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.number}
                className={`group rounded-2xl border ${category.cardBorder} bg-[#040914]/85 backdrop-blur-md p-4 sm:p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between space-y-3.5`}
              >
                {/* Category Title with Icon Box */}
                <div className="flex items-center gap-2.5">
                  <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${category.iconBox}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-white tracking-tight leading-snug">
                    <span className="font-mono text-slate-400 mr-1">{category.number}</span>
                    {category.title}
                  </h3>
                </div>

                {/* Badges / Pills Row */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {category.skills.map((skill) => {
                    const isSelected = activeSkill?.name === skill.name;
                    return (
                      <button
                        key={skill.name}
                        onClick={() => setActiveSkill(isSelected ? null : skill)}
                        type="button"
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all duration-200 cursor-pointer ${category.badgeStyle.bg} ${category.badgeStyle.text} border ${category.badgeStyle.border} ${category.badgeStyle.hoverBg} ${category.badgeStyle.hoverBorder} ${category.badgeStyle.glow} ${
                          isSelected ? "ring-2 ring-primary ring-offset-2 ring-offset-background scale-105" : ""
                        }`}
                        title={`Click to view experience with ${skill.name}`}
                      >
                        <span>{skill.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Skill Quick Detail Card (if clicked) */}
        {activeSkill && (
          <div className="rounded-xl border border-primary/40 bg-primary/5 p-4 sm:p-5 transition-all">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2 flex-wrap">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-sm sm:text-base font-bold text-foreground">
                  {activeSkill.name}
                </span>
                <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${LEVEL_BADGE_STYLES[activeSkill.level]}`}>
                  {activeSkill.level}
                </span>
                <span className="text-[11px] text-muted-foreground font-mono">
                  (Self-assessed)
                </span>
              </div>
              <button
                onClick={() => setActiveSkill(null)}
                className="text-xs text-muted-foreground hover:text-foreground self-end sm:self-auto cursor-pointer"
              >
                Close ✕
              </button>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              <strong className="text-foreground font-medium">Practical Experience: </strong>
              {activeSkill.experience} — <span className="text-primary font-medium">{activeSkill.highlight}</span>
            </p>
          </div>
        )}

        {/* Expandable Technical Skills & Proficiency Toggle */}
        <div className="pt-2 flex flex-col items-center justify-center space-y-2">
          <button
            onClick={() => setShowOverview(!showOverview)}
            type="button"
            className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-secondary/80 px-5 py-2.5 text-xs sm:text-sm font-semibold text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 shadow-md group cursor-pointer"
            aria-label="Toggle Technical Skills & Proficiency"
          >
            <span>{showOverview ? "Hide Technical Skills & Proficiency" : "Technical Skills & Proficiency"}</span>
            {showOverview ? (
              <ChevronUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
            ) : (
              <ChevronDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            )}
          </button>
        </div>

        {/* Collapsible Technical Skills & Proficiency Panel */}
        {showOverview && (
          <div className="mt-4 pt-6 border-t border-border/50 animate-in fade-in slide-in-from-top-3 duration-300 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div className="space-y-1">
                <h4 className="text-base sm:text-lg font-bold text-foreground">
                  Skills &amp; Proficiency Levels
                </h4>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  An overview of my current technical capabilities, practical experience, and areas of continued development.
                </p>
              </div>
              <span className="text-xs text-primary font-medium font-mono shrink-0">
                {uniqueSkills.length} Technical Competencies
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {displayedSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="rounded-xl border border-border/60 bg-card/60 p-4 space-y-1.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-foreground flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                      {skill.name}
                    </span>
                    <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${LEVEL_BADGE_STYLES[skill.level]}`}>
                      {skill.level}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed pl-6">
                    {skill.experience}
                  </p>
                </div>
              ))}
            </div>

            {/* Show All Skills Toggle + Footer Note */}
            <div className="flex flex-col items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setShowAllSkills(!showAllSkills)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-secondary/70 px-4 py-2 text-xs font-semibold text-foreground hover:bg-secondary transition cursor-pointer"
              >
                {showAllSkills
                  ? "Show Primary Skills Only"
                  : `Show All ${uniqueSkills.length} Skills`}
              </button>
              <p className="text-xs text-muted-foreground text-center max-w-2xl">
                My proficiency levels represent my current self-assessment, based on practical experience, project work, and continuous learning.
              </p>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
