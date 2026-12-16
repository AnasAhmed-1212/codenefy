import type { IconName } from "@/lib/services";
import { Icon } from "./icon";
import styles from "./service-carousel.module.css";

export type AnalyticsDashboard = {
  title: string;
  metrics: readonly { label: string; value: string }[];
  trend: { label: string; values: readonly number[] };
  bars: { label: string; values: readonly number[] };
};

const weeks = ["W1", "W2", "W3", "W4"];

export function ServiceAnalytics({ dashboard, icon }: { dashboard: AnalyticsDashboard; icon: IconName }) {
  const { title, metrics, trend, bars } = dashboard;
  const trendMax = Math.max(...trend.values) * 1.15;
  const barMax = Math.max(...bars.values) * 1.15;
  const points = trend.values.map((value, index) => ({
    x: (index / (trend.values.length - 1)) * 100,
    y: 100 - (value / trendMax) * 100,
  }));
  const area = points.map(({ x, y }) => x + "% " + y + "%");
  const lowerEdge = points.map(({ x, y }) => x + "% " + (y + 2.5) + "%").reverse();

  return (
    <div className={styles.dashboard}>
      <div className={styles.dashboardHeader}>
        <h4><Icon name={icon} className="h-4 w-4 shrink-0" /> {title}</h4>
        <span className={styles.sample}>Sample data</span>
      </div>
      <dl className={styles.metrics}>
        {metrics.map(({ label, value }) => (
          <div key={label} className={styles.metric}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className={styles.charts}>
        <figure className={styles.chart}>
          <figcaption>{trend.label}</figcaption>
          <div className={styles.plot} aria-hidden="true">
            <div className={styles.trendFill} style={{ clipPath: "polygon(" + [...area, "100% 100%", "0% 100%"].join(", ") + ")" }} />
            <div className={styles.trendLine} style={{ clipPath: "polygon(" + [...area, ...lowerEdge].join(", ") + ")" }} />
          </div>
          <div className={styles.weeks} aria-hidden="true">{weeks.map(week => <span key={week}>{week}</span>)}</div>
          <p className="sr-only">Samples from weeks 1 to 4: {trend.values.join(", ")}.</p>
        </figure>
        <figure className={styles.chart}>
          <figcaption>{bars.label}</figcaption>
          <div className={styles.plot} aria-hidden="true">
            <div className={styles.bars}>
              {bars.values.map((value, index) => <span key={weeks[index]} style={{ height: (value / barMax) * 100 + "%" }} />)}
            </div>
          </div>
          <div className={styles.weeks} aria-hidden="true">{weeks.map(week => <span key={week}>{week}</span>)}</div>
          <p className="sr-only">Weeks 1 to 4: {bars.values.join(", ")}.</p>
        </figure>
      </div>
    </div>
  );
}
