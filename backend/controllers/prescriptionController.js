const Prescription = require('../models/Prescription');
const Medicine = require('../models/Medicine');
const Invoice = require('../models/Invoice');

// @desc    Create new prescription
// @route   POST /api/prescriptions
const createPrescription = async (req, res) => {
  try {
    const prescription = await Prescription.create(req.body);
    res.status(201).json(prescription);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get all prescriptions (Queue)
// @route   GET /api/prescriptions
const getPrescriptions = async (req, res) => {
  try {
    const { status, patientId } = req.query;
    let query = {};

    if (status) query.orderStatus = status;
    if (patientId) query.patient = patientId;

    const prescriptions = await Prescription.find(query)
      .populate('patient', 'firstName lastName phone')
      .sort({ createdAt: -1 });
    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Dispense medicine and update stock/billing
// @route   PATCH /api/prescriptions/:id/dispense
const dispenseMedicine = async (req, res) => {
  try {
    const { itemId } = req.body;
    const prescription = await Prescription.findById(req.params.id);
    
    if (!prescription) {
      return res.status(404).json({ message: 'Prescription not found' });
    }

    const item = prescription.medicines.id(itemId);
    if (!item) {
      return res.status(404).json({ message: 'Medicine item not found in prescription' });
    }

    if (item.status === 'Dispensed') {
      return res.status(400).json({ message: 'Item already dispensed' });
    }

    // 1. Update Medicine Stock if linked
    if (item.medicineId) {
      const medicine = await Medicine.findById(item.medicineId);
      if (medicine) {
        if (medicine.stock <= 0) {
          return res.status(400).json({ message: `Insufficient stock for ${medicine.name}` });
        }
        medicine.stock -= 1;
        await medicine.save();
        item.price = medicine.unitPrice;
      }
    }

    // 2. Mark as dispensed
    item.status = 'Dispensed';
    
    // 3. Billing Integration: Add to Invoice
    let invoice = await Invoice.findOne({ patient: prescription.patient, status: 'Pending' });
    
    const invoiceItem = {
      description: `Medicine: ${item.name} (${item.dosage})`,
      type: 'Product',
      quantity: 1,
      unitPrice: item.price || 0,
      total: item.price || 0
    };

    if (invoice) {
      invoice.items.push(invoiceItem);
      invoice.subtotal += invoiceItem.total;
      invoice.totalAmount = invoice.subtotal - (invoice.discount || 0) + (invoice.tax || 0);
      await invoice.save();
    } else {
      const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
      const randomStr = Math.floor(1000 + Math.random() * 9000);
      const invoiceNumber = `INV-${dateStr}-${randomStr}`;
      
      invoice = await Invoice.create({
        patient: prescription.patient,
        invoiceNumber,
        items: [invoiceItem],
        subtotal: invoiceItem.total,
        totalAmount: invoiceItem.total
      });
    }

    await prescription.save();
    res.json({ prescription, invoice });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update order/delivery status
// @route   PATCH /api/prescriptions/:id/status
const updatePrescriptionStatus = async (req, res) => {
  try {
    const { orderStatus, deliveryMethod, deliveryStatus } = req.body;
    const prescription = await Prescription.findById(req.params.id);
    
    if (prescription) {
      if (orderStatus) prescription.orderStatus = orderStatus;
      if (deliveryMethod) prescription.deliveryMethod = deliveryMethod;
      if (deliveryStatus) prescription.deliveryStatus = deliveryStatus;
      
      await prescription.save();
      res.json(prescription);
    } else {
      res.status(404).json({ message: 'Prescription not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  createPrescription,
  getPrescriptions,
  dispenseMedicine,
  updatePrescriptionStatus
};
