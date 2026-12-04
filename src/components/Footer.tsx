'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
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
              <Link href="/" className="cursor-pointer hover:opacity-80 transition">
                <Image
                  src={logoUrl}
                  alt="BVOGI Logo"
                  width={40}
                  height={40}
                  className="h-10 w-auto object-contain"
                  unoptimized
                />
              </Link>
            ) : (
              <Link href="/" className="text-2xl font-bold hover:opacity-80 transition">
                <span className="text-white">BV</span>
                <span className="text-[#D4A017]">OGI</span>
              </Link>
            )}
            <p className="text-[#8A9BB0] text-sm">Believer's Voice for Global Impact</p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <Link href="/" className="text-[#8A9BB0] hover:text-[#D4A017] transition">Home</Link>
            <Link href="/about" className="text-[#8A9BB0] hover:text-[#D4A017] transition">About</Link>
            <Link href="/programs" className="text-[#8A9BB0] hover:text-[#D4A017] transition">Programs</Link>
            <Link href="/seven-mountains" className="text-[#8A9BB0] hover:text-[#D4A017] transition">Seven Mountains</Link>
            <Link href="/get-involved" className="text-[#8A9BB0] hover:text-[#D4A017] transition">Get Involved</Link>
            <Link href="/contact" className="text-[#8A9BB0] hover:text-[#D4A017] transition">Contact</Link>
            <a href={`mailto:${contactEmail}`} className="text-[#8A9BB0] hover:text-[#D4A017] transition">
              {contactEmail}
            </a>
          </div>
        </div>

        <div className="border-t border-[#D4A017]/20 mt-6 pt-6">
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm">
            <span className="text-[#8A9BB0]">Follow Us:</span>
            <a href="#" className="text-[#8A9BB0] hover:text-[#D4A017] transition">Facebook</a>
            <a href="#" className="text-[#8A9BB0] hover:text-[#D4A017] transition">Instagram</a>
            <a href="#" className="text-[#8A9BB0] hover:text-[#D4A017] transition">X</a>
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
          <Link href="/" className="hover:opacity-80 transition">
            <span className="text-white">BV</span>
            <span className="text-[#D4A017]">OGI</span>
          </Link>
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