export default function ArticleKeyTakeaways({ items }) {
  return (
    <aside className="not-prose my-8 rounded-2xl border border-ink/10 bg-white p-5 shadow-paper sm:p-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ember">Dit moet je weten</p>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-ink-700">
            <span className="mt-2 h-px w-3 shrink-0 bg-ember" aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
