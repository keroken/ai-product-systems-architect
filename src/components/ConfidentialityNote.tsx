export function ConfidentialityNote({ children }: { children: string }) {
  return (
    <aside className="border-l-2 border-accent pl-5 text-sm leading-7 text-muted" aria-label="Confidentiality note">
      <p className="font-semibold text-foreground">About the level of detail</p>
      <p className="mt-2">{children}</p>
    </aside>
  );
}
