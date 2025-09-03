const db = require("../db");

exports.createCustomer = (customer, callback) => {
  const { first_name, last_name, phone, email, account_type } = customer;
  db.run(
    `INSERT INTO customers (first_name, last_name, phone, email, account_type)
     VALUES (?, ?, ?, ?, ?)`,
    [first_name, last_name, phone, email, account_type || "standard"],
    function (err) {
      callback(err, { id: this?.lastID, ...customer });
    }
  );
};

exports.getAllCustomers = (callback) => {
  db.all("SELECT * FROM customers ORDER BY id DESC", [], callback);
};

exports.getCustomerById = (id, callback) => {
  db.get("SELECT * FROM customers WHERE id = ?", [id], callback);
};

exports.updateCustomer = (id, customer, callback) => {
  const { first_name, last_name, phone, email, account_type } = customer;
  db.run(
    UPDATE customers SET first_name=?, last_name=?, phone=?, email=?, account_type=? WHERE id=?,
    [first_name, last_name, phone, email, account_type, id],
    function (err) {
      callback(err, { changes: this.changes });
    }
  );
};

exports.deleteCustomer = (id, callback) => {
  db.run("DELETE FROM customers WHERE id = ?", [id], function (err) {
    callback(err, { changes: this.changes });
  });
};