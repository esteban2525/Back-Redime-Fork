// services/authService.js
const userModel = require('../models/userModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const signToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET_KEY, { expiresIn: '1h' });

const register = async (userData) => {
  const hashed = await bcrypt.hash(userData.password, 10);
  return await userModel.createUser({ ...userData, password: hashed } );
};

const login = async (email, password) => {
  const user = await userModel.findByEmail(email);

  if (!user) throw new Error('Usuario no existe');
  if (!user.password) throw new Error('Esta cuenta se creó con Google. Inicia sesión con Google.');

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) throw new Error('Contraseña incorrecta');

  return { token: signToken(user.id), user: { id: user.id, email: user.email, nombre_usuario: user.nombre_usuario } };
};

const loginWithGoogle = async (idToken) => {
  if (!idToken) throw new Error('idToken requerido');

  let ticket;
  try {
    ticket = await googleClient.verifyIdToken({
      idToken,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
  } catch (err) {
    throw new Error('Token de Google inválido');
  }

  const payload = ticket.getPayload();

  if (!payload || !payload.email) throw new Error('Token de Google sin email');
  if (payload.email_verified === false) throw new Error('Email de Google no verificado');

  const googleId = payload.sub;
  const email = payload.email;
  const nombre = payload.given_name || '';
  const apellido = payload.family_name || '';
  const photoUrl = payload.picture || null;

  let user = await userModel.findByGoogleId(googleId);

  if (!user) {
    const existing = await userModel.findByEmail(email);
    if (existing) {
      user = await userModel.linkGoogleAccount(existing.id, googleId, photoUrl);
    } else {
      user = await userModel.createGoogleUser({
        email,
        nombre,
        apellido,
        google_id: googleId,
        photo_url: photoUrl,
      });
    }
  }

  return { token: signToken(user.id), user: { id: user.id, email: user.email, nombre_usuario: user.nombre_usuario } };
};

module.exports = { register, login, loginWithGoogle };