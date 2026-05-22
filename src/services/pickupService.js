// services/pickupService.js
const pickupModel = require('../models/pickupModel');

const createUserPickup = async (userId, data) => {
  return await pickupModel.createPickup(userId, data);
};

const getUserPickups = async (userId) => {
  return await pickupModel.findByUserId(userId);
};

module.exports = { createUserPickup, getUserPickups };
