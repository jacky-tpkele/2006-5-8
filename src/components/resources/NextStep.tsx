import Link from "next/link";
import "./NextStep.css";

type NextStepAction = {
  title: string;
  href: string;
  description: string;
  icon?: string;
  badge?: string;
};

type NextStepProps = {
  title?: string;
  description?: string;
  actions: NextStepAction[];
};

const quote = {
  title: "Request a Quote",
  href: "/resources/buyer-support#upload",
  description: "Send a drawing, label photo or parts list with quantities for pricing.",
};

function ResourceIcon({ href }: { href: string }) {
  const paths: Record<string, string> = {
    "market-access-advisor": "M12 3 4 6v5c0 5 4 8 8 10 4-2 8-5 8-10V6z M8.5 11.5l2.5 2.5 5-5",
    "application-solutions": "M8 3h8v6H8z M12 9v4 M5 16v-3h14v3 M2 16h6v5H2z M16 16h6v5h-6z",
    "buyer-support": "M12 16V3m-5 5 5-5 5 5 M4 14v6h16v-6",
    faq: "M3 4h18v13H9l-5 4v-4H3z M9 9a3 3 0 1 1 4 2.8V12 M13 14.5v.1",
  };
  const key = href.split(/[?#]/)[0].split("/").pop() || "";
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[key] ?? "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14"} />
    </svg>
  );
}

export function NextStep({
  title = "Project resources",
  description = "Check requirements and prepare your request.",
  actions,
}: NextStepProps) {
  const resources = actions.some(a => a.href === quote.href || a.href === `/ru${quote.href}`)
    ? actions : [...actions, quote];
  return (
    <section className="next-step-section" id="guide-resources" aria-labelledby="resource-heading">
      <div className="next-step-header">
        <h2 id="resource-heading">{title}</h2>
        <p>{description}</p>
      </div>
      <div className="next-step-grid">
        {resources.map(action => (
          <Link key={action.href} href={action.href} className="next-step-card">
            <ResourceIcon href={action.href} />
            <h3>{action.title}</h3>
            <span aria-hidden="true">→</span>
            <p>{action.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
