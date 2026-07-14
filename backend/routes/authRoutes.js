const express = require('express');
const router = express.Router();
const { registerUser, loginUser, updatePassword, googleLogin, forgotPassword, resetPassword } = require('../controllers/authController');
const { protect, admin } = require('../middleware/authMiddleware');
const rateLimit = require('express-rate-limit');

// Rate limiting for login (skipped in demo mode or for demo account)
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 requests per windowMs
  message: 'Too many login attempts, please try again after 15 minutes',
  skip: (req) => {
    return process.env.IS_DEMO === 'true' || (req.body && req.body.email === 'demo@clinic.com');
  }
});

router.post('/register', protect, admin, registerUser); // Only Admin can register
router.post('/login', loginLimiter, loginUser);
router.post('/google', googleLogin);
router.post('/forgotpassword', forgotPassword);
router.put('/resetpassword/:resettoken', resetPassword);
router.route('/profile').put(protect, updatePassword);

module.exports = router;
