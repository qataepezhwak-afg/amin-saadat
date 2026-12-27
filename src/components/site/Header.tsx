import { Link } from "@tanstack/react-router";
import { useContent } from "@/lib/content";

export function Header() {
  const {site}=useContent();
  const link = "rounded-full px-3 py-2 text-sm font-bold text-foreground/80 hover:bg-secondary sm:px-4";
  const active = { className: "bg-primary text-primary-foreground hover:bg-primary" };
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <img src={site.mark} alt="AS Group" width={76} height={40} className="h-10 w-auto shrink-0" />
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-base font-black text-primary">{site.name}</span>
            <span className="block truncate text-[11px] font-medium text-accent" dir="ltr">{site.englishName}</span>
          </span>
        </Link>
        <nav aria-label="منوی اصلی" className="ms-auto flex gap-1">
          <Link to="/" className={link} activeProps={active} activeOptions={{ exact: true }}>{site.homeLabel}</Link>
          <Link to="/bazarcha" className={link} activeProps={active}>{site.marketLabel}</Link>
          <Link to="/karagah" className={link} activeProps={active}>{site.workersLabel}</Link>
        </nav>
      </div>
    </header>
  );
}
