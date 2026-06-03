"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function LoginPage() {
  return (
    <>
        <Navbar />
        <div className="min-h-screen grid lg:grid-cols-2 bg-white overflow-hidden">

        {/* LEFT: VISUAL SYSTEM SIDE */}
        <div className="relative hidden lg:flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">

            {/* ambient glow system */}
            <div className="absolute inset-0">
            <div className="absolute top-[-100px] left-[-80px] h-[400px] w-[400px] rounded-full bg-violet-500/20 blur-[120px]" />
            <div className="absolute bottom-[-120px] right-[-100px] h-[500px] w-[500px] rounded-full bg-indigo-500/20 blur-[140px]" />
            </div>

            {/* grid overlay */}
            <div
            className="absolute inset-0 opacity-[0.08]"
            style={{
                backgroundImage:
                "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px)",
                backgroundSize: "60px 60px",
            }}
            />

            {/* content */}
            <div className="relative max-w-lg text-center px-10">

            <p className="text-violet-300 text-sm tracking-wide">
                INSIGHTFLOW PLATFORM
            </p>

            <h1 className="mt-6 text-4xl font-semibold text-white leading-tight">
                Decisions become clearer when signals are unified
            </h1>

            <p className="mt-5 text-slate-300 text-sm leading-relaxed">
                Connect product behavior, revenue data, and customer activity into a single predictive system.
            </p>

            {/* visual mock */}
            <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur">
                <Image
                src="/avatars/Dash.png"
                alt="Dashboard preview"
                width={900}
                height={600}
                className="rounded-xl"
                />
            </div>

            </div>
        </div>

        {/* RIGHT: AUTH PANEL */}
        <div className="flex items-center justify-center px-6 py-16 relative">

            {/* soft background glow */}
            <div className="absolute inset-0">
            <div className="absolute top-[-120px] right-[-80px] h-[400px] w-[400px] rounded-full bg-violet-200/30 blur-[120px]" />
            </div>

            <div className="w-full max-w-md relative">

            {/* header */}
            <div className="mb-10">
                <h2 className="text-3xl font-semibold text-slate-950">
                Welcome back
                </h2>
                <p className="mt-2 text-slate-600">
                Sign in to your InsightFlow workspace
                </p>
            </div>

            {/* form card */}
            <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_40px_120px_rgba(0,0,0,0.10)] p-6">

                <label className="text-sm text-slate-600">Email</label>
                <input
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-violet-500 transition"
                placeholder="example@google.com"
                />

                <label className="text-sm text-slate-600 mt-5 block">Password</label>
                <input
                type="password"
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-violet-500 transition"
                placeholder="••••••••"
                />

                <button className="mt-6 w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-3.5 text-white font-medium shadow-lg shadow-violet-500/20 transition hover:scale-[1.02]">
                Sign in
                <ArrowRight className="h-4 w-4" />
                </button>

                <div className="mt-5 flex justify-between text-sm text-slate-500">
                <Link href="#" className="hover:text-slate-700">
                    Forgot password
                </Link>
                </div>
            </div>

            {/* footer */}
            <p className="mt-6 text-center text-sm text-slate-500">
                Don’t have an account?{" "}
                <Link href="/signup" className="text-violet-600 font-medium">
                Create workspace
                </Link>
            </p>
            </div>
        </div>
        </div>
        <Footer />
    </>
  );
}