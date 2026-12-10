import { ArrowUp } from "lucide-react";
import { Suspense } from "react";
import { io } from "next/cache";
import type { getTranslations } from "next-intl/server";
import { HomeNavigation } from "@/components/home-navigation";

async function CurrentYear() {
  await io();
  return new Date().getFullYear();
}

const socialIcons = [
  { name: "Facebook", path: "M24 12a12 12 0 1 0-13.88 11.85v-8.39H7.08V12h3.04V9.36c0-3 1.79-4.66 4.52-4.66 1.31 0 2.68.23 2.68.23v2.95h-1.51c-1.49 0-1.95.93-1.95 1.88V12h3.32l-.53 3.46h-2.79v8.39A12 12 0 0 0 24 12Z" },
];

export function Footer({
  footer,
  officeLabel,
}: {
  footer: Awaited<ReturnType<typeof getTranslations<"Footer">>>;
  officeLabel: string;
}) {
  return (
    <footer className="contact-footer">
      <div className="frame">
        <div className="footer-main">
          <div className="footer-identity">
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
                <a href="https://wa.me/93786122221" aria-label="WhatsApp">
                  <svg viewBox="0 0 24 24" role="img" aria-hidden="true">
                    <path fill="currentColor" d="M20.5 3.5A11.9 11.9 0 0 0 12 .01 11.98 11.98 0 0 0 1.7 18.1L.1 24l6.1-1.6A11.98 11.98 0 0 0 24 12a11.9 11.9 0 0 0-3.5-8.5ZM12 21.9c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.6.9 1-3.5-.2-.4A9.9 9.9 0 1 1 12 21.9Zm5.4-7.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.8-.7-1.4-1.6-1.6-1.9-.2-.3 0-.4.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.1-.7-1.5-1-2-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.7 1.1 2.9c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.7.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.3.2-.7.2-1.2.2-1.3-.1-.2-.3-.3-.6-.4Z" />
                  </svg>
                </a>
              </li>
            </ul>
            <h2 className="footer-headline">
              <span>{footer("headline.lead")}</span>
              <span>{footer("headline.detail")}</span>
            </h2>
            <address className="footer-office">
              <span>{officeLabel} {footer("locationFirst")}</span>
              <span>{footer("locationSecond")}</span>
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
              <a href="tel:+93777790098" dir="ltr">+93 777 790 098</a>
              <a href="tel:+93781555055" dir="ltr">+93 781 555 055</a>
              <a href="mailto:sales@etisalaero.com" dir="ltr">sales@etisalaero.com</a>
              <a href="mailto:ops@etisalaero.com" dir="ltr">ops@etisalaero.com</a>
            </div>
          </div>
        </div>
        <div className="footer-statement">
          <span aria-hidden="true" className="footer-wordmark">{footer("brand")}</span>
          <div className="footer-statement-content">
            <p className="footer-caption">
              <span>{footer("brandDescription.lead")}</span>{" "}
              <span>{footer("brandDescription.detail")}</span>
            </p>
            <a className="footer-back-to-top" href="#top" aria-label={footer("backToTop")}>
              <ArrowUp aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-copyright">
            © <Suspense fallback={null}><CurrentYear /></Suspense> {footer("brand")}. {footer("rightsReserved")}
          </p>
          <p className="footer-credit">
            {footer("developedBy")} <a href="mailto:fatahbabakrkhail@gmail.com">{footer("developerName")}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
