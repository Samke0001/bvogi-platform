'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Globe } from 'lucide-react';
import { client } from '../sanity/lib/client';
import { urlFor } from '../sanity/lib/image';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CoreFocus from '../components/CoreFocus';
import GallerySection from '../components/GallerySection';
import VideoSection from '../components/VideoSection';
import LeadershipSection from '../components/LeadershipSection';

interface Settings {
  logo?: any;
  heroBackground?: any;
  heroOverlayOpacity?: number;
  siteTitle: string;
  tagline: string;
  scripture: string;
  vision?: string;
  mission?: string;
  legalLine?: string;
}

interface RegistrationLinks {
  registrationLink?: string;
  qrCodeImage?: any;
  contactEmail?: string;
  contactPhone?: string;
}

export default function Home() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [heroUrl, setHeroUrl] = useState<string | null>(null);
  const [registrationLinks, setRegistrationLinks] = useState<RegistrationLinks | null>(null);
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const settingsData = await client.fetch(`*[_type == "settings"][0] {
          logo,
          heroBackground,
          heroOverlayOpacity,
          siteTitle,
          tagline,
          scripture,
          vision,
          mission,
          legalLine
        }`);
        setSettings(settingsData);

        if (settingsData?.logo) {
          setLogoUrl(urlFor(settingsData.logo).width(200).height(200).url());
        }
        if (settingsData?.heroBackground) {
          setHeroUrl(urlFor(settingsData.heroBackground).url());
        }

        const registrationData = await client.fetch(`*[_type == "registration"][0] {
          registrationLink,
          qrCodeImage,
          contactEmail,
          contactPhone
        }`);
        setRegistrationLinks(registrationData);

        if (registrationData?.qrCodeImage) {
          setQrCodeUrl(urlFor(registrationData.qrCodeImage).url());
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    }
    fetchData();
  }, []);

  const handleRegisterClick = () => {
    if (registrationLinks?.registrationLink) {
      window.open(registrationLinks.registrationLink, '_blank');
    } else {
      alert('Registration link coming soon!');
    }
  };

  const handleLearnMoreClick = () => {
    const missionSection = document.getElementById('mission-vision');
    if (missionSection) {
      missionSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const missionText =
    settings?.mission ||
    'To contribute towards social & economic development for marginalized communities by promoting good governance, holistic education & peace through advocacy, research and policy development.';

  const visionText = settings?.vision || 'To be Positioned for Global Impact.';

  return (
    <main className="min-h-screen">
      <Navbar logoUrl={logoUrl} onRegisterClick={handleRegisterClick} />

      <div id="home" className="pt-16">
        {/* Hero Section */}
        <section className="relative overflow-hidden min-h-[90vh] flex items-end pb-20">
          {heroUrl ? (
            <>
              <div className="absolute inset-0">
                <img
                  src={heroUrl}
                  alt="BVOGI Hero Background"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-white/0"></div>
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
              </div>
            </>
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#0D1B2A] via-[#1A2E45] to-[#243B55]"></div>
          )}

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 w-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <div className="mb-6">
                <p className="text-sm md:text-base text-[#D4A017] uppercase tracking-[0.25em] font-semibold mb-3 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                  A Trumpet in Zion — Joel 2:1
                </p>
                <h1 className="text-5xl md:text-7xl font-bold tracking-wider text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">
                  <span className="text-white">BV</span>
                  <span className="text-[#D4A017]">OGI</span>
                  <span className="text-white text-3xl md:text-4xl block mt-2 drop-shadow-[0_2px_15px_rgba(0,0,0,0.9)]">
                    — Believers' Voice for Global Impact
                  </span>
                </h1>
              </div>

              <p className="text-lg md:text-xl text-white max-w-3xl mx-auto mb-12 leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                A platform for believers across Kenya, and eventually the globe, to speak into the nations they live in — through advocacy, research, and policy development.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={handleRegisterClick}
                  className="bg-[#D4A017] hover:bg-[#E8B830] text-[#0D1B2A] px-8 py-3 rounded-lg font-semibold transition shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  Register as Member
                </button>
                <button
                  onClick={handleLearnMoreClick}
                  className="border-2 border-[#D4A017] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#D4A017] hover:text-[#0D1B2A] transition drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]"
                >
                  Learn More
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About BVOGI Section */}
        <section id="about" className="py-20 bg-white scroll-mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About BVOGI</h2>
              <div className="w-20 h-1 bg-[#D4A017] mx-auto"></div>
            </div>
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                BVOGI is a platform for believers across Kenya, and eventually the world, to speak into the nations where they live through advocacy, research and policy development.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                We exist because faith was never meant to stay silent in the public square: in governance, education, media, business, and culture, believers have a voice and a mandate to use it.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision Section */}
        <section id="mission-vision" className="py-20 bg-white scroll-mt-16 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Mission & Vision</h2>
              <div className="w-20 h-1 bg-[#D4A017] mx-auto"></div>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="bg-gray-50 rounded-2xl p-8 shadow-lg border border-[#D4A017]/20"
              >
                <Heart className="text-[#D4A017] mb-4" size={48} />
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Mission</h3>
                <p className="text-gray-700 leading-relaxed">{missionText}</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="bg-gray-50 rounded-2xl p-8 shadow-lg border border-[#D4A017]/20"
              >
                <Globe className="text-[#D4A017] mb-4" size={48} />
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Vision</h3>
                <p className="text-xl font-semibold text-[#D4A017] mb-2">{visionText}</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Our Areas of Core Focus Section */}
        <section id="core-focus" className="py-20 bg-gray-50 scroll-mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Our Areas of Core Focus
              </h2>
              <div className="w-20 h-1 bg-[#D4A017] mx-auto"></div>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto mt-6 leading-relaxed">
                We pursue our mission through five interconnected areas of influence, mobilising believers for action across the nation.
              </p>
            </div>

            <CoreFocus />
          </div>
        </section>

        <LeadershipSection />

        <GallerySection />
        <VideoSection />

        {/* Registration CTA */}
        <section className="py-20 bg-[#0D1B2A]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Join the Movement Today</h2>
            <p className="text-xl text-[#8A9BB0] mb-4 font-semibold">
              Be informed. Be involved. Be the impact.
            </p>

            {qrCodeUrl && (
              <div className="mb-6">
                <img
                  src={qrCodeUrl}
                  alt="Registration QR Code"
                  className="w-40 h-40 mx-auto bg-white p-2 rounded-xl shadow-lg"
                />
                <p className="text-[#8A9BB0] text-sm mt-2">Scan to register</p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleRegisterClick}
                className="bg-[#D4A017] text-[#0D1B2A] px-8 py-3 rounded-lg font-semibold hover:bg-[#E8B830] transition shadow-lg transform hover:scale-105"
              >
                Register as Member
              </button>
            </div>

            <div className="mt-6 flex flex-wrap justify-center items-center gap-6 text-[#8A9BB0] text-sm">
              <span className="text-[#D4A017] font-semibold">Follow Us:</span>
              <a
                href="https://www.facebook.com/profile.php?id=61596776258299"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D4A017] transition"
              >
                Facebook
              </a>
              <span className="text-[#8A9BB0]/60">Instagram — coming soon</span>
              <span className="text-[#8A9BB0]/60">X — coming soon</span>
              <span className="text-[#8A9BB0]/60">Online Portal — coming soon</span>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}