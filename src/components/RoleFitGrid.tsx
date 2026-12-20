import { roleFits } from "@/content/profile";

export function RoleFitGrid() {
  return (
    <div className="grid border-y border-border md:grid-cols-3">
      {roleFits.map((role, index) => (
        <article
          key={role.title}
          className={`py-8 md:px-7 ${index > 0 ? "border-t border-border md:border-l md:border-t-0" : ""}`}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">0{index + 1}</p>
          <h3 className="mt-4 text-xl font-semibold leading-snug text-foreground">{role.title}</h3>
          <p className="mt-4 text-sm leading-7 text-muted">{role.description}</p>
        </article>
      ))}
    </div>
  );
}
