import styles from "./about.module.css";
import { SiteShell } from "@/components/site-shell";
import { StructuredData } from "@/components/structured-data";
import { pageMetadata, pageSchema } from "@/lib/site";

const description = "OddsParse Lab develops systematic arbitrage and market-making strategies through independent quantitative research and proprietary trading technology.";
export const metadata = pageMetadata("About - Quantitative Trading & Technology", description, "/about/");

export default function About() {
  return <SiteShell activePage="about">
    <StructuredData data={pageSchema("AboutPage", "About", description, "/about/")} />
    <main id="main" className={`about-editorial ${styles.editorial}`}>
      <div className="about-opening">
        <div className="about-statement">
          <h1>Quantitative trading<br /><em>and technology.</em></h1>
        </div>
        <p className="about-introduction">OddsParse Lab is an independent, multi-strategy quantitative trading group. We bring proprietary research, pricing models and execution technology together, with a primary focus on prediction markets.</p>
      </div>

      <div className="about-activities">
        <section aria-labelledby="research-heading">
          <h2 id="research-heading">Multiple sources of edge</h2>
          <p className="about-body">Our strategies approach markets through relative pricing and fair value. We develop models for systematic arbitrage and market making, drawing on the structure of event contracts and the behavior of liquidity.</p>
          <p className="about-body">Our broader research includes equity factors and systematic equity strategies.</p>
        </section>
        <section aria-labelledby="technology-heading">
          <h2 id="technology-heading">Built for execution</h2>
          <p className="about-body">We build the trading stack in-house, from market-data processing and pricing to order execution. Our Rust engine supports microsecond decisions and millisecond order submission.</p>
          <p className="about-body">Direct control of the stack lets us develop models and execution together, and measure how each strategy performs in live markets.</p>
        </section>
      </div>
    </main>
  </SiteShell>;
}
