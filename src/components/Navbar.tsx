"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, Moon, Sun, FileText, X } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { PORTFOLIO_DATA, SHARED_CONTACT, type Locale } from "@/data/portfolio";

const LOCALES: { code: Locale; label: string }[] = [
  { code: "pt", label: "PT" },
  { code: "en", label: "EN" },
  { code: "es", label: "ES" },
];

export function Navbar() {
  const { theme, toggleTheme, locale, setLocale, mounted } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const t = PORTFOLIO_DATA[locale].nav;

  const links = [
    { href: "#sobre", label: t.about },
    { href: "#cases", label: t.cases },
    { href: "#trajetoria", label: t.experience },
    { href: "#competencias", label: t.skills },
    { href: "#recomendacoes", label: t.recommendations },
    { href: "#contato", label: t.contact },
  ];

  return (
    <header className="no-print sticky top-0 z-50 border-b border-[var(--border-color)] bg-[var(--bg-page)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-[var(--text-primary)]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#059669] dark:bg-[#34D399] font-[family-name:var(--font-jakarta)] text-sm font-bold text-white dark:text-[#0A0A0A] shadow-xs transition-transform group-hover:scale-105">
            RS
          </span>
          <div className="leading-tight">
            <span className="block font-[family-name:var(--font-jakarta)] text-sm font-bold tracking-tight">
              {SHARED_CONTACT.shortName}
            </span>
            <span className="block text-[11px] text-[var(--text-secondary)]">
              TI · Governança · IA
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[#059669] dark:hover:text-[#34D399]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          {/* Language Switcher */}
          <div
            className="flex items-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] p-0.5"
            role="group"
            aria-label="Language switcher"
          >
            {LOCALES.map(({ code, label }) => {
              const active = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  className={`cursor-pointer rounded-md px-2 py-1 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#059669] text-white dark:bg-[#34D399] dark:text-[#0A0A0A]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                  aria-pressed={active}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? t.themeLight : t.themeDark}
            title={theme === "dark" ? t.themeLight : t.themeDark}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[#059669] dark:hover:border-[#34D399]"
          >
            {mounted && theme === "dark" ? (
              <Sun className="h-4 w-4 text-[#34D399]" />
            ) : (
              <Moon className="h-4 w-4 text-[#171717]" />
            )}
          </button>

          {/* CV Button */}
          <Link
            href="/cv"
            className="hidden items-center gap-1.5 rounded-lg bg-[#059669] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#047857] dark:bg-[#34D399] dark:text-[#0A0A0A] dark:hover:bg-[#10B981] sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5" />
            {t.cvButton}
          </Link>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Menu"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)] lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <div className="border-t border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-2 py-1.5 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[#059669] dark:hover:text-[#34D399]"
              >
                {item.label}
              </a>
            ))}
            <Link
              href="/cv"
              onClick={() => setMenuOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#059669] px-4 py-2.5 text-sm font-semibold text-white dark:bg-[#34D399] dark:text-[#0A0A0A]"
            >
              <FileText className="h-4 w-4" />
              {t.cvButton}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
