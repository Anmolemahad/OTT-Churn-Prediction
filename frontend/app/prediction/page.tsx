"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Navbar } from "@/components/dashboard/navbar"
import { PredictionForm } from "@/components/prediction/prediction-form"
import { PageTransition } from "@/components/page-transition"

export default function PredictionPage() {
  return (
    <DashboardLayout>
      <Navbar title="Churn Prediction" subtitle="Run ML-powered customer churn analysis" />
      
      <PageTransition>
        <div className="p-8">
          <PredictionForm />
        </div>
      </PageTransition>
    </DashboardLayout>
  )
}
