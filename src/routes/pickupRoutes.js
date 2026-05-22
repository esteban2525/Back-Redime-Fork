// routes/pickupRoutes.js
const express = require('express');
const router = express.Router();
const pickupController = require('../controllers/pickupController');
const authMiddleware = require('../middlewares/authMiddleware');

router.post('/', authMiddleware, pickupController.createPickup);
router.get('/me', authMiddleware, pickupController.getMyPickups);

module.exports = router;
