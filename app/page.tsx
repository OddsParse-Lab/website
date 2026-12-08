import Link from "next/link";
import { Arrow, SiteShell } from "@/components/site-shell";
import { ResearchGraphic } from "@/components/research-graphic";
import { StructuredData } from "@/components/structured-data";
import { pageMetadata, site } from "@/lib/site";

import { strategies } from "@/lib/strategies";
import styles from "./home.module.css";

export const metadata = pageMetadata("OddsParse Lab - Multi-Strategy Quantitative Trading", site.description, "/");

export default function Home() {
  return <SiteShell>
    <StructuredData data={{ "@context": "https://schema.org", "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, alternateName: site.alternateName, url: `${site.url}/`, description: site.description, inLanguage: "en", publisher: { "@id": `${site.url}/#organization` } }} />
    <main id="main" className={styles.home}>
      <section className={styles.cover} aria-labelledby="home-title">
        <ResearchGraphic />
        <div className={styles.intro}>
          <h1 id="home-title">Systematic trading<br /><em>in event markets.</em></h1>
          <p>OddsParse Lab is a multi-strategy quantitative trading group. We trade relationships between event contracts and make markets in their outcomes.</p>
          <Link href="/about/" className={styles.firmLink}>About the firm <Arrow /></Link>
        </div>
      </section>
      <section className={styles.directory} aria-labelledby="live-title">
        <h2 id="live-title">Live strategies</h2>
        <ul>{strategies.filter(strategy => strategy.status === "Live").map(strategy =>
          <li key={strategy.name}>
            <Link href={`/strategies/#${strategy.name.toLowerCase()}`}>
              <span>{strategy.name}<small>{strategy.category}</small></span><Arrow />
            </Link>
          </li>
        )}</ul>
      </section>
    </main>
  </SiteShell>;
}
