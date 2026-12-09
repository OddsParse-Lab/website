import { ballastSnapshot as data } from "@/lib/performance-snapshots";

const date = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
const datetime = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "UTC" });
const number = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });

export function BallastPerformance() {
  return <div className="ballast-performance">
    <dl className="ballast-metrics">
      <div><dt>Average daily return</dt><dd>{data?.averageDailyReturn != null ? <>{data.averageDailyReturn.toFixed(2)}<span>%</span></> : "—"}</dd></div>
      <div><dt title="Annualized from completed days’ returns on peak capital in use, using √365.">Sharpe ratio</dt><dd>{data?.sharpeRatio != null ? data.sharpeRatio.toFixed(2) : "—"}</dd></div>
      <div><dt>Decision latency · p50</dt><dd>{data?.decisionLatency != null ? <>{number.format(data.decisionLatency)}<span>μs</span></> : "—"}</dd></div>
      <div><dt>Maximum drawdown</dt><dd>{data?.maxDrawdown != null ? <>{data.maxDrawdown.toFixed(1)}<span>%</span></> : "—"}</dd></div>
    </dl>
    <div className="project-note"><p>
      Daily return is based on realized profit relative to peak capital in use that day.<br />
      <span>
        Since <time dateTime={data.liveSince}>{date.format(new Date(data.liveSince))}</time> · Snapshot <time dateTime={data.updatedAt}>{datetime.format(new Date(data.updatedAt))} UTC</time>
      </span>
    </p></div>
  </div>;
}
