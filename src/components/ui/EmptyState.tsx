import { ButtonLink } from "./Button";

/** Cream moment. Ink text on cream; buttons on cream are ink, never orange. */
export function EmptyState({ title, body, action, art }: {
  title: string; body: string; action?: { label: string; href: string }; art?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-lg bg-cream px-6 py-8 text-center text-ink">
      {art}
      <h2 className="text-h2">{title}</h2>
      <p className="max-w-xs text-sm text-on-cream-2">{body}</p>
      {action && <ButtonLink href={action.href} variant="ink" className="mt-2">{action.label}</ButtonLink>}
    </div>
  );
}
