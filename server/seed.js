import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { connectDB } from './config/db.js';
import Product from './models/Product.js';
import Category from './models/Category.js';
import Partner from './models/Partner.js';
import Banner from './models/Banner.js';
import User from './models/User.js';
import { products as initialProducts } from '../src/data/products.js';

dotenv.config();

const categories = [
  { name: 'Recovery', desc: 'Tissue repair and regeneration compounds.', image: '/images/recovery.jpg' },
  { name: 'Research', desc: 'Reference-grade peptides.', image: '/images/research.jpg' },
  { name: 'Longevity', desc: 'Cellular aging and vitality.', image: '/images/longevity.jpg' },
  { name: 'Performance', desc: 'Performance & secretagogues.', image: '/images/performance.jpg' },
  { name: 'Skin & Repair', desc: 'Copper peptides & skin research.', image: '/images/skin.jpg' },
  { name: 'Immunity', desc: 'Immune modulation.', image: '/images/immunity.jpg' },
];

const partners = [
  { name: 'Partner 01', logo: '/assets/partner1.png' },
  { name: 'Partner 02', logo: '/assets/partner2.webp' },
  { name: 'Partner 03', logo: '/assets/partner3.png' },
  { name: 'Partner 04', logo: '/assets/partner4.jpg' },
  { name: 'Partner 05', logo: '/assets/partner5.jpg' },
  { name: 'Partner 06', logo: '/assets/partner6.png' },
  { name: 'Partner 07', logo: '/assets/partner7.png' },
];

const run = async () => {
  await connectDB();

  await Product.deleteMany();
  await Category.deleteMany();
  await Partner.deleteMany();
  await Banner.deleteMany();
  await User.deleteMany();

  await Product.insertMany(initialProducts.map((p) => ({ ...p, likes: p.likes || 0 })));
  await Category.insertMany(categories);
  await Partner.insertMany(partners);

  await Banner.create({
    desktop: [
      '/assets/bannerdesktop.webp',
      '/assets/bannerdesktop2.webp',
      '/assets/bannerdesktop3.webp',
    ],
    mobile: [
      '/assets/bannermobile.webp',
      '/assets/bannermobile2.webp',
      '/assets/bannermobile3.webp',
    ],
  });

  const hash = await bcrypt.hash('admin123', 10);
  await User.create({ name: 'Admin', email: 'admin@holy-pept.com', password: hash, isAdmin: true });

  console.log('Seed terminé');
  await mongoose.disconnect();
};

run();