const Invoice = require('../models/Invoice');
const mongoose = require('mongoose');

// @desc    Create a new invoice
// @route   POST /api/invoices
// @access  Private
const createInvoice = async (req, res) => {
  try {
    // Generate a simple invoice number (e.g. INV-20260425-XXXX)
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const randomStr = Math.floor(1000 + Math.random() * 9000);
    const invoiceNumber = `INV-${dateStr}-${randomStr}`;

    const invoiceData = {
      ...req.body,
      invoiceNumber
    };

    const invoice = await Invoice.create(invoiceData);
    res.status(201).json(invoice);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get all invoices (with optional filters)
// @route   GET /api/invoices
// @access  Private
const getInvoices = async (req, res) => {
  try {
    const { status, patientId } = req.query;
    let query = {};
    
    if (status) query.status = status;
    if (patientId) query.patient = patientId;

    const invoices = await Invoice.find(query)
      .populate('patient', 'firstName lastName phone')
      .sort({ createdAt: -1 });
      
    res.status(200).json(invoices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single invoice by ID
// @route   GET /api/invoices/:id
// @access  Private
const getInvoiceById = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id)
      .populate('patient', 'firstName lastName address phone email');
      
    if (invoice) {
      res.status(200).json(invoice);
    } else {
      res.status(404).json({ message: 'Invoice not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update invoice payment status
// @route   PUT /api/invoices/:id/pay
// @access  Private
const recordPayment = async (req, res) => {
  try {
    const { amountPaid, paymentMethod } = req.body;
    
    const invoice = await Invoice.findById(req.params.id);
    if (!invoice) {
      return res.status(404).json({ message: 'Invoice not found' });
    }

    invoice.amountPaid += Number(amountPaid);
    invoice.paymentMethod = paymentMethod;
    
    // Status is updated automatically by pre-save hook
    await invoice.save();

    res.status(200).json(invoice);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get sales report for a period (daily, weekly, monthly)
// @route   GET /api/invoices/sales-report?period=daily|weekly|monthly
// @access  Private (Admin, Doctor, Receptionist)
const getSalesReport = async (req, res) => {
  try {
    const { period = 'monthly', month, year } = req.query;
    
    const now = new Date();
    let startDate;
    let endDate = new Date(now);

    if (period === 'daily') {
      startDate = new Date(now);
      startDate.setHours(0, 0, 0, 0);
    } else if (period === 'weekly') {
      startDate = new Date(now);
      const day = startDate.getDay(); // 0=Sun
      startDate.setDate(startDate.getDate() - day);
      startDate.setHours(0, 0, 0, 0);
    } else {
      // monthly
      let targetYear = year ? parseInt(year) : now.getFullYear();
      let targetMonth = month ? parseInt(month) : now.getMonth();
      
      startDate = new Date(targetYear, targetMonth, 1, 0, 0, 0, 0);
      
      // If a specific month is provided and it's not the current month, 
      // set endDate to the end of that month.
      if (month !== undefined || year !== undefined) {
        endDate = new Date(targetYear, targetMonth + 1, 0, 23, 59, 59, 999);
      }
    }

    let query = {};
    query.date = { $gte: startDate, $lte: endDate };

    const invoices = await Invoice.find(query).populate('patient', 'firstName lastName phone');

    const totalInvoices = invoices.length;
    const totalRevenue = invoices.reduce((acc, inv) => acc + inv.amountPaid, 0);
    const totalPending = invoices.reduce((acc, inv) => acc + Math.max(0, inv.totalAmount - inv.amountPaid), 0);
    const totalBilled = invoices.reduce((acc, inv) => acc + inv.totalAmount, 0);
    const paidCount = invoices.filter(i => i.status === 'Paid').length;
    const pendingCount = invoices.filter(i => i.status === 'Pending').length;
    const partialCount = invoices.filter(i => i.status === 'Partial').length;

    // Group by payment method
    const byPaymentMethod = {};
    invoices.forEach(inv => {
      const method = inv.paymentMethod || 'None';
      if (!byPaymentMethod[method]) byPaymentMethod[method] = { count: 0, amount: 0 };
      byPaymentMethod[method].count += 1;
      byPaymentMethod[method].amount += inv.amountPaid;
    });

    res.status(200).json({
      period,
      startDate,
      endDate,
      totalInvoices,
      totalRevenue,
      totalPending,
      totalBilled,
      paidCount,
      pendingCount,
      partialCount,
      byPaymentMethod,
      invoices
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createInvoice,
  getInvoices,
  getInvoiceById,
  recordPayment,
  getSalesReport
};
