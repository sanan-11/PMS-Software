const Patient = require('../models/Patient');
const Appointment = require('../models/Appointment');
const Invoice = require('../models/Invoice');
const Medicine = require('../models/Medicine');

// @desc    Get aggregate stats for dashboard
// @route   GET /api/dashboard/stats
// @access  Private
const getDashboardStats = async (req, res) => {
  try {
    let query = {};

    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    // Execute queries in parallel using Promise.all and apply .lean() for faster performance
    const [
      totalPatients,
      todayAppointments,
      invoices,
      lowStockItems,
      recentPatients,
      upcomingAppointments
    ] = await Promise.all([
      Patient.countDocuments(query),
      Appointment.countDocuments({
        ...query,
        date: { $gte: startOfDay, $lte: endOfDay }
      }),
      Invoice.find({
        ...query,
        date: { $gte: startOfMonth }
      }).lean(),
      Medicine.countDocuments({
        $expr: { $lte: ["$stock", "$minStockLevel"] }
      }),
      Patient.find(query)
        .sort({ createdAt: -1 })
        .limit(5)
        .select('firstName lastName createdAt')
        .lean(),
      Appointment.find({
        ...query,
        date: { $gte: startOfDay }
      })
        .sort({ date: 1, time: 1 })
        .limit(5)
        .populate('patient', 'firstName lastName')
        .lean()
    ]);
    
    const monthlyRevenue = invoices.reduce((acc, inv) => acc + inv.amountPaid, 0);

    res.status(200).json({
      totalPatients,
      todayAppointments,
      monthlyRevenue,
      lowStockItems,
      recentPatients,
      upcomingAppointments
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getDashboardStats
};
