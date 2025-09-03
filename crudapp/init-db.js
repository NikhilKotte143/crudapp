const db = require("./db");

db.serialize(() => {
  // Customers
  db.run(`
    CREATE TABLE IF NOT EXISTS customers (
      id                INTEGER PRIMARY KEY AUTOINCREMENT,
      first_name        TEXT NOT NULL,
      last_name         TEXT NOT NULL,
      phone             TEXT NOT NULL,
      email             TEXT UNIQUE,
      account_type      TEXT NOT NULL DEFAULT 'standard'
                         CHECK (account_type IN ('standard','premium','business')),
      only_one_address  INTEGER NOT NULL DEFAULT 0 CHECK (only_one_address IN (0,1)),
      created_at        DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Addresses (1→M with customers)
  db.run(`
    CREATE TABLE IF NOT EXISTS addresses (
      id           INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_id  INTEGER NOT NULL,
      line1        TEXT NOT NULL,
      line2        TEXT,
      city         TEXT NOT NULL,
      state        TEXT NOT NULL,
      pin          TEXT NOT NULL,           -- e.g., 6-digit PIN
      country      TEXT NOT NULL DEFAULT 'India',
      created_at   DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
    );
  `);

  // Helpful indexes for search & filters
  db.run(`CREATE INDEX IF NOT EXISTS idx_addr_city  ON addresses(city);`);
  db.run(`CREATE INDEX IF NOT EXISTS idx_addr_state ON addresses(state);`);
  db.run(`CREATE INDEX IF NOT EXISTS idx_addr_pin   ON addresses(pin);`);
  db.run(`CREATE INDEX IF NOT EXISTS idx_cust_phone ON customers(phone);`);

  console.log("SQLite tables created/ready ✅");
  db.close();
});