"use client";

import { useEffect, useMemo, useState } from "react";
import { Chart as ChartJS, LinearScale, LineController, LineElement, PointElement, Filler, type ChartOptions, type Plugin } from "chart.js";
import { Line } from "react-chartjs-2";
import type { AnachronStats } from "@/lib/anachron-stats";

ChartJS.register(LinearScale, LineController, LineElement, PointElement, Filler);

const zeroBaseline: Plugin<"line"> = {
  id: "anachron-zero-baseline",
  beforeDatasetsDraw({ ctx, chartArea, scales }) {
    const y = scales.y.getPixelForValue(0);
    ctx.save();
    ctx.strokeStyle = "#dce0e2";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(chartArea.left, y); ctx.lineTo(chartArea.right, y); ctx.stroke();
    ctx.restore();
  },
};

export function AnachronChart({ points }: { points: AnachronStats["curve"] }) {
  const [reducedMotion, setReducedMotion] = useState(true);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update(); media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  const data = useMemo(() => ({ datasets: [{
    label: "Settled performance", data: points,
    borderColor: "#373d40", borderWidth: 1.8, borderCapStyle: "round" as const,
    borderJoinStyle: "round" as const, cubicInterpolationMode: "monotone" as const,
    fill: "origin", pointRadius: points.length === 1 ? 3 : 0,
    backgroundColor: ({ chart }: { chart: ChartJS }) => {
      if (!chart.chartArea) return "transparent";
      const gradient = chart.ctx.createLinearGradient(0, chart.chartArea.top, 0, chart.chartArea.bottom);
      gradient.addColorStop(0, "rgba(80, 90, 98, .12)");
      gradient.addColorStop(1, "rgba(80, 90, 98, 0)");
      return gradient;
    },
  }] }), [points]);
  const options = useMemo<ChartOptions<"line">>(() => {
    const first = points[0].x, last = points[points.length - 1].x;
    const low = points.reduce((min, point) => Math.min(min, point.y), 0);
    const high = points.reduce((max, point) => Math.max(max, point.y), 0);
    const minimum = Math.floor(low / 25) * 25, maximum = Math.ceil(high / 25) * 25 || (low === 0 ? 25 : 0);
    // Keep the full stroke inside the plot, including peaks exactly on a scale bound.
    const verticalPadding = (maximum - minimum) * 0.08;
    return {
      responsive: true, maintainAspectRatio: false, parsing: false, normalized: true,
      animation: reducedMotion ? false : { duration: 700, easing: "easeOutQuart" },
      transitions: { resize: { animation: { duration: 0 } } },
      events: [],
      layout: { padding: { top: 6, right: 4 } },
      scales: {
        x: { type: "linear", display: false, min: first, max: last === first ? first + 3600000 : last },
        y: { type: "linear", display: false, min: minimum - verticalPadding, max: maximum + verticalPadding },
      },
      plugins: {
        legend: { display: false },
        tooltip: { enabled: false },
      },
    };
  }, [points, reducedMotion]);
  return <Line data={data} options={options} plugins={[zeroBaseline]} role="img"
    aria-label="Anachron settled performance trend." />;
}
