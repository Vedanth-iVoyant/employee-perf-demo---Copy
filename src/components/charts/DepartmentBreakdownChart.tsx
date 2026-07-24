import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface DepartmentBreakdownChartProps {
  data: { department: string; count: number }[];
}

export function DepartmentBreakdownChart({ data }: DepartmentBreakdownChartProps) {
  return (
    <ResponsiveContainer width="100%" height={340}>
      <BarChart data={data} margin={{ bottom: 40 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="department" interval={0} angle={-30} textAnchor="end" height={60} />
        <YAxis allowDecimals={false} />
        <Tooltip />
        <Bar dataKey="count" fill="#4361ee" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
