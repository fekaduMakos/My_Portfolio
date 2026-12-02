import { Briefcase, Calendar, MapPin } from "lucide-react";
import { getAllExperiences } from "@/lib/supabase/experiences";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Journey & Experience | Fekadu Markos",
  description:
    "Education, software development milestones, and creative design journey of Fekadu Markos.",
};

export default async function ExperiencePage() {
  const experiences = await getAllExperiences();

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 sm:py-16 sm:px-6">
      <div className="mb-8 sm:mb-12">
        <span className="text-xs font-extrabold uppercase tracking-widest text-primary font-mono">
          JOURNEY &amp; MILESTONES
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight mt-1">
          Education &amp; Development Journey
        </h1>
        <p className="mt-2 text-sm sm:text-base text-muted-foreground">
          My path in Software Engineering, Full-Stack Development, and Creative Graphic Design.
        </p>
      </div>

      <div className="space-y-8 sm:space-y-12 border-l-2 border-border/60 pl-4 sm:pl-6 ml-2 sm:ml-4">
        {experiences.length > 0 ? (
          experiences.map((exp) => (
            <div key={exp.id} className="relative">
              <div className="absolute -left-[23px] sm:-left-[31px] top-1.5 h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-full border-2 border-primary bg-background" />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2">
                <h3 className="text-lg sm:text-xl font-bold text-foreground">
                  {exp.role}
                </h3>
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5" />
                  {exp.start_date} — {exp.is_current ? "Present" : exp.end_date || ""}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-primary font-medium mt-1">
                <span className="flex items-center gap-1.5">
                  <Briefcase className="h-3.5 w-3.5" /> {exp.company}
                </span>
                <span className="text-muted-foreground">•</span>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" /> {exp.location}
                </span>
              </div>

              {exp.description && exp.description.length > 0 && (
                <ul className="mt-4 list-disc pl-4 sm:pl-5 space-y-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {exp.description.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              )}

              {exp.technologies && exp.technologies.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-secondary px-2 py-0.5 text-xs font-mono text-secondary-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="relative">
            <div className="absolute -left-[23px] sm:-left-[31px] top-1.5 h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-full border-2 border-primary bg-background" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2">
              <h3 className="text-lg sm:text-xl font-bold">
                Software Engineering Student &amp; Full-Stack Developer
              </h3>
              <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Calendar className="h-3.5 w-3.5" /> Ongoing
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-primary font-medium mt-1">
              <span className="flex items-center gap-1.5">
                <Briefcase className="h-3.5 w-3.5" /> Academic &amp; Independent Projects
              </span>
              <span className="text-muted-foreground">•</span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <MapPin className="h-3 w-3" /> Remote / On-site
              </span>
            </div>

            <ul className="mt-4 list-disc pl-4 sm:pl-5 space-y-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
              <li>
                Building desktop, mobile, and web applications using Java, Java Swing, Python, PHP, MySQL, and Flutter.
              </li>
              <li>
                Designing responsive user interfaces, logos, posters, and brand identities using Adobe Photoshop and modern UI design practices.
              </li>
              <li>
                Continuously learning software architecture, database design, and REST APIs.
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
