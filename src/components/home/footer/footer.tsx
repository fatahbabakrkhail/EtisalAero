import { ArrowUp } from "lucide-react";
import Image from "next/image";
import type { getTranslations } from "next-intl/server";
import { HomeNavigation } from "@/components/home-navigation";

const socialIcons = [
  { name: "Facebook", path: "M14 21v-8h2.7l.4-3H14V8c0-.9.3-1.5 1.6-1.5h1.7V3.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H8v3h2.6v8z" },
  { name: "LinkedIn", path: "M5 8.5h3.3v12H5zm1.65-5.3a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8zM11 8.5h3.1v1.6h.1c.5-.9 1.6-1.9 3.3-1.9 3.5 0 4.2 2.3 4.2 5.4v6.9h-3.3v-6.1c0-1.5 0-3.2-2-3.2s-2.2 1.5-2.2 3.1v6.2H11z" },
];

export function Footer({
  footer,
  officeLabel,
  tagline,
  headline,
}: {
  footer: Awaited<ReturnType<typeof getTranslations<"Footer">>>;
  officeLabel: string;
  tagline: string;
  headline: string;
}) {
  return (
    <footer className="contact-footer">
      <div className="frame">
        <div className="footer-main">
          <div className="footer-identity">
            <a className="brand" href="#top">
              <Image src="/brand/logo.png" alt={footer("brand")} width={1398} height={564} sizes="99px" />
            </a>
            <ul className="socials" aria-label={footer("social")}>
              <li>
                <svg viewBox="0 0 24 24" role="img" aria-label={socialIcons[0].name}>
                  <path fill="currentColor" d={socialIcons[0].path} />
                </svg>
              </li>
              <li>
                <svg viewBox="0 0 24 24" role="img" aria-label="Instagram">
                  <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.9" />
                  <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.9" />
                  <circle cx="17.5" cy="6.7" r="1.15" fill="currentColor" />
                </svg>
              </li>
              <li>
                <svg viewBox="0 0 24 24" role="img" aria-label={socialIcons[1].name}>
                  <path fill="currentColor" d={socialIcons[1].path} />
                </svg>
              </li>
            </ul>
            <h2 className="footer-headline">{headline}</h2>
            <address className="footer-office">
              {officeLabel} · {footer("location")}
            </address>
          </div>
          <div className="footer-columns">
            <nav className="footer-column" aria-label={footer("navigation")}>
              <h3>{footer("navigation")}</h3>
              <HomeNavigation t={footer} />
            </nav>
            <div className="footer-column contact">
              <h3>{footer("contact")}</h3>
              <a href="tel:+93786122221" dir="ltr">+93 786 122 221</a>
              <a href="mailto:sales@etisalaero.com" dir="ltr">sales@etisalaero.com</a>
              <a href="mailto:ops@etisalaero.com" dir="ltr">ops@etisalaero.com</a>
            </div>
          </div>
        </div>
        <div className="footer-statement">
          <span aria-hidden="true" className="footer-wordmark">{footer("brand")}</span>
          <div className="footer-statement-content">
            <p>{tagline}</p>
            <a className="footer-back-to-top" href="#top" aria-label={footer("backToTop")}>
              <ArrowUp aria-hidden="true" />
            </a>
          </div>
        </div>
        <p className="footer-copyright">© 2026 {footer("brand")}</p>
      </div>
    </footer>
  );
}
