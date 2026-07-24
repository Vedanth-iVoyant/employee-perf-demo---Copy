import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { MonthlyHeadcount } from "../../utils/compute";

export function HeadcountTrendChart({ data }: { data: MonthlyHeadcount[] }) {
  return (
    <ResponsiveContainer width="100%" height={320}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="month" />
        <YAxis allowDecimals={false} />
        <Tooltip />
        <Line type="monotone" dataKey="headcount" stroke="#4361ee" strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
