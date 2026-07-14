const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const mongoose = require('mongoose');
const User = require('./models/User');
const Patient = require('./models/Patient');
const Medicine = require('./models/Medicine');
const Appointment = require('./models/Appointment');
const Treatment = require('./models/Treatment');
const Record = require('./models/Record');
const Invoice = require('./models/Invoice');
const Photo = require('./models/Photo');
const Prescription = require('./models/Prescription');

// Realistic clinical sample data
const seedDemoDatabase = async () => {
  try {
    console.log('Starting Demo Database seeding...');

    // 1. Clear existing collections
    await User.deleteMany();
    await Patient.deleteMany();
    await Medicine.deleteMany();
    await Appointment.deleteMany();
    await Treatment.deleteMany();
    await Record.deleteMany();
    await Invoice.deleteMany();
    await Photo.deleteMany();
    await Prescription.deleteMany();
    console.log('Cleared existing collections.');

    // 2. Create Users (Doctors, Admin, Receptionist)
    // Pre-save hook handles hashing
    const adminDemo = await User.create({
      name: 'Demo Admin',
      email: 'demo@clinic.com',
      password: 'demo123', // Will be hashed automatically
      role: 'Admin',
      phone: '+1 (555) 019-2834'
    });

    const docJenkins = await User.create({
      name: 'Dr. Sarah Jenkins',
      email: 'jenkins@clinic.com',
      password: 'doctor123',
      role: 'Doctor',
      phone: '+1 (555) 012-3456'
    });

    const docChen = await User.create({
      name: 'Dr. Robert Chen',
      email: 'chen@clinic.com',
      password: 'doctor123',
      role: 'Doctor',
      phone: '+1 (555) 012-7890'
    });

    const receptionDemo = await User.create({
      name: 'Alice Cooper',
      email: 'reception@clinic.com',
      password: 'reception123',
      role: 'Receptionist',
      phone: '+1 (555) 011-2233'
    });

    console.log('Created Users (Doctors and staff).');

    // 3. Create Medicines (Pharmacy Inventory)
    const medicines = await Medicine.create([
      {
        name: 'Botox Cosmetic 100U',
        brand: 'Allergan',
        category: 'Injection',
        batchNumber: 'BTX-2026-A9',
        expiryDate: new Date('2028-12-31'),
        stock: 45,
        minStockLevel: 10,
        unitPrice: 320,
        supplier: 'Allergan Pharmaceuticals',
        notes: 'Keep refrigerated between 2-8°C'
      },
      {
        name: 'Juvederm Ultra XC 1mL',
        brand: 'Allergan',
        category: 'Injection',
        batchNumber: 'JVD-982-C2',
        expiryDate: new Date('2027-10-15'),
        stock: 30,
        minStockLevel: 5,
        unitPrice: 180,
        supplier: 'Allergan Pharmaceuticals',
        notes: 'Dermal filler for lips and nasolabial folds'
      },
      {
        name: 'Restylane L 1mL',
        brand: 'Galderma',
        category: 'Injection',
        batchNumber: 'RST-551-D4',
        expiryDate: new Date('2027-08-20'),
        stock: 8, // Low stock warning test
        minStockLevel: 10,
        unitPrice: 165,
        supplier: 'Galderma Labs',
        notes: 'Dermal filler for under-eye hollows'
      },
      {
        name: 'Retinol Cream 1.0%',
        brand: 'Obagi Medical',
        category: 'Cream',
        batchNumber: 'OBG-RET-09',
        expiryDate: new Date('2027-03-01'),
        stock: 120,
        minStockLevel: 15,
        unitPrice: 85,
        supplier: 'Obagi Distribution',
        notes: 'Medical-grade anti-aging topical retinol'
      },
      {
        name: 'Clindamycin Phosphate Gel 1%',
        brand: 'Generic',
        category: 'Cream',
        batchNumber: 'CLN-GEN-14',
        expiryDate: new Date('2027-01-10'),
        stock: 65,
        minStockLevel: 10,
        unitPrice: 35,
        supplier: 'Apex Medical Supplies',
        notes: 'Topical antibiotic for acne vulgaris'
      },
      {
        name: 'Vitamin C Booster Serum',
        brand: 'SkinCeuticals',
        category: 'Drops',
        batchNumber: 'SKC-VIT-50',
        expiryDate: new Date('2027-06-15'),
        stock: 50,
        minStockLevel: 8,
        unitPrice: 166,
        supplier: 'L\'Oreal Active Cosmetics',
        notes: 'High potency antioxidant serum'
      },
      {
        name: 'Ibuprofen 400mg',
        brand: 'Advil',
        category: 'Tablet',
        batchNumber: 'IBU-9902',
        expiryDate: new Date('2028-02-18'),
        stock: 500,
        minStockLevel: 50,
        unitPrice: 0.15,
        supplier: 'McKesson',
        notes: 'For mild post-procedure pain management'
      }
    ]);

    console.log('Created Medicines.');

    // 4. Create Patients
    const patients = await Patient.create([
      {
        firstName: 'Eleanor',
        lastName: 'Patterson',
        email: 'eleanor.p@example.com',
        phone: '+1 (555) 019-9988',
        dateOfBirth: new Date('1988-05-14'),
        gender: 'Female',
        address: '742 Evergreen Terrace, Springfield',
        medicalHistory: [
          { condition: 'Mild Rosacea', notes: 'Prone to facial redness, avoid harsh chemicals', date: new Date('2025-01-10') }
        ],
        allergies: ['Penicillin', 'Sulfa Drugs'],
        registrationDate: new Date('2025-01-10'),
        tokenNumber: 101,
        visitDate: new Date(),
        visitType: 'Procedure'
      },
      {
        firstName: 'Marcus',
        lastName: 'Vance',
        email: 'marcus.vance@example.com',
        phone: '+1 (555) 014-4433',
        dateOfBirth: new Date('1976-11-23'),
        gender: 'Male',
        address: '1092 Pine Boulevard, Seattle',
        medicalHistory: [
          { condition: 'High Blood Pressure', notes: 'Under control with Lisinopril', date: new Date('2024-06-15') }
        ],
        allergies: [],
        registrationDate: new Date('2024-06-15'),
        tokenNumber: 102,
        visitDate: new Date(),
        visitType: 'Consultation'
      },
      {
        firstName: 'Sophia',
        lastName: 'Martinez',
        email: 'sophia.m@example.com',
        phone: '+1 (555) 018-8822',
        dateOfBirth: new Date('1995-09-02'),
        gender: 'Female',
        address: '321 Oak Avenue, Los Angeles',
        medicalHistory: [
          { condition: 'Acne Vulgaris', notes: 'Frequent outbreaks on cheeks and chin', date: new Date('2025-03-22') }
        ],
        allergies: ['Aspirin'],
        registrationDate: new Date('2025-03-22'),
        tokenNumber: 103,
        visitDate: new Date(),
        visitType: 'Treatment'
      },
      {
        firstName: 'Julian',
        lastName: 'Foster',
        email: 'julian.f@example.com',
        phone: '+1 (555) 012-6543',
        dateOfBirth: new Date('1982-02-17'),
        gender: 'Male',
        address: '887 Maple Drive, Boston',
        medicalHistory: [],
        allergies: ['Latex'],
        registrationDate: new Date('2025-04-05'),
        tokenNumber: 104,
        visitDate: new Date(),
        visitType: 'Follow-up'
      },
      {
        firstName: 'Clara',
        lastName: 'Barton',
        email: 'clara.b@example.com',
        phone: '+1 (555) 016-7733',
        dateOfBirth: new Date('1964-07-30'),
        gender: 'Female',
        address: '1440 Beacon Hill, San Francisco',
        medicalHistory: [
          { condition: 'Sun damage', notes: 'Extensive hyperpigmentation on upper chest/neck', date: new Date('2024-09-12') }
        ],
        allergies: [],
        registrationDate: new Date('2024-09-12'),
        tokenNumber: 105,
        visitDate: new Date(),
        visitType: 'Procedure'
      }
    ]);

    console.log('Created Patients.');

    // 5. Create Treatments (Ongoing/Completed cosmetic services)
    const treatments = await Treatment.create([
      {
        patient: patients[0]._id,
        procedureName: 'Botox',
        totalSessions: 3,
        completedSessions: 2,
        cost: 960,
        status: 'Ongoing',
        sessions: [
          { date: new Date('2026-03-10'), notes: 'Injected 20 units into forehead and 12 units for crow\'s feet.', performedBy: 'Dr. Sarah Jenkins' },
          { date: new Date('2026-05-15'), notes: 'Touch up session. 10 units injected. Great results.', performedBy: 'Dr. Sarah Jenkins' }
        ]
      },
      {
        patient: patients[2]._id,
        procedureName: 'Chemical Peel',
        totalSessions: 4,
        completedSessions: 4,
        cost: 600,
        status: 'Completed',
        sessions: [
          { date: new Date('2026-01-20'), notes: 'Glycolic acid 30% peel applied. Mild tingling.', performedBy: 'Dr. Robert Chen' },
          { date: new Date('2026-02-17'), notes: 'Salicylic acid 20% peel. Target active acne.', performedBy: 'Dr. Robert Chen' },
          { date: new Date('2026-03-15'), notes: 'Jessner\'s peel. Moderate peeling noticed post-treatment.', performedBy: 'Dr. Robert Chen' },
          { date: new Date('2026-04-12'), notes: 'Final soothing peel. Acne fully cleared, hyperpigmentation improved.', performedBy: 'Dr. Robert Chen' }
        ]
      },
      {
        patient: patients[4]._id,
        procedureName: 'Dermal Fillers',
        totalSessions: 1,
        completedSessions: 1,
        cost: 750,
        status: 'Completed',
        sessions: [
          { date: new Date('2026-05-01'), notes: '1mL Juvederm injected to nasal folds. Symmetric and smooth.', performedBy: 'Dr. Sarah Jenkins' }
        ]
      },
      {
        patient: patients[1]._id,
        procedureName: 'PRP',
        totalSessions: 3,
        completedSessions: 1,
        cost: 1200,
        status: 'Ongoing',
        sessions: [
          { date: new Date('2026-05-20'), notes: 'First session of platelet-rich plasma for hair thinning. Patient tolerated well.', performedBy: 'Dr. Robert Chen' }
        ]
      }
    ]);

    console.log('Created Treatments.');

    // 6. Create Before/After Photos
    await Photo.create([
      {
        patient: patients[0]._id,
        treatment: treatments[0]._id,
        beforeImageUrl: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=600&auto=format&fit=crop&q=80',
        afterImageUrl: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=600&auto=format&fit=crop&q=80',
        notes: 'Forehead lines smoothing before/after 14 days post-Botox.',
        date: new Date('2026-03-24')
      },
      {
        patient: patients[2]._id,
        treatment: treatments[1]._id,
        beforeImageUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&auto=format&fit=crop&q=80',
        afterImageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop&q=80',
        notes: 'Significant acne lesion and scar reduction post full Chemical Peel regimen.',
        date: new Date('2026-04-12')
      }
    ]);

    console.log('Created Photos.');

    // 7. Create Appointments (timeline spread)
    const today = new Date();
    
    // Create helper function for dates relative to today
    const relativeDate = (daysOffset, hours = 9, minutes = 0) => {
      const date = new Date(today);
      date.setDate(today.getDate() + daysOffset);
      date.setHours(hours, minutes, 0, 0);
      return date;
    };

    const appointments = await Appointment.create([
      // Past Completed Appointments
      {
        patient: patients[0]._id,
        doctor: docJenkins._id,
        date: relativeDate(-5),
        time: '10:00 AM',
        type: 'Procedure',
        status: 'Completed',
        notes: 'Botox ongoing sessions touchup.',
        tokenNumber: 2
      },
      {
        patient: patients[2]._id,
        doctor: docChen._id,
        date: relativeDate(-3),
        time: '02:30 PM',
        type: 'Treatment',
        status: 'Completed',
        notes: 'Chemical Peel session 4 of 4.',
        tokenNumber: 7
      },
      // Today's Scheduled Appointments
      {
        patient: patients[1]._id,
        doctor: docChen._id,
        date: relativeDate(0, 10, 30),
        time: '10:30 AM',
        type: 'Consultation',
        status: 'Scheduled',
        notes: 'Discuss blood pressure and check healing from PRP.',
        tokenNumber: 3
      },
      {
        patient: patients[3]._id,
        doctor: docJenkins._id,
        date: relativeDate(0, 11, 0),
        time: '11:00 AM',
        type: 'Follow-up',
        status: 'Walk-in',
        notes: 'Post-op scar checkup.',
        tokenNumber: 4
      },
      {
        patient: patients[4]._id,
        doctor: docJenkins._id,
        date: relativeDate(0, 14, 0),
        time: '02:00 PM',
        type: 'Procedure',
        status: 'Scheduled',
        notes: 'Dermal fillers session.',
        tokenNumber: 5
      },
      // Future Appointments
      {
        patient: patients[0]._id,
        doctor: docJenkins._id,
        date: relativeDate(3, 11, 30),
        time: '11:30 AM',
        type: 'Follow-up',
        status: 'Scheduled',
        notes: 'Checking botox symmetry.',
        tokenNumber: 1
      },
      {
        patient: patients[1]._id,
        doctor: docChen._id,
        date: relativeDate(7, 15, 0),
        time: '03:00 PM',
        type: 'Treatment',
        status: 'Scheduled',
        notes: 'PRP Hair Session 2.',
        tokenNumber: 8
      }
    ]);

    console.log('Created Appointments.');

    // 8. Create Invoices (Billing)
    const invoices = await Invoice.create([
      {
        patient: patients[0]._id,
        invoiceNumber: 'INV-2026-0001',
        date: relativeDate(-5),
        items: [
          { description: 'Botox Cosmetic injection session', type: 'Procedure', quantity: 1, unitPrice: 320, total: 320 },
          { description: 'Obagi Retinol Cream 1.0%', type: 'Product', quantity: 1, unitPrice: 85, total: 85 }
        ],
        subtotal: 405,
        discount: 20,
        tax: 30.8,
        totalAmount: 415.8,
        amountPaid: 415.8,
        status: 'Paid',
        paymentMethod: 'Credit Card',
        notes: 'Paid in full via Visa.'
      },
      {
        patient: patients[2]._id,
        invoiceNumber: 'INV-2026-0002',
        date: relativeDate(-3),
        items: [
          { description: 'Chemical Peel final session', type: 'Procedure', quantity: 1, unitPrice: 150, total: 150 }
        ],
        subtotal: 150,
        discount: 0,
        tax: 12.0,
        totalAmount: 162.0,
        amountPaid: 162.0,
        status: 'Paid',
        paymentMethod: 'Cash',
        notes: 'Cash payment processed at front desk.'
      },
      {
        patient: patients[4]._id,
        invoiceNumber: 'INV-2026-0003',
        date: relativeDate(0),
        items: [
          { description: 'Juvederm Ultra XC Dermal Filler', type: 'Procedure', quantity: 1, unitPrice: 750, total: 750 },
          { description: 'Post-treatment Soothing Serum', type: 'Product', quantity: 1, unitPrice: 50, total: 50 }
        ],
        subtotal: 800,
        discount: 50,
        tax: 60.0,
        totalAmount: 810.0,
        amountPaid: 0,
        status: 'Pending',
        paymentMethod: 'None',
        notes: 'Awaiting payment verification from patient.'
      },
      {
        patient: patients[1]._id,
        invoiceNumber: 'INV-2026-0004',
        date: relativeDate(-15),
        items: [
          { description: 'PRP Package (3 sessions)', type: 'Procedure', quantity: 1, unitPrice: 1200, total: 1200 }
        ],
        subtotal: 1200,
        discount: 100,
        tax: 88.0,
        totalAmount: 1188.0,
        amountPaid: 500,
        status: 'Partial',
        paymentMethod: 'Bank Transfer',
        notes: 'Partial payment received. Next installment due on next treatment date.'
      }
    ]);

    console.log('Created Invoices.');

    // 9. Create Medical Records
    await Record.create([
      {
        patient: patients[0]._id,
        doctor: 'Dr. Sarah Jenkins',
        date: relativeDate(-5),
        diagnosis: 'Dynamic forehead wrinkles and lateral canthal lines',
        clinicalNotes: 'Administered Botox (Allergan) injections. No adverse response during or immediately post procedure. Scheduled a follow-up check in 14 days.',
        prescriptions: [
          { medicine: 'Ibuprofen 400mg', dosage: '1 tablet', frequency: 'As needed for discomfort', duration: '3 days', instructions: 'After meals' }
        ]
      },
      {
        patient: patients[2]._id,
        doctor: 'Dr. Robert Chen',
        date: relativeDate(-3),
        diagnosis: 'Acne Vulgaris (Grade II) and post-inflammatory erythema',
        clinicalNotes: 'Performed the fourth and final chemical peel of the therapy series. Face cleansed, salicylic peel applied, neutralized, and followed by SPF. Acne lesions reduced by ~90% relative to baseline.',
        prescriptions: [
          { medicine: 'Clindamycin Phosphate Gel 1%', dosage: 'Thin layer', frequency: 'Twice a day', duration: '30 days', instructions: 'Apply to clean dry skin morning and night' },
          { medicine: 'Retinol Cream 1.0%', dosage: 'Pea-sized amount', frequency: 'Once daily (Night)', duration: 'Ongoing', instructions: 'Use moisturizer afterwards, wear daily SPF' }
        ]
      }
    ]);

    console.log('Created Medical Records.');

    // 10. Create Prescriptions (for Pharmacy Dispensing)
    await Prescription.create([
      {
        patient: patients[0]._id,
        doctor: 'Dr. Sarah Jenkins',
        date: relativeDate(-5),
        medicines: [
          {
            medicineId: medicines[6]._id, // Ibuprofen
            name: 'Ibuprofen 400mg',
            dosage: '1 tablet',
            frequency: 'Every 8 hours as needed',
            duration: '3 days',
            instructions: 'Take with food',
            price: 5.0,
            status: 'Dispensed'
          }
        ],
        orderStatus: 'Completed',
        deliveryMethod: 'Pickup',
        deliveryStatus: 'N/A',
        totalAmount: 5.0,
        isBilled: true,
        notes: 'Dispensed at front desk post-Botox'
      },
      {
        patient: patients[2]._id,
        doctor: 'Dr. Robert Chen',
        date: relativeDate(0),
        medicines: [
          {
            medicineId: medicines[4]._id, // Clindamycin
            name: 'Clindamycin Phosphate Gel 1%',
            dosage: 'Thin layer',
            frequency: 'Twice a day',
            duration: '30 days',
            instructions: 'Apply to face',
            price: 35.0,
            status: 'Not Dispensed'
          },
          {
            medicineId: medicines[3]._id, // Retinol Cream
            name: 'Retinol Cream 1.0%',
            dosage: 'Pea-sized amount',
            frequency: 'Nightly',
            duration: 'Ongoing',
            instructions: 'Apply at night',
            price: 85.0,
            status: 'Not Dispensed'
          }
        ],
        orderStatus: 'Pending',
        deliveryMethod: 'Pickup',
        deliveryStatus: 'N/A',
        totalAmount: 120.0,
        isBilled: false,
        notes: 'Awaiting pickup from patient Sophia Martinez'
      }
    ]);

    console.log('Created Prescriptions.');
    console.log('Demo Database seeding completed successfully.');
    return true;
  } catch (error) {
    console.error('Error during Demo Database seeding:', error);
    throw error;
  }
};

// Enable running as a standalone script
if (require.main === module) {
  dotenv = require('dotenv');
  dotenv.config({ path: process.env.ENV_FILE || '.env' });

  const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/pms_demo';
  mongoose.connect(mongoUri)
    .then(async () => {
      console.log(`Connected to MongoDB at ${mongoUri} for standalone seeding.`);
      await seedDemoDatabase();
      mongoose.disconnect();
      process.exit(0);
    })
    .catch(err => {
      console.error('Connection failed:', err);
      process.exit(1);
    });
}

module.exports = seedDemoDatabase;
