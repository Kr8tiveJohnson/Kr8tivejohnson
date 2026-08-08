const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();
const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'kr8tive2025';
// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));
// ──────────────────────────────────────────
// MONGOOSE SCHEMAS & MODELS
// ──────────────────────────────────────────
// 1. Newsletter Subscriber Schema
const SubscriberSchema = new mongoose.Schema({
  name: { type: String, default: '' },
  email: { type: String, required: true, unique: true },
  subscribedAt: { type: Date, default: Date.now }
});
const Subscriber = mongoose.model('Subscriber', SubscriberSchema);
// 2. Contact Message Schema
const ContactMessageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  subject: { type: String, default: '' },
  budget: { type: String, default: '' },
  message: { type: String, required: true },
  receivedAt: { type: Date, default: Date.now }
});
const ContactMessage = mongoose.model('ContactMessage', ContactMessageSchema);
// 3. Project Schema
const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  desc: { type: String, default: '' },
  img: { type: String, required: true },
  category: { type: String, default: 'web' },
  link: { type: String, default: '#' }
});
const Project = mongoose.model('Project', ProjectSchema);
// 4. Service Schema
const ServiceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  desc: { type: String, default: '' },
  icon: { type: String, default: '⚡' },
  sortOrder: { type: Number, default: 0 }
});
const Service = mongoose.model('Service', ServiceSchema);
// 5. Testimonial Schema
const TestimonialSchema = new mongoose.Schema({
  author: { type: String, required: true },
  role: { type: String, default: '' },
  quote: { type: String, required: true },
  stars: { type: Number, default: 5 },
  img: { type: String, default: '' }
});
const Testimonial = mongoose.model('Testimonial', TestimonialSchema);
// 6. Skill Schema
const SkillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  pct: { type: Number, required: true },
  sortOrder: { type: Number, default: 0 }
});
const Skill = mongoose.model('Skill', SkillSchema);
// 7. Hero Settings Schema
const HeroSettingsSchema = new mongoose.Schema({
  name: { type: String, default: 'Johnson Ezekiel' },
  pageTitle: { type: String, default: 'Johnson Ezekiel — Full Stack Developer & Graphic Designer' },
  tagline: { type: String, default: 'Building Modern Digital Experiences.' },
  subtext: { type: String, default: "I'm Johnson Ezekiel (Kr8tive) — a passionate Full Stack Developer, Graphic Designer, and AI Tools Explorer. I combine backend integration, frontend development, database management, and visual design to build high-impact digital products." },
  yrs: { type: Number, default: 5 },
  available: { type: Boolean, default: true },
  img: { type: String, default: 'https://res.cloudinary.com/dus5lztio/image/upload/q_auto/f_auto/v1774444381/WhatsApp_Image_2026-03-23_at_08.13.20_1_dsr4ez.jpg' }
});
const HeroSettings = mongoose.model('HeroSettings', HeroSettingsSchema);
// ──────────────────────────────────────────
// ADMIN API ROUTES
// ──────────────────────────────────────────
// Admin Auth Check
app.post('/api/admin/login', (req, res) => {
  const { password } = req.body;
  if (password === ADMIN_PASSWORD) {
    return res.json({ success: true, token: 'authenticated' });
  }
  res.status(401).json({ success: false, message: 'Invalid password' });
});
// Get Full Admin Data (including Subscribers & Messages)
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
    res.json({
      success: true,
      data: {
        hero, services, projects, skills, testimonials, contact, subscribers, messages
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});
// Admin Save All Data Batch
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
    await ContactMessage.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Message deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});
// Fallback Route to index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});
// Mongoose Connection Helper for Serverless & Local
let isConnected = false;
async function connectDB(req, res, next) {
  if (isConnected || mongoose.connection.readyState >= 1) {
    return next ? next() : Promise.resolve();
  }
  if (MONGODB_URI) {
    try {
      await mongoose.connect(MONGODB_URI);
      isConnected = true;
      console.log('✅ Connected to MongoDB Atlas');
    } catch (err) {
      console.error('❌ MongoDB Connection Error:', err.message);
    }
  }
  if (next) next();
}

app.use(connectDB);

if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
  if (MONGODB_URI) {
    mongoose.connect(MONGODB_URI)
      .then(() => {
        console.log('✅ Connected to MongoDB Atlas successfully!');
        app.listen(PORT, () => {
          console.log(`🚀 Server running at http://localhost:${PORT}`);
        });
      })
      .catch((err) => {
        console.error('❌ MongoDB Connection Error:', err.message);
        app.listen(PORT, () => {
          console.log(`🚀 Server running on http://localhost:${PORT}`);
        });
      });
  } else {
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  }
}

module.exports = app;