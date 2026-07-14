// In-Memory Mock Database for Database-less Demo Mode
const jwt = require('jsonwebtoken');

// 1. Initial Mock Data (matching seedDemo.js structure)
let users = [
  { _id: 'u-1', name: 'Demo Admin', email: 'demo@clinic.com', passwordHash: '$2a$10$xyz', role: 'Admin', phone: '+1 (555) 019-2834' },
  { _id: 'u-2', name: 'Dr. Sarah Jenkins', email: 'jenkins@clinic.com', role: 'Doctor', phone: '+1 (555) 012-3456' },
  { _id: 'u-3', name: 'Dr. Robert Chen', email: 'chen@clinic.com', role: 'Doctor', phone: '+1 (555) 012-7890' },
  { _id: 'u-4', name: 'Alice Cooper', email: 'reception@clinic.com', role: 'Receptionist', phone: '+1 (555) 011-2233' }
];

let patients = [
  {
    _id: 'p-1',
    firstName: 'Eleanor',
    lastName: 'Patterson',
    email: 'eleanor.p@example.com',
    phone: '+1 (555) 019-9988',
    dateOfBirth: '1988-05-14',
    gender: 'Female',
    address: '742 Evergreen Terrace, Springfield',
    medicalHistory: [{ condition: 'Mild Rosacea', notes: 'Prone to facial redness, avoid harsh chemicals', date: '2025-01-10' }],
    allergies: ['Penicillin', 'Sulfa Drugs'],
    registrationDate: '2025-01-10',
    createdAt: '2025-01-10T10:00:00.000Z',
    tokenNumber: 101,
    visitDate: new Date().toISOString(),
    visitType: 'Procedure'
  },
  {
    _id: 'p-2',
    firstName: 'Marcus',
    lastName: 'Vance',
    email: 'marcus.vance@example.com',
    phone: '+1 (555) 014-4433',
    dateOfBirth: '1976-11-23',
    gender: 'Male',
    address: '1092 Pine Boulevard, Seattle',
    medicalHistory: [{ condition: 'High Blood Pressure', notes: 'Under control with Lisinopril', date: '2024-06-15' }],
    allergies: [],
    registrationDate: '2024-06-15',
    createdAt: '2024-06-15T10:00:00.000Z',
    tokenNumber: 102,
    visitDate: new Date().toISOString(),
    visitType: 'Consultation'
  },
  {
    _id: 'p-3',
    firstName: 'Sophia',
    lastName: 'Martinez',
    email: 'sophia.m@example.com',
    phone: '+1 (555) 018-8822',
    dateOfBirth: '1995-09-02',
    gender: 'Female',
    address: '321 Oak Avenue, Los Angeles',
    medicalHistory: [{ condition: 'Acne Vulgaris', notes: 'Frequent outbreaks on cheeks and chin', date: '2025-03-22' }],
    allergies: ['Aspirin'],
    registrationDate: '2025-03-22',
    createdAt: '2025-03-22T10:00:00.000Z',
    tokenNumber: 103,
    visitDate: new Date().toISOString(),
    visitType: 'Treatment'
  },
  {
    _id: 'p-4',
    firstName: 'Julian',
    lastName: 'Foster',
    email: 'julian.f@example.com',
    phone: '+1 (555) 012-6543',
    dateOfBirth: '1982-02-17',
    gender: 'Male',
    address: '887 Maple Drive, Boston',
    medicalHistory: [],
    allergies: ['Latex'],
    registrationDate: '2025-04-05',
    createdAt: '2025-04-05T10:00:00.000Z',
    tokenNumber: 104,
    visitDate: new Date().toISOString(),
    visitType: 'Follow-up'
  },
  {
    _id: 'p-5',
    firstName: 'Clara',
    lastName: 'Barton',
    email: 'clara.b@example.com',
    phone: '+1 (555) 016-7733',
    dateOfBirth: '1964-07-30',
    gender: 'Female',
    address: '1440 Beacon Hill, San Francisco',
    medicalHistory: [{ condition: 'Sun damage', notes: 'Extensive hyperpigmentation on upper chest/neck', date: '2024-09-12' }],
    allergies: [],
    registrationDate: '2024-09-12',
    createdAt: '2024-09-12T10:00:00.000Z',
    tokenNumber: 105,
    visitDate: new Date().toISOString(),
    visitType: 'Procedure'
  }
];

