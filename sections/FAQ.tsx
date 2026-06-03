"use client";

import { useState } from "react";
import { Plus, Minus, MessageCircle } from "lucide-react";

const faqs = [
  {
    question: "Can I cancel anytime?",
    answer:
      "Absolutely. You can cancel your subscription whenever you want with no hidden fees or long-term commitments.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "Yes. If you're not satisfied, contact our support team and we'll review your refund request promptly.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes, all plans include a free trial period so you can explore the platform before committing.",
  },
  {
    question: "Can I change plans later?",
    answer:
      "You can upgrade or downgrade your plan at any time directly from your dashboard.",
  },
  {
    question: "Do you offer discounts for startups?",
    answer:
      "Yes. We love supporting early-stage companies and offer startup-friendly pricing options.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="relative overflow-hidden bg-white py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Badge */}
        <div className="mb-5 flex justify-center">
          <span className="rounded-full border border-violet-200 bg-violet-50 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-violet-600">
            FAQ
          </span>
        </div>

        {/* Heading */}
        <h2 className="mx-auto mb-16 max-w-3xl text-center text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
          Frequently Asked Questions
        </h2>

        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.9fr]">
          {/* FAQ LIST */}
          <div>
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="border-b border-slate-200"
              >
                <button
                  onClick={() =>
                    setOpen(open === index ? null : index)
                  }
                  className="flex w-full items-center justify-between py-7 text-left"
                >
                  <span className="text-lg font-medium text-slate-900">
                    {faq.question}
                  </span>

                  <div className="flex h-8 w-8 items-center justify-center rounded-full transition">
                    {open === index ? (
                      <Minus className="h-5 w-5 text-violet-600" />
                    ) : (
                      <Plus className="h-5 w-5 text-slate-500" />
                    )}
                  </div>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    open === index
                      ? "max-h-40 pb-6 opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="max-w-2xl text-slate-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* SUPPORT CARD */}
          <div>
            <div className="relative h-full rounded-3xl border border-slate-100 bg-gradient-to-b from-slate-50 to-white p-10 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
              {/* Glow */}
              <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-violet-100 blur-3xl opacity-60" />

              <div className="relative flex h-full flex-col items-center justify-center text-center">
                {/* Robot */}
                <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-white shadow-md">
                  <MessageCircle className="h-12 w-12 text-violet-600" />
                </div>

                <h3 className="mb-3 text-3xl font-bold text-slate-900">
                  Still have questions?
                </h3>

                <p className="mb-8 max-w-xs text-slate-600">
                  Can't find the answer you're looking for? Our support team is
                  always ready to help.
                </p>

                <button className="rounded-xl bg-violet-600 px-8 py-3 font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-violet-700">
                  Contact Support
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}