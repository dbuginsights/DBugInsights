import { terms } from "@/lib/site";

export function TermsList() {
  return (
    <div className="card-hover rounded-3xl border-2 border-ink bg-card p-6 shadow-hard sm:p-8">
      <h2 className="text-2xl font-extrabold sm:text-3xl">Terms</h2>
      <ul className="mt-4 space-y-2">
        {terms.map((t, i) => (
          <li
            key={t}
            className="group -mx-2 grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 rounded-xl px-2 py-1.5 transition-colors duration-200 hover:bg-secondary/80"
          >
            <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-extrabold transition-transform duration-200 group-hover:scale-110">
              {i + 1}
            </span>
            <span className="min-w-0 pt-0.5">{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
