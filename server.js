const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'kr8tive2025';
const GOOGLE_VERIFICATION_1 = process.env.GOOGLE_VERIFICATION_1 || process.env.GOOGLE_SITE_VERIFICATION_1 || '';
const GOOGLE_VERIFICATION_2 = process.env.GOOGLE_VERIFICATION_2 || process.env.GOOGLE_SITE_VERIFICATION_2 || '';
const GA_MEASUREMENT_ID = process.env.GA_MEASUREMENT_ID || process.env.NEXT_PUBLIC_GA_ID || '';
const GTM_ID = process.env.GTM_ID || process.env.NEXT_PUBLIC_GTM_ID || '';

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function injectSeoSnippets(html) {
  const verificationMeta1 = GOOGLE_VERIFICATION_1
    ? `<meta name="google-site-verification" content="${escapeHtml(GOOGLE_VERIFICATION_1)}" />`
    : '';

  const verificationMeta2 = GOOGLE_VERIFICATION_2
    ? `<meta name="google-site-verification" content="${escapeHtml(GOOGLE_VERIFICATION_2)}" />`
    : '';

  const gtmHead = GTM_ID
    ? `
      <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${escapeHtml(GTM_ID)}');</script>
    `
    : '';

  const gtmBody = GTM_ID
    ? `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${escapeHtml(GTM_ID)}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>`
    : '';

  const gtagSnippet = GA_MEASUREMENT_ID
    ? `
      <script async src="https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}"></script>
      <script>
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${escapeHtml(GA_MEASUREMENT_ID)}');
      </script>
    `
    : '';

  return html
    .replace(/__GOOGLE_VERIFICATION_1__/g, verificationMeta1)
    .replace(/__GOOGLE_VERIFICATION_2__/g, verificationMeta2)
    .replace(/__GTM_HEAD_SNIPPET__/g, gtmHead)
    .replace(/__GTM_BODY_SNIPPET__/g, gtmBody)
    .replace(/__GA_TAG_SNIPPET__/g, gtagSnippet);
}

function readAndInjectSeo(fileName) {
  const fullPath = path.join(__dirname, fileName);
  const html = fs.readFileSync(fullPath, 'utf8');
  return injectSeoSnippets(html);
}

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const SubscriberSchema = new mongoose.Schema({
  name: { type: String, default: '' },
  email: { type: String, required: true, unique: true },
  subscribedAt: { type: Date, default: Date.now }
});
const Subscriber = mongoose.model('Subscriber', SubscriberSchema);

const ContactMessageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  subject: { type: String, default: '' },
  budget: { type: String, default: '' },
  message: { type: String, required: true },
  receivedAt: { type: Date, default: Date.now }
});
const ContactMessage = mongoose.model('ContactMessage', ContactMessageSchema);

const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  desc: { type: String, default: '' },
  img: { type: String, required: true },
  category: { type: String, default: 'web' },
  link: { type: String, default: '#' },
  sortOrder: { type: Number, default: 0 }
});
const Project = mongoose.model('Project', ProjectSchema);

const ServiceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  desc: { type: String, default: '' },
  icon: { type: String, default: '?' },
  sortOrder: { type: Number, default: 0 }
});
const Service = mongoose.model('Service', ServiceSchema);

const ContactSettingsSchema = new mongoose.Schema({
  email: { type: String, default: 'kr8tivejohnson@gmail.com' },
  whatsapp: { type: String, default: '+2349115190832' },
  location: { type: String, default: 'Remote � Worldwide' },
  updatedAt: { type: Date, default: Date.now }
});
const ContactSettings = mongoose.model('ContactSettings', ContactSettingsSchema);

const TestimonialSchema = new mongoose.Schema({
  author: { type: String, required: true },
  role: { type: String, default: '' },
  quote: { type: String, required: true },
  stars: { type: Number, default: 5 },
  img: { type: String, default: '' }
});
const Testimonial = mongoose.model('Testimonial', TestimonialSchema);

const SkillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  pct: { type: Number, required: true },
  sortOrder: { type: Number, default: 0 }
});
const Skill = mongoose.model('Skill', SkillSchema);

const HeroSettingsSchema = new mongoose.Schema({
  name: { type: String, default: 'Johnson Ezekiel' },
  pageTitle: { type: String, default: 'Johnson Ezekiel � Full Stack Developer & Graphic Designer' },
  tagline: { type: String, default: 'Building Modern Digital Experiences.' },
  subtext: { type: String, default: "I'm Johnson Ezekiel (Kr8tive) � a passionate Full Stack Developer, Graphic Designer, and AI Tools Explorer. I combine backend integration, frontend development, database management, and visual design to build high-impact digital products." },
  yrs: { type: Number, default: 5 },
  available: { type: Boolean, default: true },
  img: { type: String, default: 'https://res.cloudinary.com/dus5lztio/image/upload/q_auto/f_auto/v1774444381/WhatsApp_Image_2026-03-23_at_08.13.20_1_dsr4ez.jpg' }
});
const HeroSettings = mongoose.model('HeroSettings', HeroSettingsSchema);

