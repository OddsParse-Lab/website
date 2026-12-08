import styles from "./about.module.css";
import { SiteShell } from "@/components/site-shell";
import { StructuredData } from "@/components/structured-data";
import { pageMetadata, pageSchema } from "@/lib/site";

const description = "OddsParse Lab is an independent quantitative trading group developing high-frequency arbitrage and market-making strategies for prediction markets.";
export const metadata = pageMetadata("About - Quantitative Trading & Technology", description, "/about/");

export default function About() {
  return <SiteShell activePage="about">
    <StructuredData data={pageSchema("AboutPage", "About", description, "/about/")} />
    <main id="main" className={`about-editorial ${styles.editorial}`}>
      <div className="about-opening">
        <div className="about-statement">
          <h1>Quantitative trading<br /><em>and technology.</em></h1>
        </div>
        <p className="about-introduction">OddsParse Lab is an independent, multi-strategy quantitative trading group specializing in high-frequency trading. We develop high-frequency arbitrage and market-making strategies for prediction markets, combining proprietary pricing models with low-latency execution.</p>
      </div>

      <div className="about-activities">
        <section aria-labelledby="research-heading">
          <h2 id="research-heading">Multiple sources of edge</h2>
          <p className="about-body">Our strategies approach markets through relative pricing and fair value. We develop models for systematic arbitrage and market making, drawing on the structure of event contracts and the behavior of liquidity.</p>
          <p className="about-body">Our broader research includes equity factors and systematic equity strategies.</p>
        </section>
        <section aria-labelledby="technology-heading">
          <h2 id="technology-heading">Engineered for speed</h2>
          <p className="about-body">Our trading infrastructure is built in-house in Rust, integrating market data, pricing and order execution. Microsecond decision-making and millisecond order submission turn research into action at market speed.</p>
          <p className="about-body">Direct control of the stack lets us develop models and execution together, and measure how each strategy performs in live markets.</p>
        </section>
      </div>
    </main>
  </SiteShell>;
}
