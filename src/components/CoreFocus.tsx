'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Scale, Briefcase, Church, Home, Users, type LucideIcon } from 'lucide-react';
import { client } from '../sanity/lib/client';

interface CoreFocusDoc {
  _id: string;
  title: string;
  slug: { current: string };
  description: string;
  icon?: string;
  order: number;
}

const iconMap: Record<string, LucideIcon> = {
  Scale,
  Briefcase,
  Church,
  Home,
  Users,
};

export default function CoreFocus({ showLinks = false }: { showLinks?: boolean }) {
  const [areas, setAreas] = useState<CoreFocusDoc[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAreas() {
      try {
        const data = await client.fetch<CoreFocusDoc[]>(
          `*[_type == "coreFocus"] | order(order asc) {
            _id,
            title,
            slug,
            description,
            icon,
            order
          }`
        );
        setAreas(data);
      } catch (error) {
        console.error('CoreFocus fetch error:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchAreas();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[#D4A017]"></div>
        <p className="mt-2 text-gray-500">Loading focus areas...</p>
      </div>
    );
  }

  if (areas.length === 0) {
    return null;
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {areas.map((area, idx) => {
        const IconComponent = area.icon ? iconMap[area.icon] || Scale : Scale;
        const card = (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition text-center hover:border-[#D4A017] border border-transparent h-full"
          >
            <IconComponent className="text-[#D4A017] mx-auto mb-4" size={40} />
            <h3 className="text-base font-bold mb-2 text-gray-800">{area.title}</h3>
            <p className="text-sm text-gray-600">{area.description}</p>
          </motion.div>
        );

        if (showLinks && area.slug?.current) {
          return (
            <Link key={area._id} href={`/programs/${area.slug.current}`} className="block">
              {card}
            </Link>
          );
        }
        return <div key={area._id}>{card}</div>;
      })}
    </div>
  );
}