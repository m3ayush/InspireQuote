import mysql from 'mysql2/promise';
import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

// MySQL Configuration
export const mysqlPool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'inspirequote',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// PostgreSQL Configuration
export const pgPool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'inspirequote',
  port: process.env.DB_PORT || 5432,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

// Export the appropriate pool based on DB_TYPE
const dbType = process.env.DB_TYPE || 'mysql';
export const db = dbType === 'postgres' ? pgPool : mysqlPool;
export const isPostgres = dbType === 'postgres';
