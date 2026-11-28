import { portfolio } from "@/data/portfolio";
import { MotionLink } from "@/components/motion-wrappers";

export function SiteFooter() {
  return (
    <footer className="site-footer section-wrap">
      <MotionLink className="wordmark" href="#top"><span className="wordmark-mark">{portfolio.name.slice(0, 1)}</span><span>{portfolio.name}</span></MotionLink>
      <p>{portfolio.role} <span>·</span> <MotionLink href={`mailto:${portfolio.email}`}>{portfolio.email}</MotionLink></p>
      <span className="footer-copyright">© {portfolio.copyrightYear} {portfolio.name}</span>
    </footer>
  );
}
