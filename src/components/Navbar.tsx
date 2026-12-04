'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

interface NavbarProps {
  logoUrl?: string | null;
  onRegisterClick?: () => void;
}

const navLinks = [
  { name: 'Home', anchor: '#home' },
  { name: 'About', anchor: '#about' },
  { name: 'Mission & Vision', anchor: '#mission-vision' },
  { name: 'What We Do', anchor: '#core-focus' },
  { name: 'Contact', anchor: '#contact' },
];

export default function Navbar({ logoUrl, onRegisterClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent, anchor: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    if (pathname !== '/') {
      router.push(`/${anchor}`);
      return;
    }

    const el = document.querySelector(anchor);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg py-3'
          : 'bg-white/80 backdrop-blur-sm shadow-md py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link
            href="/"
            className="flex items-center space-x-3 cursor-pointer hover:opacity-80 transition group"
            aria-label="BVOGI Home"
          >
            {logoUrl ? (
              <>
                <Image
                  src={logoUrl}
                  alt="BVOGI Logo"
                  width={40}
                  height={40}
                  className="h-10 w-auto object-contain group-hover:scale-105 transition duration-300"
                  priority
                  unoptimized
                />
                <span className="text-xl font-bold hidden sm:inline">
                  <span className="text-gray-800">BV</span>
                  <span className="text-[#D4A017]">OGI</span>
                </span>
              </>
            ) : (
              <div className="text-2xl font-bold">
                <span className="text-gray-900">BV</span>
                <span className="text-[#D4A017]">OGI</span>
              </div>
            )}
            <div className="hidden md:block text-xs text-gray-500 ml-1">Joel 2:1</div>
          </Link>

          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.anchor}
                onClick={(e) => handleNavClick(e, link.anchor)}
                className="text-gray-700 hover:text-[#D4A017] font-medium transition"
              >
                {link.name}
              </a>
            ))}
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-gray-700 hover:text-[#D4A017] transition"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className="hidden md:block">
            <button
              onClick={onRegisterClick}
              className="bg-[#D4A017] text-[#0D1B2A] px-5 py-2 rounded-lg font-semibold hover:bg-[#E8B830] transition shadow-md"
            >
              Register as Member
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden mt-4 pb-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.anchor}
                onClick={(e) => handleNavClick(e, link.anchor)}
                className="block py-2 text-gray-700 hover:text-[#D4A017] font-medium transition"
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onRegisterClick?.();
              }}
              className="mt-3 bg-[#D4A017] text-[#0D1B2A] px-5 py-2 rounded-lg font-semibold hover:bg-[#E8B830] transition w-full"
            >
              Register as Member
            </button>
          </motion.div>
        )}
      </div>
    </nav>
  );
}