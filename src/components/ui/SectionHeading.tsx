/** "(02) Skills" eyebrow + a large split-line heading, with optional intro on the right. */
export function SectionHeading({
  index,
  kicker,
  title,
  accent,
  intro,
  id,
}: {
  index: string;
  kicker: string;
  title: string;
  /** Last words rendered in the italic serif accent. */
  accent?: string;
  intro?: string;
  id: string;
}) {
  return (
    <header className="mb-16 grid gap-8 md:mb-24 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-8">
        <p className="eyebrow mb-6" data-reveal="fade">
          <span className="text-electric">({index})</span>
          <span className="h-px w-10 bg-line-strong" aria-hidden />
          {kicker}
        </p>
        <h2 id={id} data-reveal="lines" className="text-[length:var(--text-section)] font-bold uppercase text-paper">
          {title} {accent && <span className="serif-accent normal-case text-electric-soft">{accent}</span>}
        </h2>
      </div>
      {intro && (
        <p data-reveal="up" className="max-w-md text-base leading-relaxed text-mute lg:col-span-4 lg:justify-self-end">
          {intro}
        </p>
      )}
    </header>
  );
}
