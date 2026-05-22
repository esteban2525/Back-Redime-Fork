// controllers/pickupController.js
const pickupService = require('../services/pickupService');

const createPickup = async (req, res) => {
  try {
    const data = req.body || {};

    const pickup = await pickupService.createUserPickup(req.userId, data);

    res.status(201).json({
      success: true,
      message: 'Pickup creado correctamente',
      data: pickup
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const getMyPickups = async (req, res) => {
  try {
    const pickups = await pickupService.getUserPickups(req.userId);

    res.json({
      success: true,
      message: 'Pickups del usuario',
      data: pickups
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { createPickup, getMyPickups };
