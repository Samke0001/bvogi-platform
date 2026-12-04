import { defineType, defineField } from 'sanity';

export const settings = defineType({
  name: 'settings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'logo',
      title: 'Site Logo',
      type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', title: 'Alt Text', type: 'string' }],
    }),
    defineField({
      name: 'heroBackground',
      title: 'Hero Background Image',
      type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', title: 'Alt Text', type: 'string' }],
    }),
    defineField({
      name: 'heroOverlayOpacity',
      title: 'Hero Overlay Opacity',
      type: 'number',
      initialValue: 0.5,
      validation: (Rule) => Rule.min(0).max(1),
    }),
    defineField({
      name: 'siteTitle',
      title: 'Site Title',
      type: 'string',
      initialValue: 'BVOGI',
    }),
    defineField({
      name: 'tagline',
      title: 'Tagline',
      type: 'string',
      initialValue: 'A Trumpet in Zion | Joel 2:1',
    }),
    defineField({
      name: 'scripture',
      title: 'Featured Scripture',
      type: 'string',
      initialValue: 'Joel 2:1 — "Blow the Trumpet in Zion"',
    }),
    defineField({
      name: 'vision',
      title: 'Vision',
      type: 'string',
      initialValue: 'To be Positioned for Global Impact.',
    }),
    defineField({
      name: 'mission',
      title: 'Mission',
      type: 'text',
      rows: 4,
      initialValue:
        'To contribute towards social & economic development for marginalized communities by promoting good governance, holistic education & peace through advocacy, research and policy development.',
    }),
    defineField({
      name: 'legalLine',
      title: 'Legal / Registration Line',
      type: 'string',
      initialValue:
        'BVOGI is an NGO registered under the Public Benefit Organizations Regulatory Authority (PBORA) in Kenya.',
    }),
  ],
  preview: {
    select: { title: 'siteTitle', media: 'logo' },
  },
});