import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const COLORS: Record<string, string> = {
  Active: "#16a34a",
  "On Leave": "#d97706",
  Inactive: "#dc2626",
};

interface MiniStatusChartProps {
  data: { status: string; count: number }[];
}

export function MiniStatusChart({ data }: MiniStatusChartProps) {
  return (
    <ResponsiveContainer width="100%" height={180}>
      <PieChart>
        <Pie data={data} dataKey="count" nameKey="status" innerRadius={40} outerRadius={65}>
          {data.map((entry) => (
            <Cell key={entry.status} fill={COLORS[entry.status] ?? "#4361ee"} />
          ))}
        </Pie>
        <Tooltip />
        <Legend wrapperStyle={{ fontSize: 12 }} />
      </PieChart>
    </ResponsiveContainer>
  );
}