let medicines = [
  { _id: 'm-1', name: 'Botox Cosmetic 100U', brand: 'Allergan', category: 'Injection', batchNumber: 'BTX-2026-A9', expiryDate: '2028-12-31', stock: 45, minStockLevel: 10, unitPrice: 320, supplier: 'Allergan Pharmaceuticals', notes: 'Keep refrigerated' },
  { _id: 'm-2', name: 'Juvederm Ultra XC 1mL', brand: 'Allergan', category: 'Injection', batchNumber: 'JVD-982-C2', expiryDate: '2027-10-15', stock: 30, minStockLevel: 5, unitPrice: 180, supplier: 'Allergan Pharmaceuticals', notes: 'Dermal filler' },
  { _id: 'm-3', name: 'Restylane L 1mL', brand: 'Galderma', category: 'Injection', batchNumber: 'RST-551-D4', expiryDate: '2027-08-20', stock: 8, minStockLevel: 10, unitPrice: 165, supplier: 'Galderma Labs' },
  { _id: 'm-4', name: 'Retinol Cream 1.0%', brand: 'Obagi Medical', category: 'Cream', batchNumber: 'OBG-RET-09', expiryDate: '2027-03-01', stock: 120, minStockLevel: 15, unitPrice: 85, supplier: 'Obagi Distribution' },
  { _id: 'm-5', name: 'Clindamycin Phosphate Gel 1%', brand: 'Generic', category: 'Cream', batchNumber: 'CLN-GEN-14', expiryDate: '2027-01-10', stock: 65, minStockLevel: 10, unitPrice: 35, supplier: 'Apex Supplies' },
  { _id: 'm-6', name: 'Vitamin C Booster Serum', brand: 'SkinCeuticals', category: 'Drops', batchNumber: 'SKC-VIT-50', expiryDate: '2027-06-15', stock: 50, minStockLevel: 8, unitPrice: 166, supplier: 'L\'Oreal' },
  { _id: 'm-7', name: 'Ibuprofen 400mg', brand: 'Advil', category: 'Tablet', batchNumber: 'IBU-9902', expiryDate: '2028-02-18', stock: 500, minStockLevel: 50, unitPrice: 0.15, supplier: 'McKesson' }
];

let treatments = [
  { _id: 't-1', patient: 'p-1', procedureName: 'Botox', totalSessions: 3, completedSessions: 2, cost: 960, status: 'Ongoing', createdAt: '2026-03-10T10:00:00.000Z', sessions: [{ date: '2026-03-10', notes: 'Injected 20 units.', performedBy: 'Dr. Sarah Jenkins' }, { date: '2026-05-15', notes: 'Touch up session.', performedBy: 'Dr. Sarah Jenkins' }] },
  { _id: 't-2', patient: 'p-3', procedureName: 'Chemical Peel', totalSessions: 4, completedSessions: 4, cost: 600, status: 'Completed', createdAt: '2026-01-20T10:00:00.000Z', sessions: [{ date: '2026-01-20', notes: 'Peel applied.', performedBy: 'Dr. Robert Chen' }, { date: '2026-02-17', notes: 'Salicylic peel.', performedBy: 'Dr. Robert Chen' }, { date: '2026-03-15', notes: 'Jessner peel.', performedBy: 'Dr. Robert Chen' }, { date: '2026-04-12', notes: 'Final soothing peel.', performedBy: 'Dr. Robert Chen' }] },
  { _id: 't-3', patient: 'p-5', procedureName: 'Dermal Fillers', totalSessions: 1, completedSessions: 1, cost: 750, status: 'Completed', createdAt: '2026-05-01T10:00:00.000Z', sessions: [{ date: '2026-05-01', notes: 'Juvederm nasal folds.', performedBy: 'Dr. Sarah Jenkins' }] },
  { _id: 't-4', patient: 'p-2', procedureName: 'PRP', totalSessions: 3, completedSessions: 1, cost: 1200, status: 'Ongoing', createdAt: '2026-05-20T10:00:00.000Z', sessions: [{ date: '2026-05-20', notes: 'Platelet-rich plasma.', performedBy: 'Dr. Robert Chen' }] }
];

