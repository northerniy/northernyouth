"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { LOGO_ALT, LOGO_URL, NAV_LINKS, SITE_NAME } from "@/lib/site";

export default function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav className="bg-brand-purple fixed w-full z-50 top-0">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src={LOGO_URL}
              alt={LOGO_ALT}
              width={48}
              height={48}
              className="h-12 w-12"
              priority
            />
            <span className="text-white font-montserrat text-xl font-bold">
              {SITE_NAME}
            </span>
          </Link>

          <div className="hidden lg:flex space-x-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`font-raleway hover:text-brand-gold ${
                  isActive(link.href) ? "text-brand-gold" : "text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="lg:hidden text-white p-2"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            <i
              className={`fas ${isMenuOpen ? "fa-xmark" : "fa-bars"} text-2xl`}
              aria-hidden="true"
            ></i>
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div id="mobile-menu" className="lg:hidden bg-brand-purple pb-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`block w-full text-left text-white px-4 py-2 hover:bg-brand-purple-dark font-raleway ${
                isActive(link.href) ? "bg-brand-purple-dark" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
