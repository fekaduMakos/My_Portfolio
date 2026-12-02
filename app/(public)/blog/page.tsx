import Link from "next/link";
import { BookOpen, Calendar, ArrowRight } from "lucide-react";
import { getAllPosts } from "@/lib/supabase/posts";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Insights & Articles | Fekadu Markos",
  description:
    "Technical articles, software engineering notes, and creative design insights by Fekadu Markos.",
};

export default async function BlogPage() {
  const posts = await getAllPosts(true);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-8 sm:py-16 sm:px-6">
      <div className="mb-8 sm:mb-12">
        <span className="text-xs font-extrabold uppercase tracking-widest text-primary font-mono">
          INSIGHTS &amp; ARTICLES
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight mt-1">
          Engineering &amp; Design Insights
        </h1>
        <p className="mt-2 text-sm sm:text-base text-muted-foreground">
          Notes, tutorials, and lessons learned from building software applications and creative designs.
        </p>
      </div>

      {posts.length === 0 ? (
        <div className="rounded-2xl border border-border bg-card p-10 text-center space-y-3">
          <BookOpen className="h-10 w-10 text-muted-foreground mx-auto" />
          <h2 className="text-lg font-bold text-foreground">
            Articles Coming Soon
          </h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Publish articles from the Admin Dashboard and they will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 transition hover:border-primary/50 hover:-translate-y-0.5 shadow-sm space-y-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5" />
                  {new Date(post.created_at).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {post.title}
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {post.summary}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-border/40">
                <div className="flex flex-wrap gap-1.5">
                  {post.tags?.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-secondary px-2 py-0.5 text-[11px] font-mono text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                  Read
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
