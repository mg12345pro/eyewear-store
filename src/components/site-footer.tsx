export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#0d0a14]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-[#a1a1aa] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>© {new Date().getFullYear()} LensCraft. Built for adaptive focus.</p>
        <p>Premium adjustable-lens eyewear for modern everyday vision.</p>
      </div>
    </footer>
  );
}