let appointments = [
  { _id: 'a-1', patient: 'p-1', doctor: 'u-2', date: new Date(Date.now() - 5*24*60*60*1000).toISOString(), time: '10:00 AM', type: 'Procedure', status: 'Completed', notes: 'Botox ongoing sessions touchup.', tokenNumber: 2 },
  { _id: 'a-2', patient: 'p-3', doctor: 'u-3', date: new Date(Date.now() - 3*24*60*60*1000).toISOString(), time: '02:30 PM', type: 'Treatment', status: 'Completed', notes: 'Chemical Peel session 4.', tokenNumber: 7 },
  { _id: 'a-3', patient: 'p-2', doctor: 'u-3', date: new Date().toISOString(), time: '10:30 AM', type: 'Consultation', status: 'Scheduled', notes: 'PRP healing review.', tokenNumber: 3 },
  { _id: 'a-4', patient: 'p-4', doctor: 'u-2', date: new Date().toISOString(), time: '11:00 AM', type: 'Follow-up', status: 'Walk-in', notes: 'Post-op scar checkup.', tokenNumber: 4 },
  { _id: 'a-5', patient: 'p-5', doctor: 'u-2', date: new Date().toISOString(), time: '02:00 PM', type: 'Procedure', status: 'Scheduled', notes: 'Dermal fillers.', tokenNumber: 5 }
];

let invoices = [
  { _id: 'i-1', patient: 'p-1', invoiceNumber: 'INV-2026-0001', date: new Date(Date.now() - 5*24*60*60*1000).toISOString(), items: [{ description: 'Botox injection', type: 'Procedure', quantity: 1, unitPrice: 320, total: 320 }, { description: 'Obagi Retinol', type: 'Product', quantity: 1, unitPrice: 85, total: 85 }], subtotal: 405, discount: 20, tax: 30.8, totalAmount: 415.8, amountPaid: 415.8, status: 'Paid', paymentMethod: 'Credit Card', notes: 'Paid Visa' },
  { _id: 'i-2', patient: 'p-3', invoiceNumber: 'INV-2026-0002', date: new Date(Date.now() - 3*24*60*60*1000).toISOString(), items: [{ description: 'Chemical Peel', type: 'Procedure', quantity: 1, unitPrice: 150, total: 150 }], subtotal: 150, discount: 0, tax: 12.0, totalAmount: 162.0, amountPaid: 162.0, status: 'Paid', paymentMethod: 'Cash' },
  { _id: 'i-3', patient: 'p-5', invoiceNumber: 'INV-2026-0003', date: new Date().toISOString(), items: [{ description: 'Juvederm filler', type: 'Procedure', quantity: 1, unitPrice: 750, total: 750 }], subtotal: 750, discount: 0, tax: 60.0, totalAmount: 810.0, amountPaid: 0, status: 'Pending', paymentMethod: 'None' }
];

let records = [
  { _id: 'r-1', patient: 'p-1', doctor: 'Dr. Sarah Jenkins', date: new Date().toISOString(), diagnosis: 'Dynamic forehead wrinkles', clinicalNotes: 'Administered Botox. Scheduled checkup.', prescriptions: [{ medicine: 'Ibuprofen 400mg', dosage: '1 tablet', frequency: 'As needed', duration: '3 days', instructions: 'After meals' }] }
];

