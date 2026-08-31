export default function Footer() {
  return (
    <footer className="px-6 pb-32 pt-6 md:px-20">
      <div className="mx-auto flex max-w-5xl flex-col justify-between gap-4 border-t border-[var(--border)] pt-6 text-xs text-[var(--text-faint-2)] sm:flex-row">
        <p>© {new Date().getFullYear()} Aviral Verma</p>
        <p>Designed &amp; Built by Aviral</p>
      </div>
    </footer>
  );
}
