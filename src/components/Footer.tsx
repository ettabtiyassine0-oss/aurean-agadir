import { footerLinks, resortContact } from "@/lib/content";

const socialIcons = {
  instagram: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  ),
  facebook: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  ),
  youtube: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
  tripadvisor: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.006 4.295c-2.67 0-4.834.54-6.608 1.482L4.71 5.146C2.225 5.146.1 7.207.1 9.752c0 2.543 2.124 4.605 4.61 4.605.717 0 1.397-.165 2.005-.46l5.291 9.098 5.277-9.083c.612.297 1.295.462 2.016.462 2.486 0 4.61-2.062 4.61-4.605 0-2.543-2.124-4.604-4.61-4.604-.004 0-.009.001-.013.001L12.006 4.295zm0 1.666c1.24 0 2.48.315 3.61.875l-3.61 6.206-3.61-6.206c1.13-.56 2.37-.875 3.61-.875zM4.71 6.91c1.627 0 2.945 1.349 2.945 3.004s-1.318 3.004-2.945 3.004c-1.627 0-2.944-1.349-2.944-3.004S3.083 6.91 4.71 6.91zm14.595 0c1.627 0 2.944 1.349 2.944 3.004s-1.317 3.004-2.944 3.004c-1.627 0-2.945-1.349-2.945-3.004S17.678 6.91 19.305 6.91z" />
    </svg>
  ),
};

export default function Footer() {
  return (
    <footer className="bg-ink text-white/60 pt-20 pb-10">
      <div className="max-w-[1280px] mx-auto px-6 md:px-14">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-14 mb-14">
          {/* Brand column */}
          <div className="sm:col-span-2 md:col-span-1">
            <div className="font-display text-2xl text-white font-light tracking-[0.08em] mb-4">
              AZUREAN
            </div>
            <p className="text-[13px] text-white/40 leading-relaxed mb-7 max-w-[240px] font-extralight">
              A sanctuary where the Atlantic coast of Agadir and the ancient
              spirit of Morocco meet in perfect stillness.
            </p>
            <div className="flex gap-3.5">
              {Object.entries(socialIcons).map(([name, icon]) => (
                <a
                  key={name}
                  href="#"
                  aria-label={name}
                  className="w-[38px] h-[38px] border border-white/[0.12] rounded-full flex items-center justify-center text-white/40 transition-all duration-300 hover:border-turquoise hover:text-turquoise hover:-translate-y-0.5"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Resort links */}
          <div>
            <div className="text-[10px] tracking-[0.3em] uppercase text-white/30 mb-6 font-light">
              The Resort
            </div>
            <ul className="flex flex-col gap-3">
              {footerLinks.resort.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[13px] text-white/55 hover:text-sand transition-colors duration-300 font-extralight"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Planning links */}
          <div>
            <div className="text-[10px] tracking-[0.3em] uppercase text-white/30 mb-6 font-light">
              Plan Your Visit
            </div>
            <ul className="flex flex-col gap-3">
              {footerLinks.planning.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[13px] text-white/55 hover:text-sand transition-colors duration-300 font-extralight"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="text-[10px] tracking-[0.3em] uppercase text-white/30 mb-6 font-light">
              Contact
            </div>
            <ContactItem label="Address">
              {resortContact.address.split(", ").map((line, i) => (
                <span key={i}>
                  {line}
                  <br />
                </span>
              ))}
            </ContactItem>
            <ContactItem label="Reservations">{resortContact.phone}</ContactItem>
            <ContactItem label="Email">{resortContact.email}</ContactItem>
            <ContactItem label="Concierge Hours">{resortContact.conciergeHours}</ContactItem>
          </div>
        </div>

        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[11px] text-white/20 tracking-wide">
            © 2026 Azurean Agadir. All rights reserved.
          </p>
          <div className="flex gap-7">
            <a href="#" className="text-[11px] text-white/20 hover:text-white/50 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-[11px] text-white/20 hover:text-white/50 transition-colors">
              Terms of Stay
            </a>
            <a href="#" className="text-[11px] text-white/20 hover:text-white/50 transition-colors">
              Cookie Settings
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function ContactItem({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="text-[13px] text-white/55 mb-3 leading-relaxed font-extralight">
      <strong className="block text-[10px] tracking-[0.2em] uppercase text-white/25 mb-1 font-light">
        {label}
      </strong>
      {children}
    </div>
  );
}
