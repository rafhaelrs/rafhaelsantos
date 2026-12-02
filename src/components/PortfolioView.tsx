"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUp,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Cpu,
  ExternalLink,
  FileCheck2,
  FileText,
  GraduationCap,
  HeartHandshake,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Play,
  Quote,
  Server,
  ShieldCheck,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  PORTFOLIO_DATA,
  SHARED_CONTACT,
  type PillarItem,
} from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";

function PillarIcon({ icon }: { icon: PillarItem["icon"] }) {
  const cls = "h-5 w-5 text-[#059669] dark:text-[#34D399]";
  switch (icon) {
    case "governance":
      return <Layers className={cls} />;
    case "ai":
      return <Cpu className={cls} />;
    case "infrastructure":
      return <Server className={cls} />;
    case "education":
      return <GraduationCap className={cls} />;
  }
}

export function PortfolioView() {
  const { locale } = useApp();
  const data = PORTFOLIO_DATA[locale];
  const [showAllExperience, setShowAllExperience] = useState(false);

  const featuredExp = data.experience.items.filter((e) => e.featured);
  const earlierExp = data.experience.items.filter((e) => !e.featured);

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
      <Navbar />

      <main>
        <Hero />

        {/* ABOUT & PILLARS */}
        <section
          id="sobre"
          className="scroll-mt-20 border-b border-[var(--border-color)] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#059669] dark:text-[#34D399]">
                {data.about.eyebrow}
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-jakarta)] text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                {data.about.title}
              </h2>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-12">
              <div className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)] lg:col-span-7">
                <p>{data.about.bio1}</p>
                <p>{data.about.bio2}</p>
              </div>
              <div className="lg:col-span-5">
                <blockquote className="h-full rounded-2xl border border-[#059669]/25 bg-[var(--accent-soft)] p-6">
                  <Quote className="h-6 w-6 text-[#059669] dark:text-[#34D399]" />
                  <p className="mt-3 text-sm font-medium leading-relaxed text-[var(--text-primary)] sm:text-base">
                    “{data.about.quote}”
                  </p>
                </blockquote>
              </div>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {data.about.pillars.map((pillar) => (
                <article
                  key={pillar.title}
                  className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-2xs transition-colors hover:border-[#059669]/50 dark:hover:border-[#34D399]/50"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)]">
                    <PillarIcon icon={pillar.icon} />
                  </div>
                  <h3 className="mt-4 font-[family-name:var(--font-jakarta)] text-base font-bold text-[var(--text-primary)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-[#059669] dark:text-[#34D399]">
                    {pillar.subtitle}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CASES & VIDEO */}
        <section
          id="cases"
          className="scroll-mt-20 border-b border-[var(--border-color)] bg-[var(--bg-surface)]/50 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#059669] dark:text-[#34D399]">
                {data.cases.eyebrow}
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-jakarta)] text-2xl font-bold tracking-tight sm:text-3xl">
                {data.cases.title}
              </h2>
              <p className="mt-2 text-base text-[var(--text-secondary)]">
                {data.cases.subtitle}
              </p>
            </div>

            {/* Featured Video Presentation (16:9) */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-2xs">
              <div className="grid items-center gap-6 p-5 sm:p-7 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[var(--border-color)] bg-black">
                    <iframe
                      src={SHARED_CONTACT.youtubeEmbedUrl}
                      title={data.cases.videoTitle}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full"
                    />
                  </div>
                </div>
                <div className="space-y-4 lg:col-span-5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-soft-text)]">
                    <Play className="h-3.5 w-3.5 text-[#059669] dark:text-[#34D399]" />
                    {data.cases.videoBadge}
                  </span>
                  <h3 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-[var(--text-primary)]">
                    {data.cases.videoTitle}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {data.cases.videoDescription}
                  </p>
                  <a
                    href={SHARED_CONTACT.youtubeWatchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#059669] hover:underline dark:text-[#34D399]"
                  >
                    {data.cases.videoCta}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* 4 Structured Case Studies */}
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {data.cases.items.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-2xs transition-colors hover:border-[#059669]/50 dark:hover:border-[#34D399]/50"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[var(--text-secondary)]">
                        {item.tag}
                      </span>
                      <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-xs font-bold text-[var(--accent-soft-text)]">
                        {item.metric}
                      </span>
                    </div>

                    <h3 className="mt-3 font-[family-name:var(--font-jakarta)] text-lg font-bold leading-snug text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]">
                      <Building2 className="h-3.5 w-3.5" />
                      {item.organization}
                    </p>

                    <dl className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      <div>
                        <dt className="inline font-semibold text-[var(--text-primary)]">
                          {data.cases.labels.context}:{" "}
                        </dt>
                        <dd className="inline">{item.context}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-[var(--text-primary)]">
                          {data.cases.labels.action}:{" "}
                        </dt>
                        <dd className="inline">{item.action}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-[#059669] dark:text-[#34D399]">
                          {data.cases.labels.result}:{" "}
                        </dt>
                        <dd className="inline font-medium text-[var(--text-primary)]">
                          {item.result}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border-color)] pt-4">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border-color)] bg-[var(--bg-page)] px-2.5 py-0.5 text-xs font-medium text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROFESSIONAL EXPERIENCE */}
        <section
          id="trajetoria"
          className="scroll-mt-20 border-b border-[var(--border-color)] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#059669] dark:text-[#34D399]">
                {data.experience.eyebrow}
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-jakarta)] text-2xl font-bold tracking-tight sm:text-3xl">
                {data.experience.title}
              </h2>
              <p className="mt-2 text-base text-[var(--text-secondary)]">
                {data.experience.subtitle}
              </p>
            </div>

            <div className="mt-10 space-y-5">
              {featuredExp.map((exp) => (
                <article
                  key={exp.id}
                  className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-2xs"
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div>
                      <h3 className="font-[family-name:var(--font-jakarta)] text-lg font-bold text-[var(--text-primary)]">
                        {exp.role}
                      </h3>
                      <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold text-[#059669] dark:text-[#34D399]">
                        <span className="inline-flex items-center gap-1.5">
                          <Briefcase className="h-3.5 w-3.5" />
                          {exp.company}
                        </span>
                        <span className="text-[var(--text-muted)]">·</span>
                        <span className="font-normal text-[var(--text-secondary)]">
                          {exp.type}
                        </span>
                      </p>
                    </div>
                    <div className="text-left sm:text-right">
                      <span className="inline-block rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-soft-text)]">
                        {exp.period}
                      </span>
                      <p className="mt-1 text-xs text-[var(--text-muted)]">
                        {exp.location}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm font-medium text-[var(--text-primary)]">
                    {exp.summary}
                  </p>

                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {exp.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#059669] dark:text-[#34D399]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5 pt-1">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[var(--border-color)] bg-[var(--bg-page)] px-2.5 py-0.5 text-xs font-medium text-[var(--text-secondary)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            {/* Expandable Earlier Career History */}
            <div className="mt-6">
              <button
                type="button"
                onClick={() => setShowAllExperience((prev) => !prev)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[#059669] hover:text-[#059669] dark:hover:border-[#34D399] dark:hover:text-[#34D399]"
              >
                {showAllExperience ? (
                  <>
                    <ChevronUp className="h-4 w-4" />
                    {data.experience.showLess}
                  </>
                ) : (
                  <>
                    <ChevronDown className="h-4 w-4" />
                    {data.experience.showMore}
                  </>
                )}
              </button>

              {showAllExperience && (
                <div className="mt-5 space-y-4">
                  <p className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
                    {data.experience.earlierLabel}
                  </p>
                  <div className="grid gap-4 md:grid-cols-2">
                    {earlierExp.map((exp) => (
                      <article
                        key={exp.id}
                        className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-[family-name:var(--font-jakarta)] text-base font-bold text-[var(--text-primary)]">
                              {exp.role}
                            </h3>
                            <p className="text-xs font-semibold text-[#059669] dark:text-[#34D399]">
                              {exp.company} · {exp.type}
                            </p>
                          </div>
                          <span className="shrink-0 rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-secondary)]">
                            {exp.period}
                          </span>
                        </div>
                        <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {exp.summary}
                        </p>
                        <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {exp.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#059669] dark:bg-[#34D399]" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* SKILLS, EDUCATION & CERTIFICATIONS */}
        <section
          id="competencias"
          className="scroll-mt-20 border-b border-[var(--border-color)] bg-[var(--bg-surface)]/50 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#059669] dark:text-[#34D399]">
                {data.skills.eyebrow}
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-jakarta)] text-2xl font-bold tracking-tight sm:text-3xl">
                {data.skills.title}
              </h2>
              <p className="mt-2 text-base text-[var(--text-secondary)]">
                {data.skills.subtitle}
              </p>
            </div>

            {/* 4 Skill Domains */}
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {data.skills.groups.map((group) => (
                <div
                  key={group.title}
                  className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-2xs"
                >
                  <h3 className="font-[family-name:var(--font-jakarta)] text-base font-bold text-[var(--text-primary)]">
                    {group.title}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Education, Certifications & Courses */}
            <div className="mt-6 grid gap-5 lg:grid-cols-3">
              {/* Education */}
              <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6">
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
                  <GraduationCap className="h-4 w-4 text-[#059669] dark:text-[#34D399]" />
                  {data.skills.educationTitle}
                </div>
                <div className="mt-4 space-y-4">
                  {data.skills.education.map((edu) => (
                    <div key={edu.institution}>
                      <div className="text-sm font-semibold text-[var(--text-primary)]">
                        {edu.degree}
                      </div>
                      <div className="text-xs text-[var(--text-secondary)]">
                        {edu.institution}
                      </div>
                      <div className="mt-0.5 text-xs font-medium text-[#059669] dark:text-[#34D399]">
                        {edu.period}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6">
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
                  <Award className="h-4 w-4 text-[#059669] dark:text-[#34D399]" />
                  {data.skills.certificationsTitle}
                </div>
                <div className="mt-4 space-y-4">
                  {data.skills.certifications.map((cert) => (
                    <div key={cert.title}>
                      <div className="text-sm font-semibold text-[var(--text-primary)]">
                        {cert.title}
                      </div>
                      <div className="text-xs text-[var(--text-secondary)]">
                        {cert.issuer} · {cert.date}
                      </div>
                      {cert.credential && (
                        <div className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                          {cert.credential}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Courses */}
              <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6">
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
                  <BookOpen className="h-4 w-4 text-[#059669] dark:text-[#34D399]" />
                  {data.skills.coursesTitle}
                </div>
                <ul className="mt-4 space-y-2 text-sm text-[var(--text-secondary)]">
                  {data.skills.courses.map((course) => (
                    <li key={course} className="flex items-center gap-2">
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#059669] dark:text-[#34D399]" />
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* VOLUNTEERING & COMMUNITY LEADERSHIP */}
        <section className="border-b border-[var(--border-color)] py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#059669] dark:text-[#34D399]">
                {data.volunteering.eyebrow}
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-jakarta)] text-2xl font-bold tracking-tight sm:text-3xl">
                {data.volunteering.title}
              </h2>
              <p className="mt-2 text-base text-[var(--text-secondary)]">
                {data.volunteering.subtitle}
              </p>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {data.volunteering.items.map((item) => (
                <article
                  key={item.role}
                  className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)]">
                        <HeartHandshake className="h-4 w-4 text-[#059669] dark:text-[#34D399]" />
                      </span>
                      <h3 className="font-[family-name:var(--font-jakarta)] text-base font-bold text-[var(--text-primary)]">
                        {item.role}
                      </h3>
                    </div>
                    <span className="shrink-0 rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-xs font-semibold text-[var(--text-secondary)]">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* RECOMMENDATIONS */}
        <section
          id="recomendacoes"
          className="scroll-mt-20 border-b border-[var(--border-color)] bg-[var(--bg-surface)]/50 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#059669] dark:text-[#34D399]">
                {data.recommendations.eyebrow}
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-jakarta)] text-2xl font-bold tracking-tight sm:text-3xl">
                {data.recommendations.title}
              </h2>
              <p className="mt-2 text-base text-[var(--text-secondary)]">
                {data.recommendations.subtitle}
              </p>
            </div>

            {/* Featured Official Recommendation Letter */}
            <article className="mt-8 rounded-2xl border-2 border-[#059669]/35 bg-[var(--bg-surface)] p-6 shadow-sm sm:p-8 dark:border-[#34D399]/35">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-soft)] px-3.5 py-1 text-xs font-bold text-[var(--accent-soft-text)]">
                  <FileCheck2 className="h-3.5 w-3.5 text-[#059669] dark:text-[#34D399]" />
                  {data.recommendations.officialBadge}
                </span>
                <span className="text-xs text-[var(--text-muted)]">
                  {data.recommendations.featuredLetter.date}
                </span>
              </div>

              <blockquote className="mt-5 text-base leading-relaxed text-[var(--text-primary)] sm:text-lg">
                “{data.recommendations.featuredLetter.quote}”
              </blockquote>

              <div className="mt-6 flex flex-col justify-between gap-3 border-t border-[var(--border-color)] pt-4 sm:flex-row sm:items-center">
                <div>
                  <div className="font-[family-name:var(--font-jakarta)] text-base font-bold text-[var(--text-primary)]">
                    {data.recommendations.featuredLetter.name}
                  </div>
                  <div className="text-sm font-medium text-[#059669] dark:text-[#34D399]">
                    {data.recommendations.featuredLetter.role}
                  </div>
                </div>
                {data.recommendations.featuredLetter.privacyNote && (
                  <p className="max-w-md text-xs leading-relaxed text-[var(--text-muted)] sm:text-right">
                    {data.recommendations.featuredLetter.privacyNote}
                  </p>
                )}
              </div>
            </article>

            {/* 4 LinkedIn Recommendations Grid */}
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {data.recommendations.items.map((rec) => (
                <article
                  key={rec.id}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-2xs"
                >
                  <div>
                    <Quote className="h-5 w-5 text-[#059669]/60 dark:text-[#34D399]/60" />
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      “{rec.quote}”
                    </p>
                  </div>

                  <div className="mt-5 flex items-end justify-between gap-3 border-t border-[var(--border-color)] pt-4">
                    <div>
                      <div className="font-[family-name:var(--font-jakarta)] text-sm font-bold text-[var(--text-primary)]">
                        {rec.name}
                      </div>
                      <div className="mt-0.5 text-xs text-[var(--text-secondary)]">
                        {rec.role}
                      </div>
                      <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                        {rec.date}
                      </div>
                    </div>

                    {rec.linkedin && (
                      <a
                        href={rec.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${rec.name} - ${data.recommendations.viewLinkedin}`}
                        title={data.recommendations.viewLinkedin}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[var(--border-color)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-[#059669] hover:text-[#059669] dark:hover:border-[#34D399] dark:hover:text-[#34D399]"
                      >
                        <Linkedin className="h-3.5 w-3.5" />
                        LinkedIn
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contato" className="scroll-mt-20 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-7 shadow-sm sm:p-10">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="space-y-4 lg:col-span-7">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-soft-text)]">
                    <span className="h-2 w-2 rounded-full bg-[#059669] dark:bg-[#34D399]" />
                    {data.contact.availability}
                  </span>
                  <h2 className="font-[family-name:var(--font-jakarta)] text-2xl font-bold tracking-tight sm:text-3xl">
                    {data.contact.title}
                  </h2>
                  <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                    {data.contact.subtitle}
                  </p>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={SHARED_CONTACT.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#059669] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#047857] dark:bg-[#34D399] dark:text-[#0A0A0A] dark:hover:bg-[#10B981]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      {data.contact.whatsappAction}
                    </a>
                    <a
                      href={`mailto:${SHARED_CONTACT.email}`}
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[#059669] hover:text-[#059669] dark:hover:border-[#34D399] dark:hover:text-[#34D399]"
                    >
                      <Mail className="h-4 w-4" />
                      {data.contact.emailAction}
                    </a>
                  </div>
                </div>

                <div className="space-y-3 lg:col-span-5">
                  <a
                    href={`mailto:${SHARED_CONTACT.email}`}
                    className="flex items-center gap-3.5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] p-4 transition-colors hover:border-[#059669] dark:hover:border-[#34D399]"
                  >
                    <Mail className="h-5 w-5 text-[#059669] dark:text-[#34D399]" />
                    <div>
                      <div className="text-xs font-medium text-[var(--text-muted)]">
                        {data.contact.emailLabel}
                      </div>
                      <div className="text-sm font-semibold text-[var(--text-primary)]">
                        {SHARED_CONTACT.email}
                      </div>
                    </div>
                  </a>

                  <a
                    href={SHARED_CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] p-4 transition-colors hover:border-[#059669] dark:hover:border-[#34D399]"
                  >
                    <MessageCircle className="h-5 w-5 text-[#059669] dark:text-[#34D399]" />
                    <div>
                      <div className="text-xs font-medium text-[var(--text-muted)]">
                        {data.contact.whatsappLabel}
                      </div>
                      <div className="text-sm font-semibold text-[var(--text-primary)]">
                        {SHARED_CONTACT.phoneDisplay}
                      </div>
                    </div>
                  </a>

                  <a
                    href={SHARED_CONTACT.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] p-4 transition-colors hover:border-[#059669] dark:hover:border-[#34D399]"
                  >
                    <Linkedin className="h-5 w-5 text-[#059669] dark:text-[#34D399]" />
                    <div>
                      <div className="text-xs font-medium text-[var(--text-muted)]">
                        {data.contact.linkedinLabel}
                      </div>
                      <div className="text-sm font-semibold text-[var(--text-primary)]">
                        /in/rafhael-rodrigo-santos
                      </div>
                    </div>
                  </a>

                  <div className="flex items-center gap-3.5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] p-4">
                    <MapPin className="h-5 w-5 text-[#059669] dark:text-[#34D399]" />
                    <div>
                      <div className="text-xs font-medium text-[var(--text-muted)]">
                        {data.contact.locationLabel}
                      </div>
                      <div className="text-sm font-semibold text-[var(--text-primary)]">
                        {data.contact.locationValue}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* GLOBAL FOOTER */}
      <footer className="no-print border-t border-[var(--border-color)] bg-[var(--bg-surface)]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <div className="font-[family-name:var(--font-jakarta)] text-sm font-bold text-[var(--text-primary)]">
              {SHARED_CONTACT.fullName}
            </div>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              {data.footer.tagline}
            </p>
            <p className="mt-1 text-[11px] text-[var(--text-muted)]">
              © {new Date().getFullYear()} {SHARED_CONTACT.shortName}.{" "}
              {data.footer.rights}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/cv"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-color)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[#059669] dark:hover:border-[#34D399]"
            >
              <FileText className="h-3.5 w-3.5 text-[#059669] dark:text-[#34D399]" />
              {data.nav.cvButton}
            </Link>
            <a
              href="#inicio"
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-color)] px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:border-[#059669] hover:text-[var(--text-primary)] dark:hover:border-[#34D399]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              {data.footer.backToTop}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
