"use client"

import { Doughnut, Bar } from "react-chartjs-2"
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from "chart.js"
import { TrendingDown, BarChart3 } from "lucide-react"

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title)

interface ChurnProbabilityChartProps {
  churnProbability: number
}

export function ChurnProbabilityChart({ churnProbability }: ChurnProbabilityChartProps) {
  const data = {
    labels: ["Churn Risk", "Retention"],
    datasets: [
      {
        data: [churnProbability, 100 - churnProbability],
        backgroundColor: ["#ef4444", "#22c55e"],
        borderColor: ["transparent", "transparent"],
        borderWidth: 0,
        hoverOffset: 8,
        spacing: 2,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "rgba(0, 0, 0, 0.8)",
        padding: 12,
        titleFont: { size: 13, weight: "600" as const },
        bodyFont: { size: 12 },
        cornerRadius: 8,
        callbacks: {
          label: function (context: { label: string; parsed: number }) {
            return `${context.label}: ${context.parsed.toFixed(1)}%`
          },
        },
      },
    },
    cutout: "72%",
  }

  return (
    <div className="group rounded-2xl border border-border/40 bg-card/50 p-6 shadow-lg shadow-black/5 backdrop-blur-xl transition-all duration-300 hover:shadow-xl hover:shadow-black/10 hover:border-border/60">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-destructive/20 to-destructive/10 ring-1 ring-destructive/30">
            <TrendingDown className="h-5 w-5 text-destructive" />
          </div>
          <div>
            <h3 className="text-base font-semibold tracking-tight text-card-foreground">Churn Probability</h3>
            <p className="mt-0.5 text-[12px] text-muted-foreground">Overall risk assessment</p>
          </div>
        </div>
      </div>
      <div className="relative h-56">
        <Doughnut data={data} options={options} />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <p className="text-4xl font-bold tracking-tighter text-card-foreground">{churnProbability}%</p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Risk Level</p>
          </div>
        </div>
      </div>
      <div className="mt-6 flex items-center justify-center gap-6">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-destructive" />
          <span className="text-[12px] font-medium text-muted-foreground">Churn Risk</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-success" />
          <span className="text-[12px] font-medium text-muted-foreground">Retention</span>
        </div>
      </div>
    </div>
  )
}

interface FeatureImportanceChartProps {
  features: { name: string; importance: number }[]
}

export function FeatureImportanceChart({ features }: FeatureImportanceChartProps) {
  const data = {
    labels: features.map((f) => f.name),
    datasets: [
      {
        label: "Feature Importance",
        data: features.map((f) => f.importance),
        backgroundColor: [
          "#6366f1",
          "#818cf8",
          "#a5b4fc",
          "#c7d2fe",
          "#ddd6fe",
          "#e9e5ff",
        ],
        borderRadius: 8,
        borderSkipped: false,
        barThickness: 28,
      },
    ],
  }

  const options = {
    indexAxis: "y" as const,
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "rgba(0, 0, 0, 0.8)",
        padding: 12,
        titleFont: { size: 13, weight: "600" as const },
        bodyFont: { size: 12 },
        cornerRadius: 8,
        callbacks: {
          label: function (context: { parsed: { x: number } }) {
            return `Importance: ${(context.parsed.x * 100).toFixed(1)}%`
          },
        },
      },
    },
    scales: {
      x: {
        beginAtZero: true,
        max: 1,
        grid: {
          color: "rgba(0, 0, 0, 0.04)",
          drawBorder: false,
        },
        border: {
          display: false,
        },
        ticks: {
          padding: 8,
          font: { size: 11 },
          color: "#9ca3af",
          callback: function (value: string | number) {
            return `${Number(value) * 100}%`
          },
        },
      },
      y: {
        grid: {
          display: false,
        },
        border: {
          display: false,
        },
        ticks: {
          padding: 8,
          font: { size: 12, weight: "500" as const },
          color: "#6b7280",
        },
      },
    },
  }

  return (
    <div className="group rounded-2xl border border-border/60 bg-card p-6 transition-all duration-300 hover:shadow-lg hover:shadow-black/5">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <BarChart3 className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="text-[15px] font-semibold text-card-foreground">Feature Importance</h3>
            <p className="text-[12px] text-muted-foreground">Key prediction factors</p>
          </div>
        </div>
      </div>
      <div className="h-56">
        <Bar data={data} options={options} />
      </div>
    </div>
  )
}
