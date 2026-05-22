// services/userService.js
const userModel = require('../models/userModel');

const getUserProfile = async (id) => {
  const user = await userModel.findById(id);

  if (!user) throw new Error('Usuario no encontrado');

  return user;
};

const updateUserProfile = async (id, data) => {
  const user = await userModel.updateProfile(id, data);

  if (!user) throw new Error('Usuario no encontrado');

  return user;
};

const deleteUserAccount = async (id) => {
  const deleted = await userModel.deleteUser(id);

  if (!deleted) throw new Error('Usuario no encontrado');

  return deleted;
};

module.exports = { getUserProfile, updateUserProfile, deleteUserAccount };
