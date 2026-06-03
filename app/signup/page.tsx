"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function SignupPage() {
  return (
    <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center bg-white px-6 relative overflow-hidden">

        {/* subtle background depth */}
        <div className="absolute inset-0">
            <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-violet-200/30 blur-[140px]" />
        </div>

        <div className="w-full max-w-md relative">

            {/* header */}
            <div className="text-center mb-8">
            <h1 className="text-3xl font-semibold text-slate-950 tracking-tight">
                Create your account
            </h1>
            <p className="mt-2 text-slate-600 text-sm">
                Start using InsightFlow in under a minute
            </p>
            </div>

            {/* form */}
            <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_25px_80px_rgba(0,0,0,0.08)] p-6">

            <div className="space-y-4">

                <div>
                <label className="text-sm text-slate-600">Full name</label>
                <input
                    type="text"
                    placeholder="type your name"
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 outline-none focus:border-violet-500 transition"
                />
                </div>

                <div>
                <label className="text-sm text-slate-600">Work email</label>
                <input
                    type="email"
                    placeholder="example@google.com"
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 outline-none focus:border-violet-500 transition"
                />
                </div>

                <div>
                <label className="text-sm text-slate-600">Password</label>
                <input
                    type="password"
                    placeholder="Create a secure password"
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 outline-none focus:border-violet-500 transition"
                />
                </div>

            </div>

            {/* CTA */}
            <button className="mt-6 w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-3.5 text-white font-medium shadow-lg shadow-violet-500/15 transition hover:scale-[1.01]">
                Create account
                <ArrowRight className="h-4 w-4" />
            </button>

            {/* micro trust */}
            <div className="mt-4 text-center text-xs text-slate-500 leading-relaxed">
                By creating an account, you agree to our Terms and Privacy Policy.
            </div>
            </div>

            {/* footer link */}
            <p className="mt-6 text-center text-sm text-slate-600">
            Already have an account?{" "}
            <Link href="/login" className="text-violet-600 font-medium hover:text-violet-700">
                Sign in
            </Link>
            </p>

        </div>
        </div>
        <Footer />
    </>
  );
}