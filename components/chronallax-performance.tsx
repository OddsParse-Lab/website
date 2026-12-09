import { chronallaxSnapshot as data } from "@/lib/performance-snapshots";

export function ChronallaxPerformance() {
  const average = data?.averageDailyReturn;
  const startDate = data?.startDate;
  const since = startDate ? new Intl.DateTimeFormat("en-US", {
    month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
  }).format(new Date(`${startDate}T00:00:00Z`)) : null;
  const updated = data ? new Intl.DateTimeFormat("en-US", {
    month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "UTC",
  }).format(new Date(data.updatedAt)) : null;
  return <>
    <div className="chronallax-result">
      <div className="chronallax-returns">
        <div>
          <span className="result-label">Average daily return</span>
          <p className="result-number">{average != null ? <>{average.toFixed(2)}<span>%</span></> : "—"}</p>
        </div>
        <div>
          <span className="result-label">Sharpe ratio</span>
          <p className="result-number">{data?.sharpeRatio != null ? data.sharpeRatio.toFixed(2) : "—"}</p>
        </div>
      </div>
    </div>
    <dl className="chronallax-metrics">
      <div><dt>Decision latency · p50</dt><dd>39.3 <span>μs</span></dd></div>
      <div><dt>End-to-end order latency · p50</dt><dd>2.1 <span>ms</span></dd></div>
      <div><dt>Markets monitored in parallel</dt><dd>98,408</dd></div>
    </dl>
    <div className="project-note"><p>
      Daily return is based on realized profit relative to peak capital in use that day.<br />
      <span>{startDate && <>Since <time dateTime={startDate}>{since}</time> · </>}Snapshot <time dateTime={data.updatedAt}>{updated} UTC</time></span>
    </p></div>
  </>;
}
