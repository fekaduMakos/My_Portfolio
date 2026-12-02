import { Mail, Clock } from "lucide-react";
import { getAllMessages } from "@/lib/supabase/messages";

export const dynamic = "force-dynamic";

export default async function AdminInboxPage() {
  const messages = await getAllMessages();

  return (
    <div className="max-w-5xl space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
            Inquiries &amp; Leads
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Review incoming messages submitted by recruiters, clients, and collaborators.
          </p>
        </div>
        <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary self-start sm:self-auto">
          {messages.length} {messages.length === 1 ? "Message" : "Messages"}
        </span>
      </div>

      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="border-b border-border/50 bg-muted/40 px-4 sm:px-6 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Contact Submissions
        </div>

        {messages.length === 0 ? (
          <div className="p-8 sm:p-12 text-center text-sm text-muted-foreground">
            <Mail className="mx-auto h-8 w-8 text-muted-foreground/50 mb-2" />
            <p className="font-medium text-foreground">
              No messages received yet.
            </p>
            <p className="text-xs text-muted-foreground/75 mt-1 max-w-sm mx-auto">
              When recruiters use your public contact form, their inquiries will appear here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className="p-4 sm:p-6 space-y-2.5 transition hover:bg-muted/30"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-foreground">
                      {msg.name}
                    </span>
                    <a
                      href={`mailto:${msg.email}`}
                      className="text-xs text-primary hover:underline font-mono"
                    >
                      {msg.email}
                    </a>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground font-mono">
                    <Clock className="h-3 w-3" />
                    {new Date(msg.created_at).toLocaleString()}
                  </span>
                </div>

                {msg.subject && (
                  <p className="text-xs sm:text-sm font-semibold text-foreground/90">
                    Subject: {msg.subject}
                  </p>
                )}

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed whitespace-pre-line rounded-lg bg-background/60 border border-border/60 p-3">
                  {msg.message}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
