"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Mail, MapPin, Phone, Printer, Linkedin } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { PORTFOLIO_DATA, SHARED_CONTACT, type Locale } from "@/data/portfolio";

const LOCALES: { code: Locale; label: string }[] = [
  { code: "pt", label: "PT" },
  { code: "en", label: "EN" },
  { code: "es", label: "ES" },
];

export default function CvPage() {
  const { locale, setLocale } = useApp();
  const data = PORTFOLIO_DATA[locale];
  const { cvPage } = data;

  return (
    <div className="min-h-screen bg-[var(--bg-page)] py-8 px-4 sm:px-6">
      {/* Top Action Bar (hidden when printing) */}
      <div className="no-print mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] hover:border-[#059669] dark:hover:border-[#34D399]"
        >
          <ArrowLeft className="h-4 w-4" />
          {cvPage.backToPortfolio}
        </Link>

        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] p-0.5">
            {LOCALES.map(({ code, label }) => (
              <button
                key={code}
                type="button"
                onClick={() => setLocale(code)}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                  locale === code
                    ? "bg-[#059669] text-white dark:bg-[#34D399] dark:text-[#0A0A0A]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#059669] px-4 py-2 text-sm font-semibold text-white hover:bg-[#047857] dark:bg-[#34D399] dark:text-[#0A0A0A] dark:hover:bg-[#10B981]"
          >
            <Printer className="h-4 w-4" />
            {cvPage.printButton}
          </button>
        </div>
      </div>

      {/* Printable A4 Executive CV Sheet */}
      <article className="mx-auto max-w-4xl rounded-2xl border border-[var(--border-color)] bg-white p-8 text-[#171717] shadow-sm sm:p-12 print:rounded-none print:border-0 print:p-0 print:shadow-none">
        {/* Header */}
        <header className="border-b-2 border-[#059669] pb-5">
          <h1 className="font-[family-name:var(--font-jakarta)] text-3xl font-extrabold tracking-tight text-[#171717]">
            {SHARED_CONTACT.fullName}
          </h1>
          <p className="mt-1 text-base font-semibold text-[#059669]">
            {data.hero.headline}
          </p>

          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-[#525252]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#059669]" />
              {data.contact.locationValue}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-[#059669]" />
              {SHARED_CONTACT.email}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-[#059669]" />
              {SHARED_CONTACT.phoneDisplay}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Linkedin className="h-3.5 w-3.5 text-[#059669]" />
              linkedin.com/in/rafhael-rodrigo-santos-06829a2b
            </span>
          </div>
        </header>

        {/* Executive Summary */}
        <section className="mt-6">
          <h2 className="font-[family-name:var(--font-jakarta)] text-xs font-extrabold uppercase tracking-widest text-[#059669]">
            {cvPage.summaryTitle}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#404040]">
            {data.about.bio1} {data.about.bio2}
          </p>
        </section>

        {/* Key Metrics */}
        <section className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {data.kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-lg border border-[#E5E5E5] bg-[#FAFAFA] p-3"
            >
              <div className="font-[family-name:var(--font-jakarta)] text-lg font-extrabold text-[#059669]">
                {kpi.value}
              </div>
              <div className="text-xs font-semibold text-[#171717]">
                {kpi.label}
              </div>
            </div>
          ))}
        </section>

        {/* Experience */}
        <section className="mt-7">
          <h2 className="font-[family-name:var(--font-jakarta)] text-xs font-extrabold uppercase tracking-widest text-[#059669]">
            {cvPage.experienceTitle}
          </h2>

          <div className="mt-3 space-y-5">
            {data.experience.items.map((exp) => (
              <div
                key={exp.id}
                className="print-break-inside-avoid border-l-2 border-[#E5E5E5] pl-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#171717]">
                    {exp.role}{" "}
                    <span className="font-semibold text-[#059669]">
                      — {exp.company}
                    </span>
                  </h3>
                  <span className="text-xs font-semibold text-[#525252]">
                    {exp.period}
                  </span>
                </div>
                <div className="text-[11px] text-[#737373]">
                  {exp.location} · {exp.type}
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-[#404040]">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="print-break-inside-avoid mt-7">
          <h2 className="font-[family-name:var(--font-jakarta)] text-xs font-extrabold uppercase tracking-widest text-[#059669]">
            {cvPage.skillsTitle}
          </h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {data.skills.groups.map((group) => (
              <div key={group.title} className="text-xs leading-relaxed">
                <span className="font-bold text-[#171717]">{group.title}: </span>
                <span className="text-[#404040]">{group.items.join(" · ")}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Certifications */}
        <div className="print-break-inside-avoid mt-7 grid gap-6 sm:grid-cols-2">
          <section>
            <h2 className="font-[family-name:var(--font-jakarta)] text-xs font-extrabold uppercase tracking-widest text-[#059669]">
              {cvPage.educationTitle}
            </h2>
            <div className="mt-2.5 space-y-2.5">
              {data.skills.education.map((edu) => (
                <div key={edu.institution} className="text-xs">
                  <div className="font-bold text-[#171717]">{edu.degree}</div>
                  <div className="text-[#525252]">
                    {edu.institution} ({edu.period})
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-jakarta)] text-xs font-extrabold uppercase tracking-widest text-[#059669]">
              {cvPage.certificationsTitle}
            </h2>
            <ul className="mt-2.5 space-y-1.5 text-xs text-[#404040]">
              {data.skills.certifications.map((cert) => (
                <li key={cert.title}>
                  <span className="font-bold text-[#171717]">{cert.title}</span>{" "}
                  — {cert.issuer} ({cert.date})
                </li>
              ))}
              <li>
                <span className="font-bold text-[#171717]">
                  {data.skills.coursesTitle}:{" "}
                </span>
                {data.skills.courses.join(" · ")}
              </li>
            </ul>
          </section>
        </div>

        {/* Volunteering */}
        <section className="print-break-inside-avoid mt-6 border-t border-[#E5E5E5] pt-5">
          <h2 className="font-[family-name:var(--font-jakarta)] text-xs font-extrabold uppercase tracking-widest text-[#059669]">
            {cvPage.volunteeringTitle}
          </h2>
          <div className="mt-2 space-y-2 text-xs text-[#404040]">
            {data.volunteering.items.map((vol) => (
              <p key={vol.role}>
                <span className="font-bold text-[#171717]">
                  {vol.role} ({vol.period}):{" "}
                </span>
                {vol.description}
              </p>
            ))}
          </div>
          <p className="mt-4 text-[11px] italic text-[#737373]">
            {cvPage.referencesNote}
          </p>
        </section>
      </article>
    </div>
  );
}
