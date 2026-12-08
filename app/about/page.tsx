import Link from "next/link";
import { SiteShell } from "@/components/site-shell";
import { StructuredData } from "@/components/structured-data";
import { pageMetadata, pageSchema } from "@/lib/site";

const description = "How OddsParse Lab trades event markets through spread arbitrage and market making, with proprietary pricing models and execution systems built in Rust.";
export const metadata = pageMetadata("The Firm - Quantitative Research and Trading", description, "/about/");

export default function About() {
  return <SiteShell activePage="about">
    <StructuredData data={pageSchema("AboutPage", "About", description, "/about/")} />
    <main id="main" className="about-editorial">
      <div className="about-opening">
        <div className="about-statement">
          <h1>A focus on<br /><em>event markets.</em></h1>
        </div>
        <p className="about-introduction">We are an independent quantitative trading group. An event contract pays according to a defined outcome. That structure lets us approach the same market from two directions. We study how contracts should price relative to one another, and what an individual outcome is worth.</p>
      </div>

      <div className="about-activities">
        <section aria-labelledby="research-heading">
          <h2 id="research-heading">Trading approach</h2>
          <p className="about-body">Chronallax looks for spreads between contracts whose payouts are linked. The opportunity depends on the relationship between their settlement terms and the prices available on each leg.</p>
          <p className="about-body">Anachron estimates fair value for individual contracts and quotes against that estimate. Here the central questions are what inventory a fill leaves us holding and how the price moves after we trade.</p>
        </section>
        <section aria-labelledby="technology-heading">
          <h2 id="technology-heading">Research and execution</h2>
          <p className="about-body">Our Rust execution stack processes market data, evaluates trading decisions, and submits orders. We measure decision time and end-to-end order latency separately so we can see where an opportunity is lost.</p>
          <p className="about-body">Our research has also covered equity factors and systematic equity strategies. Event markets remain our primary focus. We publish selected studies of pricing, liquidity, and live execution in our <Link href="/blog/">research journal</Link>.</p>
        </section>
      </div>
    </main>
  </SiteShell>;
}
