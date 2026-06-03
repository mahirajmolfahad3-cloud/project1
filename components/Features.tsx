"use client";

import {
  Activity,
  Sparkles,
  LayoutDashboard,
  Users,
  FileText,
  Bell,
  ArrowUpRight,
} from "lucide-react";

const features = [
  {
    icon: Activity,
    title: "Real-Time Analytics",
    description:
      "Monitor key metrics as they happen, make informed decisions instantly.",
    badge: "Live Metrics",
  },
  {
    icon: Sparkles,
    title: "AI Recommendations",
    description:
      "Receive intelligent suggestions powered by advanced AI to optimize your workflow.",
    badge: "AI Powered",
  },
  {
    icon: LayoutDashboard,
    title: "Custom Dashboards",
    description:
      "Design dashboards tailored to your team’s priorities and KPIs.",
    badge: "Flexible Views",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Align your team with shared dashboards, real-time updates, and contextual notes.",
    badge: "Collaboration",
  },
  {
    icon: FileText,
    title: "Export Reports",
    description:
      "Generate clean, export-ready reports for stakeholders or presentations.",
    badge: "One Click",
  },
  {
    icon: Bell,
    title: "Smart Alerts",
    description:
      "Get notified instantly when key metrics or thresholds change.",
    badge: "Instant Alerts",
  },
];

export default function FeaturesSection() {
  return (
    <section className="relative py-32 overflow-hidden bg-gradient-to-b from-violet-50 via-white to-white">
      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-violet-200/20 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-violet-200 bg-violet-50 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-violet-600">
            Features
          </span>

          <h2 className="mt-6 text-5xl font-extrabold tracking-tight text-slate-950 leading-tight md:text-6xl">
            Everything You Need <br /> To Drive Growth
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600 max-w-xl mx-auto">
            Powerful tools designed to help modern teams analyze data,
            uncover opportunities, and make smarter decisions faster.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/80 p-10 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-violet-300 hover:shadow-[0_40px_90px_rgba(124,58,237,0.12)]"
              >
                {/* Glow Circle */}
                <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-violet-100 opacity-0 blur-3xl transition-all duration-500 group-hover:opacity-100" />

                {/* Top */}
                <div className="flex items-start justify-between">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-lg shadow-violet-500/30">
                    <Icon size={28} />
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="text-slate-300 transition-transform duration-300 group-hover:text-violet-600 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>

                {/* Content */}
                <h3 className="mt-8 text-2xl font-bold text-slate-950">
                  {feature.title}
                </h3>

                <p className="mt-4 text-base leading-7 text-slate-600">
                  {feature.description}
                </p>

                {/* Badge Footer */}
                <div className="mt-8 flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-violet-500 animate-pulse" />
                  <span className="text-sm font-semibold text-violet-600 tracking-wide uppercase">
                    {feature.badge}
                  </span>
                </div>

                {/* Decorative Gradient Divider */}
                <div className="mt-6 h-px w-full bg-gradient-to-r from-violet-200 via-slate-100 to-transparent" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}