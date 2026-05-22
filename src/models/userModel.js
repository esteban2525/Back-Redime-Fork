// models/userModel.js
const {pool} = require('../config/db');

const nullIfEmpty = (value) => {
  if (value === undefined || value === null) return null;
  const trimmed = String(value).trim();
  return trimmed === '' ? null : trimmed;
};

const findByEmail = async (email) => {
  const result = await pool.query(
    'SELECT * FROM users WHERE email = $1',
    [email]
  );
  return result.rows[0];
};

const findById = async (id) => {
  const result = await pool.query(
    `SELECT id, nombre, apellido, nombre_usuario, email, celular, cedula, fecha_creacion
     FROM users WHERE id = $1`,
    [id]
  );
  return result.rows[0];
};

const createUser = async (user) => {
  const result = await pool.query(
     `INSERT INTO users
    (email, password, nombre, apellido, cedula, celular, nombre_usuario, fecha_creacion)
    VALUES ($1,$2,$3,$4,$5,$6,$7,NOW())
    RETURNING id, email, nombre, apellido, nombre_usuario`,
    [
      user.email,
      user.password,
      user.nombre,
      user.apellido,
      user.cedula,
      user.celular,
      nullIfEmpty(user.nombre_usuario)
    ]
  );
  return result.rows[0];
};

const findByGoogleId = async (googleId) => {
  const result = await pool.query(
    'SELECT * FROM users WHERE google_id = $1',
    [googleId]
  );
  return result.rows[0];
};

const createGoogleUser = async (user) => {
  const result = await pool.query(
    `INSERT INTO users
    (email, nombre, apellido, google_id, photo_url, fecha_creacion)
    VALUES ($1,$2,$3,$4,$5,NOW())
    RETURNING id, email, nombre, apellido, nombre_usuario`,
    [
      user.email,
      user.nombre,
      user.apellido,
      user.google_id,
      user.photo_url
    ]
  );
  return result.rows[0];
};

const linkGoogleAccount = async (id, googleId, photoUrl) => {
  const result = await pool.query(
    `UPDATE users SET google_id = $1, photo_url = COALESCE(photo_url, $2) WHERE id = $3
     RETURNING id, email, nombre, apellido, nombre_usuario`,
    [googleId, photoUrl, id]
  );
  return result.rows[0];
};

const updateProfile = async (id, data) => {
  const result = await pool.query(
    `UPDATE users SET nombre=$1, apellido=$2, celular=$3, cedula=$4, nombre_usuario=$5, email=$6 WHERE id=$7 RETURNING id, nombre, apellido, nombre_usuario, email, celular, cedula`,
    [
      data.nombre,
      data.apellido,
      data.celular,
      data.cedula,
      nullIfEmpty(data.nombre_usuario),
      data.email,
      id
    ]
  );
  return result.rows[0];
};

const deleteUser = async (id) => {
  const result = await pool.query(
    'DELETE FROM users WHERE id = $1 RETURNING id',
    [id]
  );
  return result.rows[0];
};

module.exports = { findByEmail, findById, createUser, updateProfile, deleteUser, findByGoogleId, createGoogleUser, linkGoogleAccount };