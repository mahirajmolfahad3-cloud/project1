"use client";

import Link from "next/link";
import {
  ArrowRight,
  MonitorSmartphone,
  Lightbulb,
  Rocket,
  ClipboardList,
  Sparkles,
} from "lucide-react";

const companies = [
  "Nova",
  "Vertex",
  "ScaleUp",
  "CloudSync",
  "LaunchPad",
];

const services = [
  {
    title: "Real-Time Analytics",
    icon: MonitorSmartphone,
    description:
      "Track performance instantly with live dashboards and actionable insights.",
  },
  {
    title: "AI Recommendations",
    icon: Lightbulb,
    description:
      "Turn raw data into smart decisions with AI-powered suggestions.",
  },
  {
    title: "Custom Dashboards",
    icon: Rocket,
    description:
      "Build beautiful dashboards tailored to every team and workflow.",
  },
  {
    title: "Team Collaboration",
    icon: ClipboardList,
    description:
      "Share reports, align stakeholders, and keep projects moving.",
  },
];

export default function Services() {
  return (
    <section className="relative overflow-hidden bg-white py-28">
      {/* Background */}
      <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-200/30 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Trusted Companies */}
        <div className="mb-24 text-center">
          <p className="mb-8 text-sm font-medium uppercase tracking-[0.25em] text-slate-500">
            Trusted by innovative teams worldwide
          </p>

          <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
            {companies.map((company) => (
              <span
                key={company}
                className="text-xl font-bold text-slate-300 transition hover:text-slate-500 md:text-3xl"
              >
                {company}
              </span>
            ))}
          </div>
        </div>

        {/* Badge */}
        <div className="mb-5 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-2">
            <Sparkles className="h-4 w-4 text-violet-600" />
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-600">
              Platform Features
            </span>
          </div>
        </div>

        {/* Heading */}
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold leading-tight text-slate-900 md:text-6xl">
            Everything You Need To
            <span className="block bg-gradient-to-r from-violet-600 via-purple-500 to-indigo-600 bg-clip-text text-transparent">
              Scale Faster
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            Powerful tools designed to help ambitious teams streamline
            operations, uncover insights, and accelerate growth.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 transition-all duration-500 hover:-translate-y-3 hover:border-violet-200 hover:shadow-[0_20px_80px_rgba(124,58,237,0.15)]"
              >
                {/* Hover Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative">
                  <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 text-white shadow-lg shadow-violet-500/20">
                    <Icon className="h-7 w-7" />
                  </div>

                  <h3 className="mb-4 text-xl font-bold text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mb-8 text-slate-600 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="flex items-center gap-2 font-medium text-violet-600">
                    Learn More
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-2" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-24 text-center">
          <h3 className="text-3xl font-bold text-slate-900">
            Ready to unlock your team's full potential?
          </h3>

          <p className="mx-auto mt-4 max-w-xl text-slate-600">
            Join thousands of fast-growing companies using our platform to
            scale smarter and move faster.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/signup"
              className="group inline-flex items-center gap-2 rounded-xl bg-violet-600 px-7 py-4 font-semibold text-white transition hover:bg-violet-700"
            >
              Start Free Trial
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/contact"
              className="rounded-xl border border-slate-300 px-7 py-4 font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
            >
              Talk to Sales
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}