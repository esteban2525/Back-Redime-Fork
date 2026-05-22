// models/pickupModel.js
const { pool } = require('../config/db');

const nullIfEmpty = (value) => {
  if (value === undefined || value === null) return null;
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number') return value;
  const trimmed = String(value).trim();
  return trimmed === '' ? null : trimmed;
};

const createPickup = async (userId, data) => {
  const result = await pool.query(
    `INSERT INTO pickups (
       user_id, device_type, subcategory, brand, estimated_weight, age,
       condition, integrity, has_screen, is_screen_broken, dynamic_extra,
       address, pickup_date, story, photo_path, status, source
     ) VALUES (
       $1, $2, $3, $4, $5, $6,
       $7, $8, $9, $10, $11,
       $12, $13, $14, $15, COALESCE($16, 'En proceso'), $17
     )
     RETURNING id, user_id, device_type, subcategory, brand, estimated_weight,
               age, condition, integrity, has_screen, is_screen_broken,
               dynamic_extra, address, pickup_date, story, photo_path,
               status, source, created_at`,
    [
      userId,
      nullIfEmpty(data.device_type),
      nullIfEmpty(data.subcategory),
      nullIfEmpty(data.brand),
      nullIfEmpty(data.estimated_weight),
      nullIfEmpty(data.age),
      nullIfEmpty(data.condition),
      nullIfEmpty(data.integrity),
      data.has_screen ?? null,
      data.is_screen_broken ?? null,
      nullIfEmpty(data.dynamic_extra),
      nullIfEmpty(data.address),
      nullIfEmpty(data.pickup_date),
      nullIfEmpty(data.story),
      nullIfEmpty(data.photo_path),
      nullIfEmpty(data.status),
      nullIfEmpty(data.source)
    ]
  );
  return result.rows[0];
};

const findByUserId = async (userId) => {
  const result = await pool.query(
    `SELECT id, user_id, device_type, subcategory, brand, estimated_weight,
            age, condition, integrity, has_screen, is_screen_broken,
            dynamic_extra, address, pickup_date, story, photo_path,
            status, source, created_at
     FROM pickups
     WHERE user_id = $1
     ORDER BY created_at DESC`,
    [userId]
  );
  return result.rows;
};

module.exports = { createPickup, findByUserId };
