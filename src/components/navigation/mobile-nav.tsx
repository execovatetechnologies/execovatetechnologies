"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Accordion from "@radix-ui/react-accordion";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Mail, Phone, X } from "lucide-react";
import { navigation } from "@/data/navigation";
import { site } from "@/lib/site";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { cn, toTelHref } from "@/lib/utils";
import { useSmoothScroll } from "@/components/animations/smooth-scroll";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/navigation/logo";

/** Links that sit outside the three sectioned menus. */
const DIRECT_LINKS = [
  { label: "About", href: "/about" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export function MobileNav({ tone }: { tone: "light" | "dark" }) {
  const pathname = usePathname();
  const { setLocked } = useSmoothScroll();

  // Holding the route the drawer was opened on closes it during the render
  // that follows navigation, rather than in an effect afterwards.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === pathname;

  const setOpen = useCallback(
    (next: boolean) => setOpenedAt(next ? pathname : null),
    [pathname],
  );

  // Lenis keeps its own animated scroll value, so the dialog's own scroll lock
  // is not enough — the instance has to be stopped as well.
  useEffect(() => {
    setLocked(open);
    return () => setLocked(false);
  }, [open, setLocked]);

  const megaItems = navigation.filter((item) => item.kind === "mega");

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label="Open menu"
          className={cn(
            "group/burger relative flex size-11 items-center justify-center rounded-full transition-colors duration-300 lg:hidden",
            tone === "dark"
              ? "text-white hover:bg-white/10"
              : "text-steel-950 hover:bg-steel-950/[0.06]",
          )}
        >
          <span className="flex w-5 flex-col gap-[5px]">
            <span className="h-px w-full bg-current transition-transform duration-300 group-hover/burger:translate-x-0.5" />
            <span className="h-px w-full bg-current" />
            <span className="h-px w-3/5 bg-current transition-all duration-300 group-hover/burger:w-full" />
          </span>
        </button>
      </Dialog.Trigger>

      <AnimatePresence>
        {open ? (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="fixed inset-0 z-90 bg-steel-950/70 backdrop-blur-sm lg:hidden"
              />
            </Dialog.Overlay>

            <Dialog.Content asChild forceMount>
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ duration: 0.52, ease: EASE_OUT_EXPO }}
                className="on-dark fixed inset-y-0 right-0 z-100 flex w-full max-w-[27rem] flex-col bg-steel-950 lg:hidden"
              >
                <Dialog.Title className="sr-only">Site navigation</Dialog.Title>

                <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                  <Logo tone="dark" />
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close menu"
                      className="flex size-11 items-center justify-center rounded-full text-steel-300 transition-colors duration-300 hover:bg-white/10 hover:text-white"
                    >
                      <X className="size-5" strokeWidth={1.6} />
                    </button>
                  </Dialog.Close>
                </div>

                <nav
                  aria-label="Main"
                  data-lenis-prevent
                  className="flex-1 overflow-y-auto overscroll-contain px-5 py-6"
                >
                  <Accordion.Root type="multiple" className="flex flex-col">
                    {megaItems.map((item) => {
                      if (item.kind !== "mega") return null;
                      const links = item.columns.flatMap((column) => column.links);

                      return (
                        <Accordion.Item
                          key={item.id}
                          value={item.id}
                          className="border-b border-white/10"
                        >
                          <Accordion.Header>
                            <Accordion.Trigger className="group/acc flex w-full items-center justify-between gap-4 py-4 text-left text-[1.0625rem] font-medium text-white">
                              {item.label}
                              <ChevronDown
                                aria-hidden
                                className="size-4 shrink-0 text-brand-400 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[state=open]/acc:rotate-180"
                              />
                            </Accordion.Trigger>
                          </Accordion.Header>

                          <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-close data-[state=open]:animate-accordion-open motion-reduce:animate-none">
                            <ul className="flex flex-col gap-0.5 pb-4">
                              <li>
                                <Link
                                  href={item.href}
                                  className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-[0.8125rem] font-medium text-brand-300"
                                >
                                  All {item.label.toLowerCase()}
                                  <ArrowRight aria-hidden className="size-3.5" />
                                </Link>
                              </li>
                              {links.map((link) => {
                                const Icon = link.icon;
                                return (
                                  <li key={link.href}>
                                    <Link
                                      href={link.href}
                                      className="flex items-start gap-3 rounded-lg px-3 py-2.5 text-sm text-steel-300 transition-colors duration-300 hover:bg-white/[0.06] hover:text-white"
                                    >
                                      {Icon ? (
                                        <Icon
                                          aria-hidden
                                          strokeWidth={1.6}
                                          className="mt-0.5 size-4 shrink-0 text-steel-500"
                                        />
                                      ) : null}
                                      {link.label}
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </Accordion.Content>
                        </Accordion.Item>
                      );
                    })}
                  </Accordion.Root>

                  <ul className="flex flex-col">
                    {DIRECT_LINKS.map((link) => (
                      <li key={link.href} className="border-b border-white/10">
                        <Link
                          href={link.href}
                          aria-current={pathname === link.href ? "page" : undefined}
                          className="block py-4 text-[1.0625rem] font-medium text-white transition-colors duration-300 hover:text-brand-300 aria-[current=page]:text-brand-300"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-col gap-3">
                    <span className="eyebrow text-steel-500">Direct contact</span>
                    {site.phones.map((phone) => (
                      <a
                        key={phone}
                        href={toTelHref(phone)}
                        className="flex items-center gap-2.5 text-sm text-steel-200 transition-colors hover:text-brand-300"
                      >
                        <Phone aria-hidden className="size-4 text-steel-500" strokeWidth={1.6} />
                        {phone}
                      </a>
                    ))}
                    <a
                      href={`mailto:${site.email}`}
                      className="flex items-center gap-2.5 text-sm text-steel-200 transition-colors hover:text-brand-300"
                    >
                      <Mail aria-hidden className="size-4 text-steel-500" strokeWidth={1.6} />
                      {site.email}
                    </a>
                  </div>
                </nav>

                <div className="border-t border-white/10 p-5">
                  <Button asChild variant="brand" size="lg" withArrow className="w-full">
                    <Link href="/contact">Book a Consultation</Link>
                  </Button>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        ) : null}
      </AnimatePresence>
    </Dialog.Root>
  );
}
