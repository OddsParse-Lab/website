import chronallax from "@/data/performance/chronallax.json";
import ballast from "@/data/performance/ballast.json";
import anachron from "@/data/performance/anachron.json";
import type { ArbPerformance } from "./arb-profit";
import type { BallastStats } from "./ballast-stats";
import type { AnachronStats } from "./anachron-stats";

// Explicitly published snapshots. Importing these never contacts a trading service.
export const chronallaxSnapshot: Pick<ArbPerformance, "averageDailyReturn" | "sharpeRatio" | "startDate" | "updatedAt"> = chronallax;
export const ballastSnapshot: BallastStats = ballast;
export const anachronSnapshot: Pick<AnachronStats, "curve" | "maxDrawdown" | "sharpeRatio" | "marketsSettled"> = anachron;
