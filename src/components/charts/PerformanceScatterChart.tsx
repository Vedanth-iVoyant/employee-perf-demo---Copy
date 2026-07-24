import {
  CartesianGrid,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts";
import type { PerformancePoint } from "../../utils/compute";

/**
 * Renders one dot per employee (up to 500) -- deliberately not aggregated
 * or downsampled, so recharts has to lay out the full dataset every render.
 */
export function PerformanceScatterChart({ data }: { data: PerformancePoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={360}>
      <ScatterChart margin={{ top: 10, right: 20, bottom: 10, left: 0 }}>
        <CartesianGrid />
        <XAxis type="number" dataKey="age" name="Age" unit="yrs" />
        <YAxis type="number" dataKey="performanceScore" name="Performance score" />
        <ZAxis range={[40, 40]} />
        <Tooltip cursor={{ strokeDasharray: "3 3" }} />
        <Scatter data={data} fill="#4361ee" />
      </ScatterChart>
    </ResponsiveContainer>
  );
}
