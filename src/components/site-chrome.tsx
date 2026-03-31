"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { LanguageSwitcher } from "@/src/components/language-switcher";
import { getDictionary } from "@/src/lib/dictionary";
import type { Locale } from "@/src/lib/locale";
import { getNavigation } from "@/src/lib/site-data";

type SiteChromeProps = {
  locale: Locale;
  children: ReactNode;
};

export function SiteChrome({ locale, children }: SiteChromeProps) {
  const dictionary = getDictionary(locale);
  const navigation = getNavigation(locale);
  const pathname = usePathname();

  return (
    <div className="site-shell">
      <header className="topbar">
        <Link className="brand" href="/">
          <span className="brand-mark">STW</span>
          <span className="brand-copy">
            <strong>ski_the_world</strong>
            <small>{dictionary.site.prototype}</small>
          </span>
        </Link>

        <div className="topbar-actions">
          <nav aria-label="Primary" className="nav-list">
            {navigation.map((item) => (
              <Link
                className={pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href)) ? "is-active" : ""}
                key={item.href}
                href={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <LanguageSwitcher locale={locale} />
        </div>
      </header>

      {children}

      <footer className="footer">
        <p>{dictionary.site.footer}</p>
      </footer>
    </div>
  );
}
