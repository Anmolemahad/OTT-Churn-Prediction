"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Navbar } from "@/components/dashboard/navbar"
import { KPICard } from "@/components/dashboard/kpi-card"
import { ChurnProbabilityChart, FeatureImportanceChart } from "@/components/dashboard/charts"
import { PageTransition } from "@/components/page-transition"
import { BarChart3, Users, AlertTriangle, Cpu, ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"

const featureImportanceData = [
  { name: "Age", importance: 0.85 },
  { name: "Watch Hours", importance: 0.72 },
  { name: "Last Login Days", importance: 0.68 },
  { name: "Monthly Fee", importance: 0.54 },
  { name: "Profiles", importance: 0.41 },
  { name: "Avg Watch Time", importance: 0.35 },
]

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <Navbar title="Dashboard" subtitle="Welcome back! Here's your analytics overview." />
      
      <PageTransition>
        <div className="space-y-8 p-8">
          {/* Quick Actions Banner */}
          <div className="group rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/5 via-primary/5 to-transparent p-6 shadow-lg shadow-primary/10 backdrop-blur-xl transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/20">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <h2 className="text-lg font-bold text-foreground">Ready to predict?</h2>
                </div>
                <p className="text-[13px] text-muted-foreground">
                  Run a new customer churn prediction with our advanced ML model
                </p>
              </div>
              <Link
                href="/prediction"
                className="group/btn inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-[13px] font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-all duration-200 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/40 hover:scale-105 active:scale-95 whitespace-nowrap"
              >
                New Prediction
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* KPI Cards */}
          <div>
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-foreground">Key Metrics</h3>
                <p className="mt-1 text-[12px] text-muted-foreground">Real-time analytics and performance indicators</p>
              </div>
            </div>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              <KPICard
                title="Total Predictions"
                value="1,284"
                subtitle="Last 30 days"
                icon={BarChart3}
                trend={{ value: 12.5, isPositive: true }}
                variant="primary"
              />
              <KPICard
                title="Churn Probability"
                value="34.2%"
                subtitle="Average across all customers"
                icon={Users}
                trend={{ value: 2.1, isPositive: false }}
                variant="default"
              />
              <KPICard
                title="Risk Level"
                value="Medium"
                subtitle="Based on recent predictions"
                icon={AlertTriangle}
                variant="warning"
              />
              <KPICard
                title="Model Used"
                value="Random Forest"
                subtitle="Accuracy: 94.3%"
                icon={Cpu}
                variant="success"
              />
            </div>
          </div>

          {/* Charts Section */}
          <div>
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-foreground">Advanced Analytics</h3>
                <p className="mt-1 text-[12px] text-muted-foreground">Detailed breakdown of prediction metrics and model insights</p>
              </div>
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              <ChurnProbabilityChart churnProbability={34.2} />
              <FeatureImportanceChart features={featureImportanceData} />
            </div>
          </div>
        </div>
      </PageTransition>
    </DashboardLayout>
  )
}
