import Link from "next/link";
import { localeHomePath } from "@/utils/locale-home-path";

export function LanguageSwitcher({ locale }: { locale: string }) {
  const isDari = locale === "fa-AF";

  return (
    <div
      className="locale-switch"
      role="group"
      aria-label={isDari ? "زبان وب‌سایت" : "Website language"}
      dir="ltr"
    >
      <Link
        href={localeHomePath("en")}
        scroll={false}
        hrefLang="en"
        lang="en"
        aria-label="English"
        aria-current={isDari ? undefined : "page"}
      >
        <span className="locale-long">English</span>
        <span className="locale-short" aria-hidden="true">EN</span>
      </Link>
      <Link
        href={localeHomePath("fa-AF")}
        scroll={false}
        hrefLang="fa-AF"
        lang="fa-AF"
        dir="rtl"
        aria-current={isDari ? "page" : undefined}
      >
        دری
      </Link>
    </div>
  );
}
