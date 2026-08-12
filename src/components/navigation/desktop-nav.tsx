"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { navigation, type NavItem } from "@/data/navigation";
import { EASE_OUT_EXPO, transition } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { MegaPanel } from "@/components/navigation/mega-panel";

/** Delay before a hover opens or closes a panel, so passing the cursor across
 *  the bar does not flicker three menus open. */
const OPEN_INTENT_MS = 90;
const CLOSE_INTENT_MS = 180;

type DesktopNavProps = {
  /** Colour of the trigger labels while the header is transparent. */
  tone: "light" | "dark";
  onOpenChange: (open: boolean) => void;
};

export function DesktopNav({ tone, onOpenChange }: DesktopNavProps) {
  const pathname = usePathname();
  // The open panel is stored with the route it was opened on, so navigating
  // away closes it during render rather than in an effect afterwards.
  const [panel, setPanel] = useState<{ id: string; path: string } | null>(null);
  const [height, setHeight] = useState(0);

  const activeId = panel?.path === pathname ? panel.id : null;

  const contentRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef(new Map<string, HTMLButtonElement>());
  const panelRef = useRef<HTMLDivElement>(null);
  const openTimer = useRef<number | null>(null);
  const closeTimer = useRef<number | null>(null);

  const clearTimers = () => {
    if (openTimer.current) window.clearTimeout(openTimer.current);
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    openTimer.current = null;
    closeTimer.current = null;
  };

  const close = useCallback(() => {
    clearTimers();
    setPanel(null);
  }, []);

  const open = useCallback(
    (id: string) => {
      clearTimers();
      setPanel({ id, path: pathname });
    },
    [pathname],
  );

  const scheduleOpen = (id: string) => {
    clearTimers();
    openTimer.current = window.setTimeout(() => open(id), OPEN_INTENT_MS);
  };

  const scheduleClose = () => {
    clearTimers();
    closeTimer.current = window.setTimeout(close, CLOSE_INTENT_MS);
  };

  useEffect(() => onOpenChange(activeId !== null), [activeId, onOpenChange]);

  useEffect(() => clearTimers, []);

  // The panel morphs between menus rather than collapsing and reopening, so
  // its height tracks whichever content is mounted. The observer reports the
  // first measurement itself, so nothing has to be measured inline here.
  useLayoutEffect(() => {
    const el = contentRef.current;
    if (!activeId || !el) return;

    const observer = new ResizeObserver(() => setHeight(el.offsetHeight));
    observer.observe(el);
    return () => observer.disconnect();
  }, [activeId]);

  useEffect(() => {
    if (!activeId) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const id = activeId;
      close();
      triggerRefs.current.get(id)?.focus();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeId, close]);

  /** Arrow Down from a trigger moves into the panel — the keyboard path. */
  const handleTriggerKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    id: string,
  ) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      open(id);
      // Wait for the panel content to mount before reaching into it.
      requestAnimationFrame(() => {
        panelRef.current
          ?.querySelector<HTMLElement>('a[href], button:not([disabled])')
          ?.focus();
      });
    }
  };

  const activeItem = navigation.find(
    (item): item is Extract<NavItem, { kind: "mega" }> =>
      item.kind === "mega" && item.id === activeId,
  );

  const isDark = tone === "dark";

  return (
    <div
      data-navbar-chrome="nav"
      className="hidden lg:block"
      onMouseLeave={scheduleClose}
      onFocus={() => clearTimers()}
    >
      <nav aria-label="Main">
        <ul className="flex items-center gap-1">
          {navigation.map((item) => {
            if (item.kind === "link") {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <li key={item.href} onMouseEnter={scheduleClose}>
                  <Link
                    href={item.href}
                    className={cn(
                      "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300",
                      isDark
                        ? "text-steel-200 hover:text-white"
                        : "text-ink-soft hover:text-ink",
                      active && (isDark ? "text-white" : "text-ink"),
                    )}
                  >
                    {item.label}
                    {active ? (
                      <motion.span
                        layoutId="nav-active"
                        transition={transition.spring}
                        className="absolute inset-x-3.5 -bottom-0.5 h-px bg-brand-400"
                      />
                    ) : null}
                  </Link>
                </li>
              );
            }

            const isOpen = activeId === item.id;

            return (
              <li key={item.id} onMouseEnter={() => scheduleOpen(item.id)}>
                <button
                  type="button"
                  ref={(node) => {
                    if (node) triggerRefs.current.set(item.id, node);
                    else triggerRefs.current.delete(item.id);
                  }}
                  aria-expanded={isOpen}
                  aria-controls={`mega-${item.id}`}
                  onClick={() => (isOpen ? close() : open(item.id))}
                  onKeyDown={(event) => handleTriggerKeyDown(event, item.id)}
                  className={cn(
                    "flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300",
                    isDark
                      ? "text-steel-200 hover:text-white"
                      : "text-ink-soft hover:text-ink",
                    isOpen && (isDark ? "text-white" : "text-ink"),
                  )}
                >
                  {item.label}
                  <ChevronDown
                    aria-hidden
                    className={cn(
                      "size-3.5 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      isOpen && "rotate-180",
                    )}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Shared panel. One element for every menu, so switching between them
          morphs the height instead of closing and reopening. */}
      <AnimatePresence>
        {activeItem ? (
          <motion.div
            key="mega"
            id={`mega-${activeItem.id}`}
            ref={panelRef}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
            onMouseEnter={() => clearTimers()}
            // Opaque on purpose. A translucent panel let the page behind it
            // read through as ghosted text, and a nested backdrop-filter is
            // inert here because the header is already a backdrop root.
            className="absolute inset-x-0 top-full overflow-hidden border-b border-steel-950/8 bg-white shadow-elevate"
          >
            <div ref={contentRef} className="mx-auto w-full max-w-[96rem] px-8 py-10 lg:px-12">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.34, ease: EASE_OUT_EXPO, delay: 0.04 }}
              >
                <MegaPanel item={activeItem} onNavigate={close} />
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
