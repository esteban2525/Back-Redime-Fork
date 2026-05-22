// controllers/userController.js
const userService = require('../services/userService');
const authService = require('../services/authService');

const getProfile = async (req, res) => {
  try {
    const user = await userService.getUserProfile(req.userId);

    res.json({
      success: true,
      message: 'Perfil obtenido correctamente',
      data: user
    });

  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { nombre, apellido, celular, cedula, nombre_usuario, email } = req.body;

    const usuario = await userService.updateUserProfile(req.userId, {
      nombre,
      apellido,
      celular,
      cedula,
      nombre_usuario,
      email
    });

    res.json({
      success: true,
      message: 'Perfil actualizado correctamente',
      data: usuario
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const deleteAccount = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Debes proporcionar correo y contraseña'
      });
    }

    await authService.login(email, password);

    await userService.deleteUserAccount(req.userId);

    res.json({
      success: true,
      message: 'Cuenta eliminada correctamente'
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { getProfile, updateProfile, deleteAccount };
