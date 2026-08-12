import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { footerColumns, legalLinks } from "@/data/navigation";
import { site } from "@/lib/site";
import { toTelHref } from "@/lib/utils";
import { Reveal } from "@/components/animations/reveal";
import { Logo } from "@/components/navigation/logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark relative isolate overflow-hidden bg-steel-950 text-steel-300">
      <div aria-hidden className="absolute inset-0 grid-blueprint opacity-40 mask-fade-y" />
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 -z-10 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-brand-500/10 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[96rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 border-b border-white/10 py-16 lg:grid-cols-12 lg:gap-10 lg:py-20">
          {/* Identity + direct contact */}
          <div className="flex flex-col gap-8 lg:col-span-4">
            <Logo tone="dark" stacked />

            <p className="max-w-xs text-[0.9375rem] leading-relaxed text-steel-400">
              An enterprise technology and digital transformation partner. We connect
              the commercial case to the systems that deliver it.
            </p>

            <div className="flex flex-col gap-3">
              <span className="eyebrow text-steel-500">Speak to us</span>
              {site.phones.map((phone) => (
                <a
                  key={phone}
                  href={toTelHref(phone)}
                  className="group/c flex items-center gap-3 text-[0.9375rem] text-steel-200 transition-colors duration-300 hover:text-brand-300"
                >
                  <Phone
                    aria-hidden
                    strokeWidth={1.6}
                    className="size-4 text-steel-600 transition-colors duration-300 group-hover/c:text-brand-400"
                  />
                  {phone}
                </a>
              ))}
              <a
                href={`mailto:${site.email}`}
                className="group/c flex items-center gap-3 text-[0.9375rem] text-steel-200 transition-colors duration-300 hover:text-brand-300"
              >
                <Mail
                  aria-hidden
                  strokeWidth={1.6}
                  className="size-4 text-steel-600 transition-colors duration-300 group-hover/c:text-brand-400"
                />
                {site.email}
              </a>
              <p className="flex items-start gap-3 text-[0.9375rem] text-steel-500">
                <MapPin aria-hidden strokeWidth={1.6} className="mt-0.5 size-4 shrink-0" />
                {/* TODO (client): confirm registered office address. */}
                Karachi, Pakistan · Serving clients internationally
              </p>
            </div>
          </div>

          {/* Sitemap */}
          <nav aria-label="Footer" className="lg:col-span-8">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
              {footerColumns.map((column) => (
                <div key={column.title} className="flex flex-col gap-4">
                  <h2 className="eyebrow text-brand-400">{column.title}</h2>
                  <ul className="flex flex-col gap-2.5">
                    {column.links.map((link) => (
                      <li key={`${column.title}-${link.href}`}>
                        <Link
                          href={link.href}
                          className="text-sm text-steel-400 transition-colors duration-300 hover:text-white"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>
        </div>

        {/* Oversized wordmark used as a graphic device, not as text. */}
        <Reveal
          variant="fade"
          className="pointer-events-none select-none py-10 sm:py-14"
        >
          <span
            aria-hidden
            className="block bg-linear-to-b from-white/[0.09] to-white/0 bg-clip-text text-[clamp(3rem,13vw,12rem)] leading-[0.85] font-semibold tracking-[-0.05em] text-transparent"
          >
            Execovate
          </span>
        </Reveal>

        <div className="flex flex-col gap-6 border-t border-white/10 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-steel-500">
            © {year} {site.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {/* TODO (client): supply real social profile URLs in lib/site.ts. */}
            <ul className="flex items-center gap-5">
              {site.social.map((profile) => (
                <li key={profile.label}>
                  <a
                    href={profile.href}
                    title={profile.handle}
                    className="font-mono text-[0.6875rem] tracking-[0.14em] text-steel-500 uppercase transition-colors duration-300 hover:text-brand-300"
                  >
                    {profile.label}
                  </a>
                </li>
              ))}
            </ul>

            <span aria-hidden className="hidden h-3 w-px bg-white/15 sm:block" />

            <ul className="flex items-center gap-5">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-steel-500 transition-colors duration-300 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
