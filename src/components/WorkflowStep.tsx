type WorkflowStepProps = {
  number: string;
  title: string;
  description: string;
  signal: string;
};

export function WorkflowStep({ number, title, description, signal }: WorkflowStepProps) {
  return (
    <div className="border-t border-black/10 pt-5 dark:border-white/10">
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">{number}</p>
        <p className="text-xs uppercase tracking-[0.18em] text-muted">{signal}</p>
      </div>
      <h3 className="mt-4 text-xl font-semibold text-foreground">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-muted">{description}</p>
    </div>
  );
}
