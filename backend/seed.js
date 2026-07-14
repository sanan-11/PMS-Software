const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const mongoose = require('mongoose');
const User = require('./models/User');
const dotenv = require('dotenv');

dotenv.config();

const seedUser = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    // Clear existing users
    await User.deleteMany();

    // Create Admin
    await User.create({
      name: 'Admin User',
      email: 'admin@aura.com',
      password: 'password123',
      role: 'Admin'
    });

    // Create Receptionist
    await User.create({
      name: 'Receptionist User',
      email: 'reception@aura.com',
      password: 'password123',
      role: 'Receptionist'
    });

    // Create Doctor
    await User.create({
      name: 'Dr. Firdous Khan',
      email: 'doctor@aura.com',
      password: 'password123',
      role: 'Doctor'
    });

    console.log('Seed Data Created: admin@aura.com / password123');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedUser();
