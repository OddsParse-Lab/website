import { anachronSnapshot as data } from "@/lib/performance-snapshots";
import { AnachronChart } from "./anachron-chart";

const number = new Intl.NumberFormat("en-US");

export function AnachronPerformance({ active }: { active: boolean }) {
  return <div className="anachron-performance">
    <figure className="anachron-figure" aria-labelledby="anachron-curve-label">
      <figcaption className="anachron-chart-heading" id="anachron-curve-label">
        <span>Settled performance</span>
      </figcaption>
      <div className="anachron-chart">
        {data?.curve.length ? active && <AnachronChart points={data.curve} /> : <div className="anachron-chart-empty" role="status">
          <span>No settled results yet.</span>
        </div>}
      </div>
    </figure>
    <dl className="anachron-metrics">
      <div><dt>Maximum drawdown</dt><dd>{data?.maxDrawdown != null ? <>{data.maxDrawdown.toFixed(1)}<span>%</span></> : "—"}</dd></div>
      <div><dt title="Annualized from daily returns on capital using √365; at least two completed UTC days required.">Sharpe ratio</dt><dd>{data?.sharpeRatio != null ? data.sharpeRatio.toFixed(2) : <span className="anachron-pending" aria-label="Not yet available">—</span>}</dd></div>
      <div><dt>Markets settled</dt><dd>{data ? number.format(data.marketsSettled) : "—"}</dd></div>
    </dl>
    <div className="project-note anachron-note"><p>
      Phase I live trading is paused while we refine the strategy and pricing model.
    </p></div>
  </div>;
}
