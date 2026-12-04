import { createClient } from '@sanity/client';
import * as dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const token = process.env.SANITY_API_TOKEN;

if (!projectId || !dataset || !token) {
  console.error('Missing env vars. Check .env.local has:');
  console.error('  NEXT_PUBLIC_SANITY_PROJECT_ID');
  console.error('  NEXT_PUBLIC_SANITY_DATASET');
  console.error('  SANITY_API_TOKEN');
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2024-10-01',
  token,
  useCdn: false,
});

const coreFocusDocs = [
  {
    _id: 'coreFocus-governance',
    _type: 'coreFocus',
    title: 'Governance, Leadership & Civic Engagement',
    slug: { _type: 'slug', current: 'governance-leadership-civic-engagement' },
    description:
      'We are encouraging believers to take up leadership and bringing civic education to communities. We stand for good governance, justice and accountability.',
    icon: 'Scale',
    order: 1,
  },
  {
    _id: 'coreFocus-business',
    _type: 'coreFocus',
    title: 'Business, Entrepreneurship & Economic Empowerment',
    slug: { _type: 'slug', current: 'business-entrepreneurship-economic-empowerment' },
    description:
      "We are helping believers access business opportunities and funding. We are also planning to lobby government to pay believers' pending bills for services delivered.",
    icon: 'Briefcase',
    order: 2,
  },
  {
    _id: 'coreFocus-faith',
    _type: 'coreFocus',
    title: 'Faith & Spiritual Development',
    slug: { _type: 'slug', current: 'faith-spiritual-development' },
    description:
      "We support revival that advances God's Kingdom. We are mobilising believers for the gospel, empowering local pastors and raising gospel labourers.",
    icon: 'Church',
    order: 3,
  },
  {
    _id: 'coreFocus-family',
    _type: 'coreFocus',
    title: 'Family & Community Development',
    slug: { _type: 'slug', current: 'family-community-development' },
    description:
      'We are strengthening families and building strong communities that live by biblical values. We are preparing couples for marriage and supporting orphans through mentorship.',
    icon: 'Home',
    order: 4,
  },
  {
    _id: 'coreFocus-youth',
    _type: 'coreFocus',
    title: 'Youth',
    slug: { _type: 'slug', current: 'youth' },
    description:
      'We are finding, training and mentoring young believers, and placing them in every mountain of influence as the next generation of leaders.',
    icon: 'Users',
    order: 5,
  },
];

async function seed() {
  console.log('Seeding coreFocus documents...');
  const tx = client.transaction();
  for (const doc of coreFocusDocs) {
    tx.createOrReplace(doc);
  }
  await tx.commit();
  console.log(`  Upserted ${coreFocusDocs.length} coreFocus docs`);

  console.log('Updating site settings...');
  const existingSettings = await client.fetch<{ _id: string } | null>(
    `*[_type == "settings"][0] { _id }`
  );

  const settingsPatch = {
    tagline: 'A Trumpet in Zion | Joel 2:1',
    vision: 'To be Positioned for Global Impact.',
    mission:
      'To contribute towards social & economic development for marginalized communities by promoting good governance, holistic education & peace through advocacy, research and policy development.',
    legalLine:
      'BVOGI is an NGO registered under the Public Benefit Organizations Regulatory Authority (PBORA) in Kenya.',
  };

  if (existingSettings?._id) {
    await client.patch(existingSettings._id).set(settingsPatch).commit();
    console.log('  Site settings patched (existing doc updated)');
  } else {
    await client.create({
      _type: 'settings',
      siteTitle: 'BVOGI',
      ...settingsPatch,
    });
    console.log('  Site settings created (no existing doc found)');
  }

  console.log('\nDone.');
  console.log('Verify in Studio or via:');
  console.log(
    "  npx sanity documents query '*[_type == \"coreFocus\"] | order(order asc) { title, order, icon }'"
  );
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});