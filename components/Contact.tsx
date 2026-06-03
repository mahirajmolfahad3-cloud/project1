"use client";

import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  HeadphonesIcon,
  Briefcase,
  Handshake,
} from "lucide-react";

export default function ContactSection() {
  return (
    <section className="relative overflow-hidden py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#f8f6ff] via-white to-white" />

      <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-200/20 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Badge */}

        <div className="flex justify-center">
          <div className="rounded-full border border-violet-200 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-violet-600 shadow-sm">
            Contact Us
          </div>
        </div>

        {/* Heading */}

        <div className="mx-auto mt-6 max-w-2xl text-center">
          <h2 className="text-5xl font-bold tracking-tight text-slate-950 md:text-6xl">
            Let's Talk
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            Have a question, partnership opportunity, or want to learn more
            about our platform? We'd love to hear from you.
          </p>
        </div>

        {/* Main Grid */}

        <div className="mt-20 grid gap-8 lg:grid-cols-[1.5fr_0.8fr]">
          {/* Form */}

          <div className="rounded-3xl border border-slate-200/70 bg-white/90 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.06)] backdrop-blur-xl">
            <h3 className="mb-8 text-xl font-semibold text-slate-900">
              Send us a message
            </h3>

            <div className="grid gap-5">
              <Input label="Your Name" />
              <Input label="Email Address" />
              <Input label="Company (Optional)" />

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Message
                </label>

                <textarea
                  rows={6}
                  placeholder="How can we help you?"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
                />
              </div>

              <button className="group mt-2 flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 font-medium text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-violet-500/20">
                Send Message
                <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Info Card */}

          <div className="rounded-3xl border border-slate-200/70 bg-white/90 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.06)] backdrop-blur-xl">
            <div className="space-y-10">
              <InfoItem
                icon={<Mail />}
                title="Email"
                value="InsightFlowAI@gmail.com"
              />

              <InfoItem
                icon={<Phone />}
                title="Phone"
                value="+881300-460-2595"
              />

              <InfoItem
                icon={<MapPin />}
                title="Office"
                value="123 Market Street, Dhaka, BD"
              />

              <InfoItem
                icon={<Clock />}
                title="Business Hours"
                value="Mon – Fri · 9:00 AM – 6:00 PM PST"
              />
            </div>
          </div>
        </div>

        {/* Divider */}

        <div className="my-20 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

        {/* Response Text */}

        <p className="text-center text-lg font-semibold text-violet-600">
          We typically respond within a few hours.
        </p>

        {/* Features */}

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <FeatureCard
            icon={<HeadphonesIcon />}
            title="Expert Support"
            text="Get help from our friendly team whenever you need it."
          />

          <FeatureCard
            icon={<Briefcase />}
            title="Custom Solutions"
            text="Tailored recommendations designed for your business."
          />

          <FeatureCard
            icon={<Handshake />}
            title="Partnerships"
            text="Let's build meaningful products together."
          />
        </div>
      </div>
    </section>
  );
}

function Input({ label }: { label: string }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>

      <input
        type="text"
        placeholder={`Enter ${label.toLowerCase()}`}
        className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
      />
    </div>
  );
}

function InfoItem({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
}) {
  return (
    <div className="flex gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
        {icon}
      </div>

      <div>
        <p className="font-semibold text-slate-900">{title}</p>
        <p className="mt-1 text-sm leading-6 text-slate-600">{value}</p>
      </div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
        {icon}
      </div>

      <h4 className="font-semibold text-slate-900">{title}</h4>

      <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
    </div>
  );
}