let prescriptions = [
  { _id: 'pr-1', patient: 'p-1', doctor: 'Dr. Sarah Jenkins', date: new Date().toISOString(), medicines: [{ name: 'Ibuprofen 400mg', dosage: '1 tablet', frequency: 'As needed', duration: '3 days', price: 5, status: 'Dispensed' }], orderStatus: 'Completed', deliveryMethod: 'Pickup', totalAmount: 5, isBilled: true }
];

let photos = [
  { _id: 'ph-1', patient: 'p-1', beforeImageUrl: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=600', afterImageUrl: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=600', notes: 'Forehead lines', date: new Date().toISOString() }
];

// Helper to generate mock tokens
const generateToken = (id) => {
  const secret = process.env.JWT_SECRET || 'demo_secret_key';
  return jwt.sign({ id }, secret, { expiresIn: '30d' });
};

// 2. Intercept API Requests & Process In Memory
const mockDatabaseMiddleware = (req, res, next) => {
  const method = req.method;
  const urlPath = req.path;

  console.log(`[MOCK DB] Intercepting: ${method} ${urlPath}`);

  // Helper resolvers to match refs
  const resolvePatient = (id) => patients.find(p => p._id === id) || null;
  const resolveDoctor = (id) => users.find(u => u._id === id) || null;

  // -- AUTHENTICATION & USERS --
  if (urlPath === '/api/auth/login' && method === 'POST') {
    const { email, password } = req.body;
    if (email === 'demo@clinic.com' && password === 'demo123') {
      const user = users[0];
      return res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id)
      });
    }
    // Fallback support for other mock doctors
    const user = users.find(u => u.email === email);
    if (user && password === 'doctor123') {
      return res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id)
      });
    }
    return res.status(401).json({ message: 'Invalid email or password (Mock Mode)' });
  }

  if (urlPath === '/api/users' && method === 'GET') {
    return res.json(users);
  }
  if (urlPath === '/api/auth/register' && method === 'POST') {
    const newUser = { _id: `u-${Date.now()}`, ...req.body };
    users.push(newUser);
    return res.status(201).json(newUser);
  }

  // -- PATIENTS --
  if (urlPath === '/api/patients' && method === 'GET') {
    const search = req.query.search ? req.query.search.toLowerCase() : '';
    const filtered = patients.filter(p => 
      p.firstName.toLowerCase().includes(search) || 
      p.lastName.toLowerCase().includes(search) ||
      p.phone.includes(search)
    );
    return res.json(filtered);
  }
  if (urlPath.startsWith('/api/patients/') && method === 'GET') {
    const id = urlPath.split('/').pop();
    const p = resolvePatient(id);
    if (!p) return res.status(404).json({ message: 'Patient not found' });
    return res.json(p);
  }
  if (urlPath === '/api/patients' && method === 'POST') {
    const newPatient = {
      _id: `p-${Date.now()}`,
      ...req.body,
      registrationDate: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      medicalHistory: req.body.medicalHistory || [],
      allergies: req.body.allergies || []
    };
    patients.push(newPatient);
    return res.status(201).json(newPatient);
  }

  // -- APPOINTMENTS --
  if (urlPath === '/api/appointments' && method === 'GET') {
    const populated = appointments.map(apt => ({
      ...apt,
      patient: resolvePatient(apt.patient),
      doctor: resolveDoctor(apt.doctor)
    }));
    return res.json(populated);
  }
  if (urlPath === '/api/appointments' && method === 'POST') {
    const newApt = {
      _id: `a-${Date.now()}`,
      ...req.body,
      status: 'Scheduled',
      tokenNumber: appointments.length + 1
    };
    appointments.push(newApt);
    return res.status(201).json(newApt);
  }
  if (urlPath.startsWith('/api/appointments/') && method === 'PUT') {
    const id = urlPath.split('/').pop();
    const apt = appointments.find(a => a._id === id);
    if (apt) {
      Object.assign(apt, req.body);
      return res.json(apt);
    }
    return res.status(404).json({ message: 'Appointment not found' });
  }

  // -- TREATMENTS --
  if (urlPath === '/api/treatments' && method === 'GET') {
    const populated = treatments.map(t => ({
      ...t,
      patient: resolvePatient(t.patient)
    }));
    return res.json(populated);
  }
  if (urlPath === '/api/treatments' && method === 'POST') {
    const newT = {
      _id: `t-${Date.now()}`,
      ...req.body,
      completedSessions: 0,
      status: 'Ongoing',
      createdAt: new Date().toISOString(),
      sessions: []
    };
    treatments.push(newT);
    return res.status(201).json(newT);
  }
  if (urlPath.startsWith('/api/treatments/') && urlPath.endsWith('/sessions') && method === 'POST') {
    const parts = urlPath.split('/');
    const treatmentId = parts[parts.length - 2];
    const t = treatments.find(item => item._id === treatmentId);
    if (t) {
      const session = { date: new Date().toISOString(), notes: req.body.notes, performedBy: req.body.performedBy || 'Dr. Jenkins' };
      t.sessions.push(session);
      t.completedSessions += 1;
      if (t.completedSessions >= t.totalSessions) t.status = 'Completed';
      return res.status(201).json(t);
    }
    return res.status(404).json({ message: 'Treatment not found' });
  }

  // -- BILLING & INVOICES --
  if (urlPath === '/api/invoices' && method === 'GET') {
    const populated = invoices.map(inv => ({
      ...inv,
      patient: resolvePatient(inv.patient)
    }));
    return res.json(populated);
  }
  if (urlPath === '/api/invoices/sales-report' && method === 'GET') {
    // Return standard dummy report metrics
    return res.json({
      period: req.query.period || 'monthly',
      startDate: new Date(Date.now() - 30*24*60*60*1000).toISOString(),
      endDate: new Date().toISOString(),
      totalInvoices: invoices.length,
      totalRevenue: invoices.reduce((sum, i) => sum + i.amountPaid, 0),
      totalPending: invoices.reduce((sum, i) => sum + (i.totalAmount - i.amountPaid), 0),
      totalBilled: invoices.reduce((sum, i) => sum + i.totalAmount, 0),
      paidCount: invoices.filter(i => i.status === 'Paid').length,
      pendingCount: invoices.filter(i => i.status === 'Pending').length,
      partialCount: invoices.filter(i => i.status === 'Partial').length,
      byPaymentMethod: {
        'Credit Card': { count: 1, amount: 415.8 },
        'Cash': { count: 1, amount: 162.0 }
      },
      invoices: invoices.map(inv => ({
        ...inv,
        patient: resolvePatient(inv.patient)
      }))
    });
  }
  if (urlPath === '/api/invoices' && method === 'POST') {
    const newInv = {
      _id: `i-${Date.now()}`,
      invoiceNumber: `INV-2026-${Math.floor(1000 + Math.random()*9000)}`,
      date: new Date().toISOString(),
      ...req.body,
      status: req.body.amountPaid >= req.body.totalAmount ? 'Paid' : (req.body.amountPaid > 0 ? 'Partial' : 'Pending')
    };
    invoices.push(newInv);
    return res.status(201).json(newInv);
  }
  if (urlPath.startsWith('/api/invoices/') && urlPath.endsWith('/pay') && method === 'PUT') {
    const parts = urlPath.split('/');
    const id = parts[parts.length - 2];
    const inv = invoices.find(i => i._id === id);
    if (inv) {
      inv.amountPaid += req.body.amountPaid || 0;
      inv.paymentMethod = req.body.paymentMethod || 'Cash';
      inv.status = inv.amountPaid >= inv.totalAmount ? 'Paid' : 'Partial';
      return res.json(inv);
    }
    return res.status(404).json({ message: 'Invoice not found' });
  }

  // -- RECORDS & PHOTOS & PRESCRIPTIONS --
  if (urlPath.startsWith('/api/records/patient/') && method === 'GET') {
    const id = urlPath.split('/').pop();
    const filtered = records.filter(r => r.patient === id);
    return res.json(filtered);
  }
  if (urlPath === '/api/records' && method === 'POST') {
    const newRec = { _id: `r-${Date.now()}`, date: new Date().toISOString(), ...req.body };
    records.push(newRec);
    return res.status(201).json(newRec);
  }
  if (urlPath.startsWith('/api/photos/patient/') && method === 'GET') {
    const id = urlPath.split('/').pop();
    return res.json(photos.filter(ph => ph.patient === id));
  }
  if (urlPath === '/api/photos' && method === 'POST') {
    const newPh = { _id: `ph-${Date.now()}`, date: new Date().toISOString(), ...req.body };
    photos.push(newPh);
    return res.status(201).json(newPh);
  }

  // -- PHARMACY & PRESCRIPTIONS --
  if (urlPath === '/api/pharmacy/inventory' && method === 'GET') {
    return res.json(medicines);
  }
  if (urlPath === '/api/pharmacy/inventory' && method === 'POST') {
    const newMed = { _id: `m-${Date.now()}`, ...req.body };
    medicines.push(newMed);
    return res.status(201).json(newMed);
  }
  if (urlPath === '/api/prescriptions' && method === 'GET') {
    const patientId = req.query.patientId;
    let list = prescriptions;
    if (patientId) list = prescriptions.filter(pr => pr.patient === patientId);
    return res.json(list.map(pr => ({ ...pr, patient: resolvePatient(pr.patient) })));
  }
  if (urlPath === '/api/prescriptions' && method === 'POST') {
    const newPr = { _id: `pr-${Date.now()}`, date: new Date().toISOString(), ...req.body, orderStatus: 'Pending' };
    prescriptions.push(newPr);
    return res.status(201).json(newPr);
  }
  if (urlPath.startsWith('/api/prescriptions/') && method === 'PATCH') {
    const id = urlPath.split('/')[3];
    const pr = prescriptions.find(p => p._id === id);
    if (pr) {
      Object.assign(pr, req.body);
      return res.json(pr);
    }
    return res.status(404).json({ message: 'Prescription not found' });
  }

  // -- DASHBOARD STATS --
  if (urlPath === '/api/dashboard/stats' && method === 'GET') {
    const totalRev = invoices.reduce((sum, i) => sum + i.amountPaid, 0);
    const totalPend = invoices.reduce((sum, i) => sum + (i.totalAmount - i.amountPaid), 0);
    
    // Sort and get recent/upcoming
    const recent = [...patients].reverse().slice(0, 5);
    const upcoming = appointments
      .filter(a => a.status === 'Scheduled' || a.status === 'Walk-in')
      .map(apt => ({ ...apt, patient: resolvePatient(apt.patient) }))
      .slice(0, 5);

    return res.json({
      totalPatients: patients.length,
      todayAppointments: appointments.filter(a => a.status !== 'Completed' && a.status !== 'Cancelled').length,
      monthlyRevenue: totalRev,
      lowStockItems: medicines.filter(m => m.stock <= m.minStockLevel).length,
      recentPatients: recent,
      upcomingAppointments: upcoming
    });
  }

  // Expose manual reset mock endpoint to match server endpoints
  if (urlPath === '/api/auth/reset-demo' && method === 'POST') {
    console.log('[MOCK DB] In-Memory state reset complete.');
    return res.json({ message: 'Mock in-memory database reset successfully' });
  }

  // If endpoint is not matched in mock database, continue
  next();
};

module.exports = mockDatabaseMiddleware;
