"use client"

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { status: "Requested", count: 12 },
  { status: "Received", count: 45 },
  { status: "Submitted", count: 30 },
  { status: "Review", count: 25 },
  { status: "Approved", count: 86 },
  { status: "Rejected", count: 8 },
]

const chartConfig = {
  count: {
    label: "Count",
    color: "hsl(var(--chart-2))",
  },
}

export function LicenseStatsChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>License Application Stats</CardTitle>
        <CardDescription>Current status of all applications</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="status"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.replace(" ", "\n")}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar dataKey="count" fill="var(--color-count)" radius={8} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
