import { Inbox, Send, FileText, ShieldCheck } from "lucide-react";

export const exampleAddresses = [
  "info@yourbusiness.co.zw",
  "sales@yourbusiness.co.zw",
  "accounts@yourbusiness.co.zw",
  "support@yourbusiness.co.zw",
];

/** Illustrative webmail window built in markup. No real customer data. */
export function WebmailMock() {
  return (
    <div
      className="overflow-hidden rounded-2xl border border-white/15 bg-card text-foreground shadow-xl"
      role="img"
      aria-label="Illustration of a webmail window showing four mailboxes on a custom business domain."
    >
      <div className="flex items-center gap-2 border-b border-border bg-secondary px-4 py-3" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        <span className="ml-3 truncate rounded-md bg-card px-3 py-1 text-xs text-muted-foreground">
          webmail.yourbusiness.co.zw
        </span>
      </div>
      <div className="grid sm:grid-cols-[170px_1fr]" aria-hidden="true">
        <div className="hidden border-r border-border bg-secondary/50 p-4 sm:block">
          <p className="text-xs font-semibold text-muted-foreground">Folders</p>
          <ul className="mt-3 space-y-1 text-sm">
            <li className="flex items-center gap-2 rounded-lg bg-card px-2.5 py-2 font-medium shadow-sm">
              <Inbox className="h-4 w-4 text-primary" /> Inbox
            </li>
            <li className="flex items-center gap-2 px-2.5 py-2 text-muted-foreground"><Send className="h-4 w-4" /> Sent</li>
            <li className="flex items-center gap-2 px-2.5 py-2 text-muted-foreground"><FileText className="h-4 w-4" /> Drafts</li>
            <li className="flex items-center gap-2 px-2.5 py-2 text-muted-foreground"><ShieldCheck className="h-4 w-4" /> Spam</li>
          </ul>
        </div>
        <div className="p-5">
          <p className="text-xs font-semibold text-muted-foreground">Mailboxes on your domain</p>
          <ul className="mt-3 divide-y divide-border">
            {exampleAddresses.map((a, i) => (
              <li key={a} className="flex items-center gap-3 py-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-kuber-cyan text-sm font-semibold uppercase text-white">
                  {a[0]}
                </span>
                <span className="min-w-0 flex-1 truncate font-mono text-sm">{a}</span>
                {i === 0 && <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
