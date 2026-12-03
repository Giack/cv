"use client"

import dynamic from "next/dynamic"

export const MetricsSectionClient = dynamic(
  () =>
    import("@/components/sections/MetricsSection").then((m) => ({
      default: m.MetricsSection,
    })),
  {
    ssr: false,
    loading: () => <div className="bg-slate-950 py-20" aria-hidden="true" />,
  }
)
