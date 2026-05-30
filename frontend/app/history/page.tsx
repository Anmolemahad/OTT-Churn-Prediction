"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Navbar } from "@/components/dashboard/navbar"
import { HistoryTable } from "@/components/history/history-table"
import { PageTransition } from "@/components/page-transition"

export default function HistoryPage() {
  return (
    <DashboardLayout>
      <Navbar title="Prediction History" subtitle="View all past churn predictions and their results" />
      
      <PageTransition>
        <div className="p-8">
          <HistoryTable />
        </div>
      </PageTransition>
    </DashboardLayout>
  )
}
