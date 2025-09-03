const db = require("./db");

db.serialize(() => {
  const addCustomer = db.prepare(
    `INSERT INTO customers (first_name,last_name,phone,email,account_type)
     VALUES (?,?,?,?,?)`
  );
  addCustomer.run("Asha", "Rao", "9876543210", "asha@example.com", "standard");
  addCustomer.run("Vikram", "Patel", "9123456789", "vikram@example.com", "premium");
  addCustomer.finalize();

  const addAddress = db.prepare(
    `INSERT INTO addresses (customer_id,line1,city,state,pin,country)
     VALUES (?,?,?,?,?,?)`
  );
  addAddress.run(1, "123 MG Road", "Bengaluru", "Karnataka", "560001", "India");
  addAddress.run(1, "Apt 4B Residency", "Bengaluru", "Karnataka", "560034", "India");
  addAddress.run(2, "105 Park St", "Ahmedabad", "Gujarat", "380001", "India");
  addAddress.finalize();

  console.log("Seed data inserted ");
  db.close();
});