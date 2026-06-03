"use client";

import React, { useState } from "react";
import Link from "next/link";

interface Plan {
  title: string;
  price: string;
  description: string;
  features: string[];
  buttonText: string;
  buttonLink: string;
  popular?: boolean;
}

const plans: Plan[] = [
  {
    title: "Starter",
    price: "$19",
    description: "Perfect for small teams just getting started.",
    features: [
      "Up to 3 team members",
      "Basic analytics",
      "5 Dashboards",
      "Email support",
      "Data export",
    ],
    buttonText: "Start Free Trial",
    buttonLink: "/signup",
  },
  {
    title: "Pro",
    price: "$49",
    description: "For growing teams that need more power.",
    features: [
      "Unlimited team members",
      "Unlimited dashboards",
      "Advanced analytics",
      "Priority support",
      "Data export",
      "Custom alerts",
      "AI recommendations",
    ],
    buttonText: "Start Free Trial",
    buttonLink: "/signup",
    popular: true,
  },
  {
    title: "Enterprise",
    price: "Custom",
    description: "For large organizations with custom needs.",
    features: [
      "Everything in Pro",
      "Dedicated account manager",
      "Custom integrations",
      "SLA & uptime guarantee",
      "Advanced security",
      "Onboarding & training",
    ],
    buttonText: "Contact Sales",
    buttonLink: "/contact",
  },
];

const Pricing: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<"Monthly" | "Yearly">(
    "Monthly"
  );

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-purple-600 font-bold tracking-widest uppercase text-sm">
          Pricing
        </p>
        <h2 className="mt-2 text-4xl md:text-5xl font-extrabold text-gray-900">
          Simple Pricing For Every Team
        </h2>
        <p className="mt-4 text-gray-600 text-lg">
          Choose the plan that’s right for you. All plans include a 14-day free trial.
        </p>

        {/* Billing Toggle */}
        <div className="mt-8 inline-flex rounded-full bg-gray-200 p-1 text-sm font-medium">
          {["Monthly", "Yearly"].map((cycle) => (
            <button
              key={cycle}
              onClick={() => setBillingCycle(cycle as "Monthly" | "Yearly")}
              className={`px-5 py-2 rounded-full transition-colors duration-300 ${
                billingCycle === cycle
                  ? "bg-purple-600 text-white"
                  : "text-gray-700 hover:bg-gray-300"
              }`}
            >
              {cycle} {cycle === "Yearly" && "(Save 20%)"}
            </button>
          ))}
        </div>

        {/* Pricing Cards */}
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.title}
              className={`relative flex flex-col rounded-3xl border p-8 shadow-lg transition-transform duration-300 hover:-translate-y-3 ${
                plan.popular
                  ? "border-purple-500 bg-purple-50"
                  : "border-gray-200 bg-white"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-purple-600 text-white px-4 py-1 rounded-full text-xs font-bold">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-semibold text-gray-900 mt-4">
                {plan.title}
              </h3>
              <p className="mt-2 text-gray-600">{plan.description}</p>
              <p className="mt-6 text-4xl font-extrabold text-gray-900">
                {plan.price}
                {plan.price !== "Custom"
                  ? billingCycle === "Yearly"
                    ? "/yr"
                    : "/mo"
                  : ""}
              </p>

              <ul className="mt-6 space-y-3 flex-1 text-gray-700">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center space-x-2">
                    <span className="text-purple-600 font-bold">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={plan.buttonLink}
                className={`mt-6 inline-block w-full py-3 text-center rounded-xl font-semibold transition-colors duration-300 ${
                  plan.popular
                    ? "bg-purple-600 text-white hover:bg-purple-700"
                    : "bg-gray-200 text-gray-900 hover:bg-gray-300"
                }`}
              >
                {plan.buttonText}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;