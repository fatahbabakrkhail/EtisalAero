import { Globe } from "lucide-react";
import Link from "next/link";
import { localeHomePath } from "@/utils/locale-home-path";

export function LanguageSwitcher({ locale }: { locale: string }) {
  const isDari = locale === "fa-AF";
  const target = isDari ? "en" : "fa-AF";

  return (
    <Link
      className="control"
      href={localeHomePath(target)}
      hrefLang={target}
      aria-label={isDari ? "تغییر زبان به انگلیسی" : "Switch to Dari"}
    >
      <Globe aria-hidden="true" />
      <span className="language-target" lang={target} dir={isDari ? "ltr" : "rtl"}>
        {isDari ? "English" : "دری"}
      </span>
    </Link>
  );
}
