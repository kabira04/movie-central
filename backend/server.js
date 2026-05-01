const express = require('express');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || 'root',
  port: process.env.DB_PORT || 3306
};

let db;

async function initDB() {
  try {
    const connection = await mysql.createConnection({
      ...dbConfig,
      database: undefined
    });
    await connection.query("CREATE DATABASE IF NOT EXISTS movie_central");
    await connection.end();
    db = await mysql.createConnection({
      ...dbConfig,
      database: 'movie_central'
    });
    await db.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log(' MySQL connected and users table ready');

  } catch (err) {
    console.error('DB init failed:', err);
    process.exit(1);
  }
}

(async () => {
  await initDB();
  app.listen(PORT, () => console.log(` Server on port ${PORT}`));
})();

app.post('/api/auth/register', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ msg: 'Email and password required' });

  try {
    const hashedPw = await bcrypt.hash(password, 10);
    await db.execute('INSERT INTO users (email, password) VALUES (?, ?)', [email, hashedPw]);
    const token = jwt.sign({ email }, process.env.JWT_SECRET || 'secretkey', { expiresIn: '7d' });
    res.json({ token, msg: 'Registered' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return res.status(400).json({ msg: 'Email exists' });
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ msg: 'Email and password required' });

  try {
    const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
    if (rows.length === 0) return res.status(400).json({ msg: 'Invalid credentials' });

    const user = rows[0];
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ msg: 'Invalid credentials' });

    const token = jwt.sign({ email: user.email, id: user.id }, process.env.JWT_SECRET || 'secretkey', { expiresIn: '7d' });
    res.json({ token, email: user.email });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

app.listen(PORT, () => console.log(`Server on port ${PORT}`));

