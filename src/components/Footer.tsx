import { Instagram } from 'lucide-react';
import { BUSINESS_CONTACT } from '../data/projects';

interface FooterProps {
  onOpenAdmin: () => void;
}

export function Footer({ onOpenAdmin }: FooterProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-[#0B2545] text-slate-300 border-t border-[#13315C]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          {/* Brand Column with Full Official Logo Banner */}
          <div className="md:col-span-5 space-y-4">
            <div className="bg-[#1F566B] border border-white/15 rounded-md p-2 max-w-[360px]">
              <img
                src={BUSINESS_CONTACT.logoBannerUrl}
                alt="Aarjay Homes Pvt. Ltd. official logo banner"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain rounded-sm"
              />
            </div>
            <p className="text-sm text-blue-100/75 leading-relaxed max-w-sm">
              {BUSINESS_CONTACT.legalName} — {BUSINESS_CONTACT.tagline}. Turnkey custom villas,
              multi-story residences, and modern bungalows across Ernakulam and Greater Kochi.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <p className="font-display text-sm font-semibold text-white">Navigation</p>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'Home', id: 'home' },
                { label: 'About Us', id: 'about' },
                { label: 'Projects', id: 'projects' },
                { label: 'Contact Us', id: 'contact' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.id);
                    }}
                    className="text-blue-100/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="text-blue-100/80 hover:text-white transition-colors cursor-pointer"
                >
                  Admin Panel
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm">
            <p className="font-display text-sm font-semibold text-white">
              Ernakulam Office &amp; Social
            </p>
            <p className="text-blue-100/80 leading-relaxed">{BUSINESS_CONTACT.officeAddress}</p>
            <p className="font-mono text-xs text-blue-100/85 tabular-nums">
              {BUSINESS_CONTACT.phoneDisplay}
            </p>
            <p className="text-xs text-blue-100/80">{BUSINESS_CONTACT.email}</p>
            <div className="pt-1">
              <a
                href={BUSINESS_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-white hover:text-blue-200 transition-colors"
              >
                <Instagram className="w-4 h-4 shrink-0" />
                <span>Instagram · {BUSINESS_CONTACT.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-blue-200/65">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_CONTACT.legalName} All rights reserved.
          </p>
          <p>{BUSINESS_CONTACT.officeHours}</p>
        </div>
      </div>
    </footer>
  );
}
