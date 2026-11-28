import { portfolio } from "@/data/portfolio";
import { ThemeToggle } from "@/components/theme-toggle";
import { ActiveNav } from "@/components/active-nav";
import { MotionLink } from "@/components/motion-wrappers";

export function SiteHeader() {
  return (
    <header className="site-header">
      <MotionLink className="wordmark" href="#top" aria-label={`${portfolio.name}, home`}>
        <span className="wordmark-mark">{portfolio.name.slice(0, 1)}</span>
        <span>{portfolio.name}</span>
      </MotionLink>
      <ActiveNav items={portfolio.nav} />
      <div className="header-actions">
        <ThemeToggle />
        <MotionLink className="button button-small button-outline header-cta" href="#contact">Let’s talk <span aria-hidden="true">↗</span></MotionLink>
      </div>
    </header>
  );
}
