const { pool } = require('./db');

const initUserTable = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        nombre VARCHAR(255) NOT NULL,
        apellido VARCHAR(255) NOT NULL,
        nombre_usuario VARCHAR(255) UNIQUE,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255),
        cedula VARCHAR(255),
        celular VARCHAR(255),
        google_id VARCHAR(255) UNIQUE,
        photo_url TEXT,
        fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await pool.query(`ALTER TABLE users ALTER COLUMN password DROP NOT NULL;`);
    await pool.query(`ALTER TABLE users ALTER COLUMN cedula DROP NOT NULL;`);
    await pool.query(`ALTER TABLE users ALTER COLUMN celular DROP NOT NULL;`);
    await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS google_id VARCHAR(255) UNIQUE;`);
    await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS photo_url TEXT;`);

    console.log("Tabla 'user' lista");
  } catch (err) {
    console.error("Error creando tabla 'users':", err);
  }
};


const initPickupsTable = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS pickups (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        device_type VARCHAR(100),
        subcategory VARCHAR(150),
        brand VARCHAR(150),
        estimated_weight VARCHAR(50),
        age VARCHAR(50),
        condition VARCHAR(50),
        integrity VARCHAR(50),
        has_screen BOOLEAN,
        is_screen_broken BOOLEAN,
        dynamic_extra VARCHAR(150),
        address TEXT,
        pickup_date DATE,
        story TEXT,
        photo_path TEXT,
        status VARCHAR(50) DEFAULT 'En proceso',
        source VARCHAR(50),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    console.log("Tabla 'pickups' lista");
  } catch (err) {
    console.error("Error creando tabla 'pickups':", err);
  }
};

module.exports = {
  initContactTable,
  initUserTable,
  initPickupsTable
};