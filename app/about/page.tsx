import styles from "./about.module.css";
import { TopTraderBadge } from "@/components/top-trader-badge";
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
        <div>
          <p className="about-introduction">OddsParse Lab is an independent, multi-strategy quantitative trading group specializing in high-frequency trading. We develop high-frequency arbitrage and market-making strategies for prediction markets, combining proprietary pricing models with low-latency execution.</p>
          <div className={styles.tradingProfiles}>
            <p className={styles.tradingLabel}>Trading on Kalshi</p>
            <div className={styles.accountRow}>
              <span className={styles.accountWithBadge}>
              <span className={styles.accountName}><span className={styles.accountAt}>@</span><a href="https://kalshi.com/ideas/profiles/OddsParse" target="_blank" rel="noopener noreferrer">OddsParse</a></span>
              <TopTraderBadge className={styles.traderBadge}>
                <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <defs>
                    <filter id="about-trader-star" x="0" y="0" width="12" height="12" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                      <feOffset in="SourceAlpha" dy="3" />
                      <feGaussianBlur stdDeviation="0.9" />
                      <feComposite in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="highlightShape" />
                      <feFlood floodColor="#FFFFFF" />
                      <feComposite in2="highlightShape" operator="in" result="highlight" />
                      <feGaussianBlur in="SourceAlpha" stdDeviation="1.3" />
                      <feComposite in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="glowShape" />
                      <feFlood floodColor="#00DD94" />
                      <feComposite in2="glowShape" operator="in" result="glow" />
                      <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="highlight" /><feMergeNode in="glow" /></feMerge>
                    </filter>
                  </defs>
                  <path d="M6.4706 0.3545C6.3192-0.1181 5.6805-0.1182 5.5292 0.3545L4.8406 2.507C4.6639 3.0595 4.7357 3.6615 5.0375 4.1569L8.3056 9.5214C8.4345 9.7329 8.1389 9.9442 7.9804 9.7538L3.9291 4.8881C3.5449 4.4268 2.9738 4.1624 2.3735 4.168L0.4929 4.1855C0.0166 4.19-0.1809 4.8262 0.2019 5.123L2.99 7.2841C3.1601 7.416 3.2314 7.6469 3.1678 7.8583L2.1258 11.3221C1.9829 11.7977 2.4997 12.1906 2.8875 11.9012L5.7118 9.7928C5.8841 9.6642 6.1156 9.6644 6.288 9.7928L9.1133 11.9012C9.501 12.1903 10.0177 11.7975 9.875 11.3221L8.832 7.8583C8.7684 7.6468 8.8405 7.416 9.0107 7.2841L11.7979 5.123C12.1806 4.8263 11.9839 4.1903 11.5079 4.1855L8.039 4.1533C7.8274 4.1513 7.6395 4.0088 7.5722 3.7988L6.4706 0.3545Z" fill="#00B67A" filter="url(#about-trader-star)" />
                </svg>
                <span aria-hidden="true" className={styles.traderBadgeText}>TOP</span>
              </TopTraderBadge>
              </span>
              <span className={styles.accountName}><span className={styles.accountAt}>@</span><a href="https://kalshi.com/ideas/profiles/qfy.odds" target="_blank" rel="noopener noreferrer">qfy.odds</a></span>
            </div>
          </div>
        </div>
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
