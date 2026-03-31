import Link from "next/link";

import { getDictionary } from "@/src/lib/dictionary";
import { getCurrentLocale } from "@/src/lib/server-locale";

export default async function NotFound() {
  const locale = await getCurrentLocale();
  const dictionary = getDictionary(locale);

  return (
    <main className="page">
      <section className="page-hero">
        <div className="page-copy">
          <span className="eyebrow">{dictionary.notFound.eyebrow}</span>
          <h1>{dictionary.notFound.title}</h1>
          <p className="lede">{dictionary.notFound.body}</p>
          <div className="cta-row">
            <Link className="button" href="/">
              {dictionary.notFound.home}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
