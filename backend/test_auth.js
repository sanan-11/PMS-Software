const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const mongoose = require('mongoose');
const User = require('./models/User');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

dotenv.config();

const testPassword = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const email = 'reception@aura.com'; // Testing with default receptionist
    const user = await User.findOne({ email });
    
    if (user) {
      console.log('User found:', user.email);
      console.log('Role:', user.role);
      const isMatch = await user.matchPassword('password123');
      console.log('Password "password123" matches:', isMatch);
    } else {
      console.log('User not found');
    }
  } catch (err) {
    console.error(err);
  } finally {
    process.exit();
  }
};

testPassword();
