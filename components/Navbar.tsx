"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import Image from "next/image";

const navLinks = [
  { name: "Features", href: "/features" },
  { name: "Contact", href: "/contact" },
  { name: "Pricing", href: "/pricing" },
  { name: "Blog", href: "/blog" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Background blur layer */}
      <div className="absolute inset-0 bg-white/70 backdrop-blur-xl border-b border-slate-200/60 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6">
        <nav className="flex h-20 items-center justify-between relative">

          {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-md overflow-hidden">
            <Image
              src="/icons/logo.png"
              alt="InsightFlow AI Logo"
              width={44}
              height={44}
              className="object-contain"
              priority
            />
          </div>

          <h1 className="text-lg font-bold tracking-tight text-slate-900">
            InsightFlow AI
          </h1>
        </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="relative text-sm font-medium text-slate-600 transition hover:text-slate-900 group"
              >
                {item.name}
                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition"
            >
              Sign in
            </Link>

            <Link
              href="/signup"
              className="group relative overflow-hidden flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-5 py-3 font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:scale-105"
            >
              Get Started
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              <span className="absolute inset-0 -translate-x-full bg-white/20 skew-x-12 transition-transform duration-700 group-hover:translate-x-full" />
            </Link>
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 rounded-xl hover:bg-slate-100 transition"
            aria-label="Toggle menu"
          >
            {open ? (
              <X className="h-6 w-6 text-slate-900" />
            ) : (
              <Menu className="h-6 w-6 text-slate-900" />
            )}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute left-0 right-0 top-20 mx-auto max-w-7xl px-6 transition-all duration-300 ${
          open ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="rounded-3xl border border-slate-200 bg-white/90 backdrop-blur-xl shadow-xl p-6">
          <div className="flex flex-col gap-5">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-slate-700 font-medium hover:text-slate-900 transition"
              >
                {item.name}
              </Link>
            ))}

            <div className="border-t pt-5 flex flex-col gap-3">
              <Link
                href="/login"
                className="text-center text-sm font-medium text-slate-600"
              >
                Sign in
              </Link>

              <Link
                href="/signup"
                className="rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 py-3 text-center text-sm font-semibold text-white shadow-lg"
              >
                Get Started Free
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}