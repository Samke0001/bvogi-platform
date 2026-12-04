'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { client } from '../sanity/lib/client';
import { urlFor } from '../sanity/lib/image';

interface FooterSettings {
  logo?: any;
  tagline?: string;
  legalLine?: string;
  contactEmail?: string;
}

export default function Footer() {
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [tagline, setTagline] = useState<string>('A Trumpet in Zion | Joel 2:1');
  const [legalLine, setLegalLine] = useState<string>('');
  const [contactEmail, setContactEmail] = useState<string>('info@bvogi.org');

  const pathname = usePathname();
  const router = useRouter();

  const goHomeTop = () => {
    if (pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      router.push('/');
    }
  };

  const handleAnchorClick = (e: React.MouseEvent, anchor: string) => {
    e.preventDefault();
    if (pathname !== '/') {
      router.push(`/${anchor}`);
      return;
    }
    const el = document.querySelector(anchor);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    async function fetchData() {
      try {
        const settings = await client.fetch(`*[_type == "settings"][0] {
          logo,
          tagline,
          legalLine
        }`);
        if (settings?.logo) {
          setLogoUrl(urlFor(settings.logo).width(200).height(200).url());
        }
        if (settings?.tagline) setTagline(settings.tagline);
        if (settings?.legalLine) setLegalLine(settings.legalLine);

        const reg = await client.fetch(`*[_type == "registration"][0] {
          contactEmail
        }`);
        if (reg?.contactEmail) setContactEmail(reg.contactEmail);
      } catch (error) {
        console.error('Footer fetch error:', error);
      }
    }
    fetchData();
  }, []);

  return (
    <footer
      id="contact"
      className="bg-[#0D1B2A] text-white py-12 border-t border-[#D4A017]/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center space-x-4">
            {logoUrl ? (
              <button
                onClick={goHomeTop}
                className="cursor-pointer hover:opacity-80 transition"
                aria-label="Back to top"
              >
                <Image
                  src={logoUrl}
                  alt="BVOGI Logo"
                  width={40}
                  height={40}
                  className="h-10 w-auto object-contain"
                  unoptimized
                />
              </button>
            ) : (
              <button
                onClick={goHomeTop}
                className="text-2xl font-bold hover:opacity-80 transition"
                aria-label="Back to top"
              >
                <span className="text-white">BV</span>
                <span className="text-[#D4A017]">OGI</span>
              </button>
            )}
            <p className="text-[#8A9BB0] text-sm">Believer&apos;s Voice for Global Impact</p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <a
              href="#home"
              onClick={(e) => handleAnchorClick(e, '#home')}
              className="text-[#8A9BB0] hover:text-[#D4A017] transition"
            >
              Home
            </a>
            <a
              href="#about"
              onClick={(e) => handleAnchorClick(e, '#about')}
              className="text-[#8A9BB0] hover:text-[#D4A017] transition"
            >
              About
            </a>
            <a
              href="#mission-vision"
              onClick={(e) => handleAnchorClick(e, '#mission-vision')}
              className="text-[#8A9BB0] hover:text-[#D4A017] transition"
            >
              Mission &amp; Vision
            </a>
            <a
              href="#core-focus"
              onClick={(e) => handleAnchorClick(e, '#core-focus')}
              className="text-[#8A9BB0] hover:text-[#D4A017] transition"
            >
              What We Do
            </a>
            <a
              href="#contact"
              onClick={(e) => handleAnchorClick(e, '#contact')}
              className="text-[#8A9BB0] hover:text-[#D4A017] transition"
            >
              Contact
            </a>
            <a
              href={`mailto:${contactEmail}`}
              className="text-[#8A9BB0] hover:text-[#D4A017] transition"
            >
              {contactEmail}
            </a>
          </div>
        </div>

        <div className="border-t border-[#D4A017]/20 mt-6 pt-6">
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm">
            <span className="text-[#8A9BB0]">Follow Us:</span>
            <a
              href="https://www.facebook.com/profile.php?id=61596776258299"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8A9BB0] hover:text-[#D4A017] transition"
            >
              Facebook
            </a>
            <a href="#" className="text-[#8A9BB0] hover:text-[#D4A017] transition">
              Instagram
            </a>
            <a href="#" className="text-[#8A9BB0] hover:text-[#D4A017] transition">
              X
            </a>
            <a
              href="https://www.youtube.com/@BVOGI"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8A9BB0] hover:text-[#D4A017] transition flex items-center gap-1"
            >
              <span>▶</span> YouTube
            </a>
          </div>
          <p className="text-xs text-[#8A9BB0] mt-3 text-center">
            Subscribe to our YouTube channel for updates
          </p>
        </div>

        <div className="border-t border-[#D4A017]/20 mt-6 pt-6 text-center text-[#8A9BB0] text-sm">
          <button
            onClick={goHomeTop}
            className="hover:opacity-80 transition"
            aria-label="Back to top"
          >
            <span className="text-white">BV</span>
            <span className="text-[#D4A017]">OGI</span>
          </button>
          <span> · {tagline}</span>

          {legalLine && (
            <p className="text-xs text-[#8A9BB0] mt-3 max-w-3xl mx-auto">{legalLine}</p>
          )}

          <span className="text-xs text-[#8A9BB0] mt-2 block">
            Developed by{' '}
            <a
              href="https://samke.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D4A017] hover:underline"
            >
              SAMKE.tech
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}