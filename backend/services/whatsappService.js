const axios = require('axios');

// Meta Cloud API setup
const WHATSAPP_TOKEN = process.env.WHATSAPP_TOKEN;
const PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID;

const sendWhatsAppMessage = async (to, message) => {
  if (!WHATSAPP_TOKEN || !PHONE_NUMBER_ID) {
    console.warn('WhatsApp API credentials not configured. Skipping message sending.');
    return false;
  }

  try {
    const response = await axios({
      method: 'POST',
      url: `https://graph.facebook.com/v17.0/${PHONE_NUMBER_ID}/messages`,
      headers: {
        'Authorization': `Bearer ${WHATSAPP_TOKEN}`,
        'Content-Type': 'application/json',
      },
      data: {
        messaging_product: 'whatsapp',
        to: to,
        type: 'text',
        text: { body: message },
      },
    });
    console.log(`WhatsApp message sent to ${to}`);
    return response.data;
  } catch (error) {
    console.error('Failed to send WhatsApp message:', error?.response?.data || error.message);
    throw new Error('WhatsApp API error');
  }
};

const sendAppointmentConfirmation = async (patientName, patientPhone, date, time, status) => {
  const message = status === 'Walk-in' 
    ? `Hello ${patientName}, your appointment at Aura Clinic has been confirmed. You are currently in the queue. Thank you!`
    : `Hello ${patientName}, your appointment at Aura Clinic has been booked for ${date} at ${time}. We will send you a reminder closer to the time. Thank you!`;
  
  return await sendWhatsAppMessage(patientPhone, message);
};

const sendAppointmentReminder = async (patientName, patientPhone, date, time) => {
  const message = `Hello ${patientName}, this is a reminder from Aura Clinic for your appointment on ${date} at ${time}. We look forward to seeing you!`;
  return await sendWhatsAppMessage(patientPhone, message);
};

const sendDoctorNotification = async (doctorName, doctorPhone, patientName, date, time, type) => {
  const message = `Dr. ${doctorName}, a new ${type} appointment has been booked. Patient: ${patientName}. Scheduled for ${date} at ${time}.`;
  return await sendWhatsAppMessage(doctorPhone, message);
};

module.exports = {
  sendWhatsAppMessage,
  sendAppointmentConfirmation,
  sendAppointmentReminder,
  sendDoctorNotification
};
