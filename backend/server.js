// const dns = require('dns');
// dns.setServers(['8.8.8.8', '1.1.1.1']);

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Load env vars
dotenv.config({ path: process.env.ENV_FILE || '.env' });

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// In-Memory Database Fallback for showcase / offline demo
const mockDatabaseMiddleware = require('./mockDatabase');
app.use((req, res, next) => {
  // If MongoDB is offline or MOCK_DB is forced, serve using in-memory mock database
  if (mongoose.connection.readyState !== 1 || process.env.MOCK_DB === 'true') {
    return mockDatabaseMiddleware(req, res, next);
  }
  next();
});

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/patients', require('./routes/patientRoutes'));
app.use('/api/appointments', require('./routes/appointmentRoutes'));
app.use('/api/treatments', require('./routes/treatmentRoutes'));
app.use('/api/records', require('./routes/recordRoutes'));
app.use('/api/photos', require('./routes/photoRoutes'));
app.use('/api/invoices', require('./routes/invoiceRoutes'));
app.use('/api/pharmacy', require('./routes/pharmacyRoutes'));
app.use('/api/prescriptions', require('./routes/prescriptionRoutes'));
app.use('/api/dashboard', require('./routes/dashboardRoutes'));

app.get('/', (req, res) => {
  res.send('PMS API is running');
});

const PORT = process.env.PORT || 5000;

// Demo environment auto-reset function
async function checkAndResetDemoDb() {
  if (process.env.IS_DEMO !== 'true') return;
  try {
    const db = mongoose.connection.db;
    const configCollection = db.collection('democonfigs');
    
    let config = await configCollection.findOne({ key: 'demo_config' });
    const now = new Date();
    let shouldReset = false;

    if (!config) {
      console.log('Demo config not found in DB. Triggering initial database reset.');
      shouldReset = true;
    } else {
      const lastReset = new Date(config.lastResetTime);
      const diffMs = now - lastReset;
      const diffHours = diffMs / (1000 * 60 * 60);
      console.log(`Last demo reset was ${diffHours.toFixed(2)} hours ago.`);
      if (diffHours >= 24) {
        shouldReset = true;
      }
    }

    if (shouldReset) {
      console.log('Running automatic demo database seeding...');
      const seedDemoDatabase = require('./seedDemo');
      await seedDemoDatabase();
      
      await configCollection.updateOne(
        { key: 'demo_config' },
        { $set: { lastResetTime: now.toISOString() } },
        { upsert: true }
      );
      console.log('Demo database seeding completed and timestamp updated.');
    }
  } catch (err) {
    console.error('Error during automatic demo db check/reset:', err);
  }
}

// POST endpoint to manually trigger reset for demo testing
app.post('/api/auth/reset-demo', async (req, res) => {
  if (process.env.IS_DEMO !== 'true') {
    return res.status(403).json({ message: 'Demo mode is not enabled' });
  }
  try {
    console.log('Manual demo reset requested.');
    const seedDemoDatabase = require('./seedDemo');
    await seedDemoDatabase();
    
    const db = mongoose.connection.db;
    await db.collection('democonfigs').updateOne(
      { key: 'demo_config' },
      { $set: { lastResetTime: new Date().toISOString() } },
      { upsert: true }
    );
    
    res.json({ message: 'Demo database reset successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to reset demo database', error: err.message });
  }
});

// Database connection function
const connectDB = () => {
  console.log('Connecting to MongoDB database...');
  mongoose
    .connect(process.env.MONGO_URI || 'mongodb://localhost:27017/pms')
    .then(async () => {
      console.log('MongoDB Connected successfully.');
      
      // If in demo mode, check if database needs reset, and schedule hourly checks
      if (process.env.IS_DEMO === 'true') {
        console.log('Demo mode is ENABLED. Checking database state...');
        await checkAndResetDemoDb();
        setInterval(checkAndResetDemoDb, 3600000); // Check every hour
      }
    })
    .catch((err) => {
      console.error('Database connection error (background):', err.message);
      console.log('The server will remain active. Please check your database connection or whitelisted IP.');
    });
};

// Start server immediately to prevent process crashes when run directly
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    connectDB();
  });
}

module.exports = { app, connectDB };

