"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { AlertCircle, CheckCircle, XCircle, HelpCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import { useToast } from "@/lib/toast-context"
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"

interface PredictionResult {
  prediction: string
  probability: number
  risk_level: string
}

interface FormData {
  age: number
  gender: string
  subscription_type: string
  watch_hours: number
  last_login_days: number
  region: string
  device: string
  monthly_fee: number
  number_of_profiles: number
  avg_watch_time_per_day: number
  favorite_genre: string
}

const initialFormData: FormData = {
  age: 25,
  gender: "Male",
  subscription_type: "Premium",
  watch_hours: 120,
  last_login_days: 3,
  region: "Asia",
  device: "Mobile",
  monthly_fee: 15,
  number_of_profiles: 2,
  avg_watch_time_per_day: 4,
  favorite_genre: "Action",
}

export function PredictionForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<PredictionResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const { showSuccess, showError, showInfo } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    setResult(null)
    showInfo("Analyzing customer data...")

    try {
      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error("Prediction request failed")
      }

      const data = await response.json()
      setResult(data)
      showSuccess(`Prediction complete: ${data.prediction}`)
    } catch (err) {
        console.error("API ERROR:", err)
        setError("Backend not connected")
      }
     finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (field: keyof FormData, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const getRiskBadgeStyles = (riskLevel: string) => {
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

  const getRiskIcon = (riskLevel: string) => {
    switch (riskLevel.toLowerCase()) {
      case "high":
        return <XCircle className="h-5 w-5" />
      case "medium":
        return <AlertCircle className="h-5 w-5" />
      case "low":
        return <CheckCircle className="h-5 w-5" />
      default:
        return <AlertCircle className="h-5 w-5" />
    }
  }

  const getInsightMessage = (riskLevel: string, probability: number, formData: FormData): string => {
    const insights: string[] = []
    
    if (formData.last_login_days > 7) {
      insights.push("low engagement")
    }
    if (formData.watch_hours < 50) {
      insights.push("reduced watch time")
    }
    if (formData.avg_watch_time_per_day < 2) {
      insights.push("minimal daily usage")
    }
    if (formData.subscription_type === "Basic") {
      insights.push("basic tier subscription")
    }
    
    let message = "Customer has "
    
    if (riskLevel.toLowerCase() === "high") {
      message += "high churn risk"
    } else if (riskLevel.toLowerCase() === "medium") {
      message += "medium churn risk"
    } else {
      message += "low churn risk"
    }
    
    if (insights.length > 0) {
      message += " due to " + insights.join(" and ")
    }
    
    return message
  }

  const getProgressColor = (probability: number): string => {
    if (probability >= 70) return "bg-destructive"
    if (probability >= 40) return "bg-warning"
    return "bg-success"
  }

  return (
    <div className="flex flex-col gap-6">
      <form onSubmit={handleSubmit} className="rounded-2xl border border-border/40 bg-card/50 p-8 shadow-lg shadow-black/5 backdrop-blur-xl transition-all duration-300 hover:shadow-xl hover:shadow-black/10 hover:border-border/60">
        <div className="mb-8 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 ring-1 ring-primary/30">
            <AlertCircle className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-card-foreground">Customer Information</h3>
            <p className="mt-1 text-[13px] text-muted-foreground">Fill in details to predict churn probability</p>
          </div>
        </div>
        
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Label htmlFor="age">Age</Label>
              <Tooltip>
                <TooltipTrigger asChild>
                  <HelpCircle className="h-4 w-4 text-muted-foreground hover:text-foreground cursor-help" />
                </TooltipTrigger>
                <TooltipContent>Customer's age in years. Important for demographic churn patterns.</TooltipContent>
              </Tooltip>
            </div>
            <div className="relative group">
              <Input
                type="number"
                placeholder=" "
                value={formData.age}
                onChange={(e) => handleInputChange("age", Number(e.target.value))}
                disabled={isLoading}
                className="peer h-11 rounded-xl border-border/40 bg-background/60 px-4 pt-5 pb-2 text-[13px] text-foreground placeholder-transparent transition-all duration-200 focus:border-primary/60 focus:bg-background focus:ring-2 focus:ring-primary/30 hover:bg-background/80"
              />
              <label className="absolute left-4 top-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground transition-all duration-200 peer-focus:text-primary/80 peer-focus:font-bold">
                Age
              </label>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Label htmlFor="gender">Gender</Label>
              <Tooltip>
                <TooltipTrigger asChild>
                  <HelpCircle className="h-4 w-4 text-muted-foreground hover:text-foreground cursor-help" />
                </TooltipTrigger>
                <TooltipContent>Customer's gender. Helps model identify gender-specific churn patterns.</TooltipContent>
              </Tooltip>
            </div>
            <Select value={formData.gender} onValueChange={(v) => handleInputChange("gender", v)}>
              <SelectTrigger id="gender" disabled={isLoading}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Male">Male</SelectItem>
                <SelectItem value="Female">Female</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Label htmlFor="subscription">Subscription Type</Label>
              <Tooltip>
                <TooltipTrigger asChild>
                  <HelpCircle className="h-4 w-4 text-muted-foreground hover:text-foreground cursor-help" />
                </TooltipTrigger>
                <TooltipContent>Current subscription tier. Different tiers have different churn rates and features.</TooltipContent>
              </Tooltip>
            </div>
            <Select value={formData.subscription_type} onValueChange={(v) => handleInputChange("subscription_type", v)}>
              <SelectTrigger id="subscription" disabled={isLoading}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Basic">Basic</SelectItem>
                <SelectItem value="Standard">Standard</SelectItem>
                <SelectItem value="Premium">Premium</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Label htmlFor="watch_hours">Watch Hours</Label>
              <Tooltip>
                <TooltipTrigger asChild>
                  <HelpCircle className="h-4 w-4 text-muted-foreground hover:text-foreground cursor-help" />
                </TooltipTrigger>
                <TooltipContent>Total watch hours in the last month. Higher engagement typically indicates lower churn risk.</TooltipContent>
              </Tooltip>
            </div>
            <Input
              id="watch_hours"
              type="number"
              value={formData.watch_hours}
              onChange={(e) => handleInputChange("watch_hours", parseInt(e.target.value) || 0)}
              min={0}
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Label htmlFor="last_login">Last Login (Days)</Label>
              <Tooltip>
                <TooltipTrigger asChild>
                  <HelpCircle className="h-4 w-4 text-muted-foreground hover:text-foreground cursor-help" />
                </TooltipTrigger>
                <TooltipContent>Days since last login. Higher values indicate inactivity and increased churn risk.</TooltipContent>
              </Tooltip>
            </div>
            <Input
              id="last_login"
              type="number"
              value={formData.last_login_days}
              onChange={(e) => handleInputChange("last_login_days", parseInt(e.target.value) || 0)}
              min={0}
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Label htmlFor="region">Region</Label>
              <Tooltip>
                <TooltipTrigger asChild>
                  <HelpCircle className="h-4 w-4 text-muted-foreground hover:text-foreground cursor-help" />
                </TooltipTrigger>
                <TooltipContent>Customer's geographic region. Different regions may have different churn patterns.</TooltipContent>
              </Tooltip>
            </div>
            <Select value={formData.region} onValueChange={(v) => handleInputChange("region", v)}>
              <SelectTrigger id="region" disabled={isLoading}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Asia">Asia</SelectItem>
                <SelectItem value="Europe">Europe</SelectItem>
                <SelectItem value="North America">North America</SelectItem>
                <SelectItem value="South America">South America</SelectItem>
                <SelectItem value="Africa">Africa</SelectItem>
                <SelectItem value="Oceania">Oceania</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Label htmlFor="device">Device</Label>
              <Tooltip>
                <TooltipTrigger asChild>
                  <HelpCircle className="h-4 w-4 text-muted-foreground hover:text-foreground cursor-help" />
                </TooltipTrigger>
                <TooltipContent>Primary device used for streaming. Different devices may correlate with usage patterns.</TooltipContent>
              </Tooltip>
            </div>
            <Select value={formData.device} onValueChange={(v) => handleInputChange("device", v)}>
              <SelectTrigger id="device" disabled={isLoading}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Mobile">Mobile</SelectItem>
                <SelectItem value="Desktop">Desktop</SelectItem>
                <SelectItem value="Tablet">Tablet</SelectItem>
                <SelectItem value="Smart TV">Smart TV</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Label htmlFor="monthly_fee">Monthly Fee ($)</Label>
              <Tooltip>
                <TooltipTrigger asChild>
                  <HelpCircle className="h-4 w-4 text-muted-foreground hover:text-foreground cursor-help" />
                </TooltipTrigger>
                <TooltipContent>Current subscription cost per month. Price sensitivity affects churn likelihood.</TooltipContent>
              </Tooltip>
            </div>
            <Input
              id="monthly_fee"
              type="number"
              value={formData.monthly_fee}
              onChange={(e) => handleInputChange("monthly_fee", parseFloat(e.target.value) || 0)}
              min={0}
              step={0.01}
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Label htmlFor="profiles">Number of Profiles</Label>
              <Tooltip>
                <TooltipTrigger asChild>
                  <HelpCircle className="h-4 w-4 text-muted-foreground hover:text-foreground cursor-help" />
                </TooltipTrigger>
                <TooltipContent>Total profiles in the account. More profiles indicate household commitment.</TooltipContent>
              </Tooltip>
            </div>
            <Input
              id="profiles"
              type="number"
              value={formData.number_of_profiles}
              onChange={(e) => handleInputChange("number_of_profiles", parseInt(e.target.value) || 0)}
              min={1}
              max={10}
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Label htmlFor="avg_watch">Avg Watch Time/Day (hrs)</Label>
              <Tooltip>
                <TooltipTrigger asChild>
                  <HelpCircle className="h-4 w-4 text-muted-foreground hover:text-foreground cursor-help" />
                </TooltipTrigger>
                <TooltipContent>Average daily viewing duration. Indicates content engagement level.</TooltipContent>
              </Tooltip>
            </div>
            <Input
              id="avg_watch"
              type="number"
              value={formData.avg_watch_time_per_day}
              onChange={(e) => handleInputChange("avg_watch_time_per_day", parseFloat(e.target.value) || 0)}
              min={0}
              step={0.1}
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Label htmlFor="genre">Favorite Genre</Label>
              <Tooltip>
                <TooltipTrigger asChild>
                  <HelpCircle className="h-4 w-4 text-muted-foreground hover:text-foreground cursor-help" />
                </TooltipTrigger>
                <TooltipContent>Preferred content category. Helps identify content-based churn drivers.</TooltipContent>
              </Tooltip>
            </div>
            <Select value={formData.favorite_genre} onValueChange={(v) => handleInputChange("favorite_genre", v)}>
              <SelectTrigger id="genre" disabled={isLoading}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Action">Action</SelectItem>
                <SelectItem value="Comedy">Comedy</SelectItem>
                <SelectItem value="Drama">Drama</SelectItem>
                <SelectItem value="Horror">Horror</SelectItem>
                <SelectItem value="Sci-Fi">Sci-Fi</SelectItem>
                <SelectItem value="Documentary">Documentary</SelectItem>
                <SelectItem value="Romance">Romance</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-border/30 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] text-muted-foreground">
            Advanced ML model analyzes customer patterns in real-time
          </p>
          <Button 
            type="submit" 
            disabled={isLoading} 
            className="group h-11 rounded-xl px-6 text-[13px] font-semibold shadow-lg shadow-primary/30 transition-all duration-200 hover:shadow-xl hover:shadow-primary/40 hover:scale-105 active:scale-95"
          >
            {isLoading ? (
              <>
                <Spinner className="mr-2 h-4 w-4" />
                Analyzing...
              </>
            ) : (
              <>
                Run Prediction
                <svg className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </>
            )}
          </Button>
        </div>
      </form>

      {error && (
        <div className="rounded-2xl border border-warning/30 bg-warning/5 p-4 shadow-sm backdrop-blur-sm">
          <p className="text-[13px] text-warning-foreground font-medium">{error}</p>
        </div>
      )}

      {result && (
        <div className="rounded-2xl border border-border/40 bg-card/50 p-8 shadow-lg shadow-black/5 backdrop-blur-xl transition-all duration-300 hover:shadow-xl hover:shadow-black/10">
          <div className="mb-8 flex items-center gap-4">
            <div className={cn(
              "flex h-12 w-12 items-center justify-center rounded-xl ring-1 transition-all duration-200",
              result.prediction === "Churn" 
                ? "bg-destructive/10 ring-destructive/30" 
                : "bg-success/10 ring-success/30"
            )}>
              {result.prediction === "Churn" ? (
                <XCircle className="h-6 w-6 text-destructive" />
              ) : (
                <CheckCircle className="h-6 w-6 text-success" />
              )}
            </div>
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-card-foreground">Prediction Result</h3>
              <p className="mt-1 text-[13px] text-muted-foreground">Analysis complete</p>
            </div>
          </div>
          
          <div className="space-y-6">
            {/* Key Metrics Grid */}
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-border/40 bg-gradient-to-br from-background/80 to-background/40 p-6 backdrop-blur-sm transition-all duration-200 hover:border-border/60 hover:shadow-md hover:shadow-black/5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Prediction</p>
                <p className={cn(
                  "mt-3 text-3xl font-bold tracking-tighter",
                  result.prediction === "Churn" ? "text-destructive" : "text-success"
                )}>
                  {result.prediction}
                </p>
              </div>
              
              <div className="rounded-xl border border-border/40 bg-gradient-to-br from-background/80 to-background/40 p-6 backdrop-blur-sm transition-all duration-200 hover:border-border/60 hover:shadow-md hover:shadow-black/5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Risk Level</p>
                <div className="mt-3">
                  <span className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-semibold ring-1 transition-all duration-200",
                    getRiskBadgeStyles(result.risk_level)
                  )}>
                    {getRiskIcon(result.risk_level)}
                    {result.risk_level}
                  </span>
                </div>
              </div>
              
              <div className="rounded-xl border border-border/40 bg-gradient-to-br from-background/80 to-background/40 p-6 backdrop-blur-sm transition-all duration-200 hover:border-border/60 hover:shadow-md hover:shadow-black/5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Confidence</p>
                <p className="mt-3 text-3xl font-bold tracking-tighter text-card-foreground">{result.probability}%</p>
              </div>
            </div>

            {/* Confidence Progress Bar */}
            <div className="space-y-3 rounded-xl border border-border/40 bg-gradient-to-br from-background/80 to-background/40 p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[12px] font-semibold text-foreground">Prediction Confidence</p>
                  <p className="mt-1 text-[11px] text-muted-foreground">Model certainty level for this prediction</p>
                </div>
                <span className={cn(
                  "text-2xl font-bold",
                  getProgressColor(result.probability).replace("bg-", "text-")
                )}>
                  {result.probability}%
                </span>
              </div>
              <div className="h-3 w-full rounded-full bg-background/60 ring-1 ring-border/30 overflow-hidden">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-500 ease-out",
                    getProgressColor(result.probability)
                  )}
                  style={{ width: `${result.probability}%` }}
                />
              </div>
              <div className="flex justify-between text-[11px] text-muted-foreground">
                <span>Low Confidence</span>
                <span>Medium Confidence</span>
                <span>High Confidence</span>
              </div>
            </div>

            {/* Insight Message */}
            <div className={cn(
              "rounded-xl border p-4 backdrop-blur-sm transition-all duration-200",
              result.prediction === "Churn"
                ? "border-destructive/20 bg-destructive/5"
                : "border-success/20 bg-success/5"
            )}>
              <div className="flex gap-3">
                {result.prediction === "Churn" ? (
                  <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                )}
                <div>
                  <p className={cn(
                    "text-[13px] font-semibold",
                    result.prediction === "Churn" ? "text-destructive" : "text-success"
                  )}>
                    {getInsightMessage(result.risk_level, result.probability, formData)}
                  </p>
                  <p className="mt-2 text-[12px] text-muted-foreground">
                    {result.prediction === "Churn" 
                      ? "Consider retention strategies such as personalized content recommendations, targeted offers, or special promotions to improve engagement."
                      : "This customer shows strong engagement patterns. Continue monitoring for any changes in usage behavior."
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
