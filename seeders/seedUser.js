require('dotenv').config();

const bcrypt = require('bcryptjs');
const sequelize = require('../config/db');
const User = require('../models/user');

async function seedUser() {
  try {
    await sequelize.authenticate();
    console.log('✅ DB connected for seeding');

    const existing = await User.findOne({
      where: { email: 'admin@gmail.com' }
    });

    if (existing) {
      console.log('ℹ️ User admin sudah ada');
      process.exit();
    }

    const hashedPassword = await bcrypt.hash('123456', 10);

    await User.create({
      name: 'Admin',
      email: 'admin@gmail.com',
      password: hashedPassword
    });

    console.log('✅ User admin berhasil dibuat');
    process.exit();
  } catch (err) {
    console.error('❌ Seed error:', err);
    process.exit(1);
  }
}

seedUser();
