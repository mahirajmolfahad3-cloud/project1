"use client";

import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";
import Image from "next/image";

export default function PremiumHero() {
  return (
    <section className="relative overflow-hidden bg-white pt-36 pb-28">
      {/* Background glow */}
      <div className="absolute inset-0">
        <div className="absolute -left-40 top-0 h-[520px] w-[520px] rounded-full bg-violet-400/20 blur-[140px]" />
        <div className="absolute right-0 top-32 h-[520px] w-[520px] rounded-full bg-indigo-400/20 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        
        <div className="grid items-center gap-14 lg:grid-cols-2">

          {/* LEFT: TEXT */}
          <div className="text-center lg:text-left">

            {/* label */}
            <p className="mb-6 inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 shadow-sm">
              InsightFlow AI • Decision Intelligence Layer
            </p>

            {/* headline */}
            <h1 className="text-[3rem] md:text-6xl font-semibold tracking-tight text-slate-950 leading-[1.05]">
              Turn Business
              <span className="block bg-gradient-to-r from-violet-600 via-purple-500 to-indigo-600 bg-clip-text text-transparent">
                Complexity Into
              </span>
              Clear Decisions
            </h1>

            {/* structured subtext */}
            <div className="mt-7 space-y-3 text-lg text-slate-600 leading-relaxed">
              <p>Understand performance without digging through dashboards.</p>
              <p>Predict what comes next before it shows up in reports.</p>
              <p>Focus only on actions that actually move revenue.</p>
            </div>

            {/* CTA */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4 lg:justify-start justify-center">
              <Link
                href="/signup"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-8 py-4 font-medium text-white shadow-xl shadow-violet-500/25 transition hover:scale-[1.04]"
              >
                Start Free Trial
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/demo"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-8 py-4 font-medium text-slate-700 transition hover:bg-slate-50"
              >
                <PlayCircle className="h-5 w-5" />
                Book A Demo
              </Link>
            </div>

            {/* trust line */}
            <div className="mt-5 text-sm text-slate-500">
              14-day free trial • No credit card required • Cancel anytime
            </div>
          </div>

          {/* RIGHT: DASHBOARD */}
          <div className="relative">

            {/* glow behind image */}
            <div className="absolute inset-0 -z-10 flex justify-center">
              <div className="h-[420px] w-[600px] rounded-full bg-violet-300/20 blur-[120px]" />
            </div>

            <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_50px_120px_rgba(0,0,0,0.12)]">

              {/* top bar */}
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3 text-xs text-slate-500">
                <span>Live System Overview</span>
                <span className="text-emerald-600 font-medium">● Active</span>
              </div>

              {/* image */}
              <Image
                src="/avatars/Dash.png"
                alt="InsightFlow Dashboard"
                width={1000}
                height={700}
                className="w-full"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}