app.post('/api/admin/login', (req, res) => {
  const { password } = req.body;
  if (password === ADMIN_PASSWORD) {
    return res.json({ success: true, token: 'authenticated' });
  }
  return res.status(401).json({ success: false, message: 'Invalid password' });
});

app.get('/api/admin/data', async (req, res) => {
  try {
    const [hero, services, projects, skills, testimonials, contact, subscribers, messages] = await Promise.all([
      HeroSettings.findOne(),
      Service.find().sort({ sortOrder: 1 }),
      Project.find().sort({ sortOrder: 1 }),
      Skill.find().sort({ sortOrder: 1 }),
      Testimonial.find(),
      ContactSettings.findOne(),
      Subscriber.find().sort({ subscribedAt: -1 }),
      ContactMessage.find().sort({ receivedAt: -1 })
    ]);

    return res.json({
      success: true,
      data: { hero, services, projects, skills, testimonials, contact, subscribers, messages }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/admin/save-all', async (req, res) => {
  try {
    const { hero, services, projects, skills, testimonials, contact } = req.body;

    if (hero) {
      await HeroSettings.findOneAndUpdate({}, hero, { upsert: true, new: true });
    }
    if (contact) {
      await ContactSettings.findOneAndUpdate({}, contact, { upsert: true, new: true });
    }
    if (Array.isArray(services)) {
      await Service.deleteMany({});
      await Service.insertMany(services);
    }
    if (Array.isArray(projects)) {
      await Project.deleteMany({});
      await Project.insertMany(projects);
    }
    if (Array.isArray(skills)) {
      await Skill.deleteMany({});
      await Skill.insertMany(skills);
    }
    if (Array.isArray(testimonials)) {
      await Testimonial.deleteMany({});
      await Testimonial.insertMany(testimonials);
    }

    return res.json({ success: true, message: 'Portfolio data saved successfully' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

app.get('/robots.txt', (req, res) => {
  res.type('text/plain');
  res.send('User-agent: *\nAllow: /\n\nSitemap: https://kr8tivejohnson.vercel.app/sitemap.xml\n');
});

app.get('/sitemap.xml', (req, res) => {
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://kr8tivejohnson.vercel.app/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://kr8tivejohnson.vercel.app/#about</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://kr8tivejohnson.vercel.app/#projects</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://kr8tivejohnson.vercel.app/#services</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://kr8tivejohnson.vercel.app/#contact</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
</urlset>`;

  res.type('application/xml');
  res.send(sitemap);
});

app.get('/index.html', (req, res) => {
  res.send(readAndInjectSeo('index.html'));
});

app.get('/', (req, res) => {
  res.send(readAndInjectSeo('index.html'));
});

app.get('/admin.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin.html'));
});

app.use(express.static(path.join(__dirname), { index: false }));

app.get('*', (req, res) => {
  const safePath = req.path.replace(/^\/+/, '');
  const filePath = path.join(__dirname, safePath);

  if (safePath && fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    return res.sendFile(filePath);
  }

  return res.send(readAndInjectSeo('index.html'));
});

let isConnected = false;
async function connectDB(req, res, next) {
  if (isConnected || mongoose.connection.readyState >= 1) {
    return next ? next() : Promise.resolve();
  }

  if (MONGODB_URI) {
    try {
      await mongoose.connect(MONGODB_URI);
      isConnected = true;
      console.log('? Connected to MongoDB Atlas');
    } catch (err) {
      console.error('? MongoDB Connection Error:', err.message);
    }
  }

  if (next) next();
}

app.use(connectDB);

if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
  if (MONGODB_URI) {
    mongoose.connect(MONGODB_URI)
      .then(() => {
        console.log('? Connected to MongoDB Atlas successfully!');
        app.listen(PORT, () => {
          console.log(`?? Server running at http://localhost:${PORT}`);
        });
      })
      .catch((err) => {
        console.error('? MongoDB Connection Error:', err.message);
        app.listen(PORT, () => {
          console.log(`?? Server running on http://localhost:${PORT}`);
        });
      });
  } else {
    app.listen(PORT, () => {
      console.log(`?? Server running on http://localhost:${PORT}`);
    });
  }
}

module.exports = app;
