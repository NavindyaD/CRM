const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'crm.db');
const db = new sqlite3.Database(dbPath);

const initDb = () => {
  db.serialize(() => {
    // Users table
    db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT DEFAULT 'salesperson'
    )`);

    // Leads table
    db.run(`CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      company TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      source TEXT,
      salesperson TEXT,
      status TEXT DEFAULT 'New',
      deal_value REAL DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Notes table
    db.run(`CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      lead_id INTEGER,
      content TEXT NOT NULL,
      created_by TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (lead_id) REFERENCES leads (id) ON DELETE CASCADE
    )`);

    // Add test user if not exists
    const adminEmail = 'admin@example.com';
    // Password is 'password123', hashed with bcrypt (salt rounds 10)
    // For simplicity in this assessment, I'll use a pre-hashed version or hash it on the fly if I had bcrypt here.
    // I installed bcryptjs, so I'll use it in a separate seed script or just here.
    
    db.get("SELECT * FROM users WHERE email = ?", [adminEmail], (err, row) => {
      if (!row) {
        const bcrypt = require('bcryptjs');
        const hashedPassword = bcrypt.hashSync('password123', 10);
        db.run("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)", 
          ['Admin User', adminEmail, hashedPassword, 'admin']);
        console.log('Test user created: admin@example.com / password123');
      }
    });
  });
};

module.exports = { db, initDb };
