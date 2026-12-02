"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FileText,
  Linkedin,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { PORTFOLIO_DATA, SHARED_CONTACT } from "@/data/portfolio";

export function Hero() {
  const { locale } = useApp();
  const data = PORTFOLIO_DATA[locale];
  const { hero, kpis } = data;

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-[var(--border-color)] bg-[var(--bg-page)]"
    >
      {/* Subtle Emerald Radial Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#059669]/10 blur-3xl dark:bg-[#34D399]/10"
      />

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Positioning */}
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#059669]/25 bg-[var(--accent-soft)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-soft-text)]">
              <Sparkles className="h-3.5 w-3.5 text-[#059669] dark:text-[#34D399]" />
              <span>{hero.badge}</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-[family-name:var(--font-jakarta)] text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
                {hero.name}
              </h1>
              <p className="font-[family-name:var(--font-jakarta)] text-lg font-semibold leading-snug text-[#059669] dark:text-[#34D399] sm:text-xl">
                {hero.headline}
              </p>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
              {hero.subheadline}
            </p>

            <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
              <MapPin className="h-4 w-4 text-[#059669] dark:text-[#34D399]" />
              <span>{hero.locationLabel}</span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={SHARED_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#059669] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#047857] dark:bg-[#34D399] dark:text-[#0A0A0A] dark:hover:bg-[#10B981]"
              >
                <MessageCircle className="h-4 w-4" />
                {hero.ctaPrimary}
              </a>

              <Link
                href="/cv"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[#059669] hover:text-[#059669] dark:hover:border-[#34D399] dark:hover:text-[#34D399]"
              >
                <FileText className="h-4 w-4" />
                {hero.ctaCv}
              </Link>

              <a
                href={SHARED_CONTACT.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:border-[#059669] hover:text-[var(--text-primary)] dark:hover:border-[#34D399]"
              >
                <Linkedin className="h-4 w-4" />
                {hero.ctaLinkedin}
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Portrait */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative w-full max-w-sm">
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-[#059669]/20 via-transparent to-[#059669]/10 dark:from-[#34D399]/20 dark:to-[#34D399]/5"
              />
              <div className="relative overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-md">
                <Image
                  src={SHARED_CONTACT.photoPath}
                  alt={hero.photoAlt}
                  width={900}
                  height={1020}
                  priority
                  className="h-auto w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>

        {/* KPI Impact Strip */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-2xs transition-colors hover:border-[#059669]/50 dark:hover:border-[#34D399]/50"
            >
              <div className="font-[family-name:var(--font-jakarta)] text-2xl font-extrabold tracking-tight text-[#059669] dark:text-[#34D399] sm:text-3xl">
                {kpi.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                {kpi.label}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                {kpi.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
