import type { Metadata } from "next";
import { unstable_noStore as noStore } from "next/cache";

import { ResortBrowser } from "@/src/components/resort-browser";
import { listResorts } from "@/src/db/queries";
import { getDictionary } from "@/src/lib/dictionary";
import { getCurrentLocale } from "@/src/lib/server-locale";
import { localizeResort } from "@/src/lib/site-data";

export const metadata: Metadata = {
  title: "Resorts"
};

export default async function ResortsPage() {
  noStore();
  const locale = await getCurrentLocale();
  const dictionary = getDictionary(locale);

  const resorts = await listResorts();
  const localizedResorts = resorts.map((item) => localizeResort(locale, item));

  return (
    <main className="page">
      <section className="page-hero">
        <div className="page-copy">
          <span className="eyebrow">{dictionary.resorts.eyebrow}</span>
          <h1>{dictionary.resorts.title}</h1>
          <p className="lede">{dictionary.resorts.lede}</p>
        </div>
      </section>

      <section className="section split-grid">
        <article className="panel">
          <div className="section-heading">
            <h2>{dictionary.resorts.filtersTitle}</h2>
            <p>{dictionary.resorts.filtersBody}</p>
          </div>
          <div className="timeline-list">
            {dictionary.resorts.filters.map((item) => (
              <div className="timeline-item" key={item.title}>
                <h3>{item.title}</h3>
                <p className="muted">{item.detail}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="panel">
          <div className="section-heading">
            <h2>{dictionary.resorts.seedTitle}</h2>
            <p>{dictionary.resorts.seedBody}</p>
          </div>
          <div className="timeline-list">
            {dictionary.resorts.seedItems.map((item) => (
              <div className="timeline-item" key={item.title}>
                <h3>{item.title}</h3>
                <p className="muted">{item.detail}</p>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="section">
        <div className="section-heading">
          <h2>{dictionary.resorts.initialTitle}</h2>
          <p>{dictionary.resorts.initialBody}</p>
        </div>

        <ResortBrowser locale={locale} resorts={localizedResorts} />
      </section>
    </main>
  );
}
