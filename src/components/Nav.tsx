"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { List, X } from "@phosphor-icons/react";
import { Button } from "./ui/Button";
import { Logo } from "./ui/Logo";

const links = [
  { label: "Product", href: "#product" },
  { label: "How it works", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "Early access", href: "#cohort" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav
        className="shell gutter flex h-[72px] items-center justify-between"
        aria-label="Main"
      >
        <a href="#top" className="flex items-center" aria-label="Formi home">
          <Logo className="h-7 w-auto text-accent" />
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-[0.9375rem] text-ink-soft transition-colors duration-200 hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {/* Wrapped rather than given `hidden` directly: the Button base sets
              inline-flex, and Tailwind emits it after hidden, so the utility on
              the button itself would lose the cascade and never hide. */}
          <span className="hidden sm:block">
            <Button href="#demo">Book a demo call</Button>
          </span>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line-strong text-ink lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
          >
            <List size={20} weight="regular" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 bg-ink text-paper lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="gutter flex h-[72px] items-center justify-between">
              {/* Teal reaches only 3.4:1 on the ink sheet, so the mark flips to
                  paper here rather than sitting muddy against the background. */}
              <Logo className="h-7 w-auto text-paper" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-paper/25 text-paper"
                aria-label="Close menu"
              >
                <X size={20} weight="regular" />
              </button>
            </div>

            <ul className="gutter mt-10 flex flex-col">
              {links.map((link) => (
                <li key={link.href} className="border-b border-paper/15">
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-5 font-display text-[1.75rem] font-medium tracking-[-0.02em]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="gutter mt-10">
              <Button
                href="#demo"
                variant="onDark"
                size="lg"
                className="w-full"
                onClick={() => setOpen(false)}
              >
                Book a demo call
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
