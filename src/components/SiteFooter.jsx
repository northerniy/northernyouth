import Link from "next/link";
import Image from "next/image";
import DonateButton from "@/components/DonateButton";
import { LOGO_ALT, LOGO_URL, NAV_LINKS, SITE_NAME, SOCIAL_LINKS, TAGLINE } from "@/lib/site";

const pick = (hrefs) => NAV_LINKS.filter((l) => hrefs.includes(l.href));
const NAVIGATION = pick(["/", "/about", "/team", "/programs", "/gallery"]);
const RESOURCES = pick(["/events", "/resources", "/get-involved", "/#contact"]);

function LinkColumn({ title, links }) {
  return (
    <div>
      <h4 className="font-montserrat font-bold mb-4 text-brand-gold">{title}</h4>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="font-raleway hover:text-brand-gold">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SiteFooter() {
  return (
    <footer className="bg-brand-purple text-white py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
              <Image src={LOGO_URL} alt={LOGO_ALT} width={48} height={48} className="h-12 w-12" />
              <div>
                <h3 className="font-montserrat text-xl font-bold">{SITE_NAME}</h3>
                <p className="font-raleway text-brand-gold">{TAGLINE}</p>
              </div>
            </div>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="hover:text-brand-gold"
                >
                  <i className={`fab ${s.icon} text-2xl`} aria-hidden="true"></i>
                </a>
              ))}
            </div>
          </div>

          <LinkColumn title="Navigation" links={NAVIGATION} />
          <LinkColumn title="Resources" links={RESOURCES} />

          <div>
            <h4 className="font-montserrat font-bold mb-4 text-brand-gold">Support Us</h4>
            <DonateButton className="bg-brand-gold text-white px-6 py-2 rounded-full font-raleway hover:bg-brand-gold-dark transition-colors flex items-center gap-2 mb-4">
              <i className="fas fa-heart" aria-hidden="true"></i>
              Donate Now
            </DonateButton>
            <p className="font-raleway text-sm">
              Your support helps us create lasting impact in our community.
            </p>
          </div>
        </div>

        <hr className="border-white/25 mb-8" />

        <div className="text-center">
          <p className="font-raleway text-sm">
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
