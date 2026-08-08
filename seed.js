const mongoose = require('mongoose');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('❌ Please configure your MONGODB_URI in the .env file before running seed!');
  process.exit(1);
}

// Schemas
const HeroSettings = mongoose.models.HeroSettings || mongoose.model('HeroSettings', new mongoose.Schema({}, { strict: false }));
const Service = mongoose.models.Service || mongoose.model('Service', new mongoose.Schema({}, { strict: false }));
const Project = mongoose.models.Project || mongoose.model('Project', new mongoose.Schema({}, { strict: false }));
const Skill = mongoose.models.Skill || mongoose.model('Skill', new mongoose.Schema({}, { strict: false }));
const Testimonial = mongoose.models.Testimonial || mongoose.model('Testimonial', new mongoose.Schema({}, { strict: false }));
const Experience = mongoose.models.Experience || mongoose.model('Experience', new mongoose.Schema({}, { strict: false }));
const ContactSettings = mongoose.models.ContactSettings || mongoose.model('ContactSettings', new mongoose.Schema({}, { strict: false }));

const DEFAULT_HERO = {
  name: 'Johnson Ezekiel',
  pageTitle: 'Johnson Ezekiel — Full Stack Developer & Graphic Designer',
  tagline: 'Building Modern Digital Experiences.',
  subtext: "I'm Johnson Ezekiel (Kr8tive) — a passionate Full Stack Developer, Graphic Designer, and AI Tools Explorer. I combine backend integration, frontend development, database management, and visual design to build high-impact digital products.",
  yrs: 5,
  available: true,
  img: 'https://res.cloudinary.com/dus5lztio/image/upload/q_auto/f_auto/v1774444381/WhatsApp_Image_2026-03-23_at_08.13.20_1_dsr4ez.jpg'
};
const DEFAULT_SERVICES = [
  { title: 'Full Stack Web Dev', desc: 'End-to-end web applications with backend logic, APIs, and databases.', icon: '💻', sortOrder: 1 },
  { title: 'Graphic & Visual Design', desc: 'Branding materials, logos, marketing graphics, and creative assets.', icon: '🎨', sortOrder: 2 },
  { title: 'Responsive UI/UX', desc: 'User-friendly, mobile-first web interfaces built for high retention.', icon: '📱', sortOrder: 3 },
  { title: 'Database Management', desc: 'PostgreSQL, MongoDB Atlas, and relational database schema design.', icon: '🗄️', sortOrder: 4 },
  { title: 'AI Tools & Automation', desc: 'Integrating AI tools to boost developer productivity and digital workflows.', icon: '🤖', sortOrder: 5 },
  { title: 'Creative Direction', desc: 'Brand identity, campaign visuals, and visual story direction.', icon: '🖼️', sortOrder: 6 }
];
const DEFAULT_PROJECTS = [
  { title: 'Logo Design', desc: 'Minimalist logo design framework for Techxplore.', img: 'https://res.cloudinary.com/dus5lztio/image/upload/v1774342682/WhatsApp_Image_2026-03-20_at_09.51.15_1_wlfyta.png', category: 'Graphic Design', sortOrder: 1 },
  { title: 'Flyer Design', desc: 'Promotional flyer design collection showcasing events.', img: 'https://res.cloudinary.com/dus5lztio/image/upload/v1772811738/FLYERS_lxw9qp.jpg', category: 'Graphic Design', sortOrder: 2 },
  { title: 'Thread Design', desc: 'High-performing marketing visual thread design for social media platforms.', img: 'https://res.cloudinary.com/dus5lztio/image/upload/v1776732566/MICH_THREAD_FOR_FONTANA_m0gmv3.jpg', category: 'Graphic Design', sortOrder: 3 },
  { title: 'DeFi Dashboard UI', desc: 'Structured analytics dashboard interface for decentralized protocols.', img: 'https://res.cloudinary.com/dus5lztio/image/upload/q_auto/f_auto/v1775475900/DEFI_eyy2si.png', category: 'web3', sortOrder: 4 },
  { title: 'NFT Marketplace', desc: 'Comprehensive explorer and marketplace interface for digital assets.', img: 'https://res.cloudinary.com/dus5lztio/image/upload/q_auto/f_auto/v1775479113/nft_markertplace_web_dhddak.png', category: 'web3', sortOrder: 5 },
  { title: 'Techxplore Landing Page', desc: 'Interactive landing page created for developer tech event registration.', img: 'https://res.cloudinary.com/dus5lztio/image/upload/q_auto/f_auto/v1775474526/techxplore_qcxhij.png', category: 'frontend', sortOrder: 6 },
  { title: 'Restaurant Website', desc: 'Elegant digital menu interface with mobile responsiveness.', img: 'https://res.cloudinary.com/dus5lztio/image/upload/q_auto/f_auto/v1775474526/dynamic_p7cbqm.png', category: 'frontend', sortOrder: 7 },
  { title: 'Poster Design', desc: 'Aesthetic high contrast poster designs for corporate branding campaigns.', img: 'https://res.cloudinary.com/dus5lztio/image/upload/v1776733619/poster_spqu1c.jpg', category: 'Graphic Design', sortOrder: 8 },
  { title: 'Ad Flyer Design', desc: 'Real estate marketing materials configured for campaign conversion.', img: 'https://res.cloudinary.com/dus5lztio/image/upload/v1776732859/BAYIT_ESTATE-3_t8ys1h.jpg', category: 'Graphic Design', sortOrder: 9 }
];
const DEFAULT_SKILLS = [
  { name: 'Full Stack Development', pct: 95, sortOrder: 1 },
  { name: 'Frontend & Responsive UI', pct: 95, sortOrder: 2 },
  { name: 'Graphic & Visual Design', pct: 94, sortOrder: 3 },
  { name: 'Backend & Databases', pct: 88, sortOrder: 4 },
  { name: 'AI Tools & Automation', pct: 90, sortOrder: 5 }
];
const DEFAULT_TESTIMONIALS = [
  { author: 'NACOS LASUED', role: 'Nigeria Ass. Comp. Sci.', quote: 'Kr8tive brings both technical skill and creativity. From graphics to frontend development, he consistently delivers high-quality work.', stars: 5, img: '' },
  { author: 'David Korede', role: 'CEO, Cosmic Fi', quote: "Our DeFi dashboard went from confusing to conversion-ready. Kr8tive's attention to detail in the UX flows was outstanding.", stars: 5, img: '' },
  { author: 'Zara L.', role: 'Founder, Cyber NFT', quote: 'The NFT marketplace direction was next level. Kr8tive understood the Web3 space deeply and delivered visuals that resonated with our community.', stars: 5, img: '' }
];
const DEFAULT_EXPERIENCE = [
  { company: 'SOLIVEST MULTICOOP', role: 'Back End Developer', period: 'Aug 2026 – Present', type: 'Internship · Remote · Nigeria', desc: 'Building and maintaining server-side logic, APIs, and database integrations for the organization\'s digital platforms.', sortOrder: 1 },
  { company: 'LASUED PRESS', role: 'SIWES Intern', period: 'Aug – Sep 2026', type: 'SIWES · On-site · Nigeria', desc: 'Completing SIWES placement, gaining hands-on experience in print media, publishing operations, and digital workflows.', sortOrder: 2 },
  { company: 'NAITS, LASUED', role: 'Graphic Designer', period: 'Jul 2026 – Present', type: 'Volunteer · On-site · Nigeria', desc: 'Designing visual content and promotional materials for NAITS activities and events.', sortOrder: 3 },
  { company: 'NACOS, LASUED', role: 'Graphic Designer & Web Developer', period: '2024 – 2026', type: 'On-site · Nigeria', desc: 'Designed visual content and developed websites to improve online presence and user experience.', sortOrder: 4 },
  { company: 'DIVINE CONCEPTZ INT\'L', role: 'Graphic Designer / Creative Designer', period: 'Oct 2022 – Jan 2026', type: 'On-site / Hybrid', desc: 'Created digital designs, branding materials, and visual content across diverse client projects.', sortOrder: 5 },
  { company: 'JOFA DIGITAL CONCEPTZ', role: 'Graphic Designer / Visual Designer', period: '2016 – 2019', type: 'On-site · Nigeria', desc: 'Designed creative marketing materials, social media graphics, print posters, and brand identities.', sortOrder: 6 }
];
const DEFAULT_CONTACT = {
  email: 'kr8tivejohnson@gmail.com',
  phone: '+2349115190832',
  location: 'Remote — Worldwide',
  twitter: 'https://x.com/Kr8tiveJ',
  github: 'https://github.com/Kr8tiveJohnson',
  telegram: 'https://t.me/kr8tivejohnson'
};
async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('🌱 Connected to MongoDB Atlas for seeding...');
    await Promise.all([
      HeroSettings.deleteMany({}),
      Service.deleteMany({}),
      Project.deleteMany({}),
      Skill.deleteMany({}),
      Testimonial.deleteMany({}),
      Experience.deleteMany({}),
      ContactSettings.deleteMany({})
    ]);
    await HeroSettings.create(DEFAULT_HERO);
    await Service.insertMany(DEFAULT_SERVICES);
    await Project.insertMany(DEFAULT_PROJECTS);
    await Skill.insertMany(DEFAULT_SKILLS);
    await Testimonial.insertMany(DEFAULT_TESTIMONIALS);
    await Experience.insertMany(DEFAULT_EXPERIENCE);
    await ContactSettings.create(DEFAULT_CONTACT);
    console.log('✅ Seed completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  }
}
seed();