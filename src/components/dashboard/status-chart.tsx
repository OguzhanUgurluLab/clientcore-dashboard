"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";
import type { Project } from "@/types";

interface StatusChartProps {
  projects: Project[];
  loading: boolean;
}

const COLORS = {
  planned: "#eab308",
  active: "#22c55e",
  completed: "#3b82f6",
};

export function StatusChart({ projects, loading }: StatusChartProps) {
  const data = [
    {
      name: "Planned",
      value: projects.filter((p) => p.status === "planned").length,
      color: COLORS.planned,
    },
    {
      name: "Active",
      value: projects.filter((p) => p.status === "active").length,
      color: COLORS.active,
    },
    {
      name: "Completed",
      value: projects.filter((p) => p.status === "completed").length,
      color: COLORS.completed,
    },
  ].filter((item) => item.value > 0);

  return (
    <Card className="bg-slate-900 border-slate-800">
      <CardHeader>
        <CardTitle className="text-white">Project Status</CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <Skeleton className="h-64 w-full bg-slate-800" />
        ) : data.length === 0 ? (
          <div className="h-64 flex items-center justify-center">
            <p className="text-slate-400">No data to display</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                innerRadius={50}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) =>
                  `${name} ${((percent || 0) * 100).toFixed(0)}%`
                }
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: "0.5rem",
                  color: "#fff",
                }}
              />
              <Legend
                wrapperStyle={{ color: "#94a3b8", fontSize: "14px" }}
              />
            </PieChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}