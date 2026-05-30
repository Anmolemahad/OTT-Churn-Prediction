"use client"

import { useEffect, useState } from "react"
import { AlertCircle, CheckCircle, XCircle, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Spinner } from "@/components/ui/spinner"

interface HistoryItem {
  id: string
  prediction: string
  probability: number
  risk_level?: string
  timestamp: string
}

export function HistoryTable() {
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchHistory = async () => {
    try {
      const response = await fetch("http://127.0.0.1:5000/history")

      if (!response.ok) {
        throw new Error("Failed to fetch history")
      }

      const data = await response.json()
      setHistory(data)
      setError(null)
    } catch (err) {
      console.error(err)
      setError("Backend not connected")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchHistory()

    // ✅ Auto refresh every 3 seconds
    const interval = setInterval(fetchHistory, 3000)
    return () => clearInterval(interval)
  }, [])

  const getRiskBadgeStyles = (riskLevel?: string) => {
    if (!riskLevel) return "bg-gray-100 text-gray-500 border-gray-200"

    switch (riskLevel.toLowerCase()) {
      case "high":
        return "bg-destructive/10 text-destructive border-destructive/20"
      case "medium":
        return "bg-warning/10 text-warning-foreground border-warning/20"
      case "low":
        return "bg-success/10 text-success border-success/20"
      default:
        return "bg-secondary text-secondary-foreground border-border"
    }
  }

  const getRiskIcon = (riskLevel?: string) => {
    if (!riskLevel) return <AlertCircle className="h-3.5 w-3.5" />

    switch (riskLevel.toLowerCase()) {
      case "high":
        return <XCircle className="h-3.5 w-3.5" />
      case "medium":
        return <AlertCircle className="h-3.5 w-3.5" />
      case "low":
        return <CheckCircle className="h-3.5 w-3.5" />
      default:
        return <AlertCircle className="h-3.5 w-3.5" />
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-2xl border border-border/40 bg-card/50 p-6 shadow-lg shadow-black/5 backdrop-blur-xl transition-all duration-300 hover:shadow-xl hover:shadow-black/10 hover:border-border/60">
        
        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 ring-1 ring-primary/30">
              <RefreshCw className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="text-base font-semibold tracking-tight text-card-foreground">
                Prediction History
              </h3>
              <p className="mt-0.5 text-[12px] text-muted-foreground">
                {history.length > 0
                  ? `${history.length} records found`
                  : "No predictions yet"}
              </p>
            </div>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={fetchHistory}
            disabled={isLoading}
            className="h-10 rounded-xl border-border/40 text-[13px] font-medium transition-all duration-200 hover:border-border/60 hover:bg-background/60"
          >
            <RefreshCw
              className={cn("mr-2 h-4 w-4", isLoading && "animate-spin")}
            />
            Refresh
          </Button>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl border border-warning/30 bg-warning/5 p-4 backdrop-blur-sm">
            <p className="text-[13px] text-warning-foreground font-medium">
              {error}
            </p>
          </div>
        )}

        {/* Table */}
        <div className="overflow-hidden rounded-xl border border-border/40 bg-background/30 backdrop-blur-sm">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <Spinner className="h-6 w-6" />
              <span className="text-[13px] text-muted-foreground">
                Loading prediction history...
              </span>
            </div>
          ) : history.length === 0 ? (
            <div className="py-16 text-center">
              <AlertCircle className="mx-auto mb-4 h-6 w-6 text-muted-foreground" />
              <p className="text-[14px] font-medium">No predictions yet</p>
              <p className="text-[12px] text-muted-foreground">
                Run a prediction to see history
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/40 bg-muted/30">
                    <th className="px-6 py-4 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Prediction
                    </th>
                    <th className="px-6 py-4 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Probability
                    </th>
                    <th className="px-6 py-4 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Risk Level
                    </th>
                    <th className="px-6 py-4 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Timestamp
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-border/40">
                  {history.map((item, idx) => (
                    <tr
                      key={item.id}
                      className={cn(
                        "transition-all duration-200 hover:bg-background/60",
                        idx % 2 === 0
                          ? "bg-background/20"
                          : "bg-background/10"
                      )}
                    >
                      <td className="px-6 py-4 flex items-center gap-2">
                        {item.prediction === "Churn" ? (
                          <XCircle className="h-4 w-4 text-destructive" />
                        ) : (
                          <CheckCircle className="h-4 w-4 text-success" />
                        )}
                        <span
                          className={cn(
                            "font-semibold text-[13px]",
                            item.prediction === "Churn"
                              ? "text-destructive"
                              : "text-success"
                          )}
                        >
                          {item.prediction}
                        </span>
                      </td>

                      <td className="px-6 py-4 font-semibold text-[13px]">
                        {item.probability}%
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold",
                            getRiskBadgeStyles(item.risk_level)
                          )}
                        >
                          {getRiskIcon(item.risk_level)}
                          {item.risk_level || "N/A"}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-[12px] text-muted-foreground">
                        {formatDate(item.timestamp)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}