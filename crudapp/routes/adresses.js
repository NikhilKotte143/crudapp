const db = require("../db");

exports.addAddress = (customerId, address, callback) => {
  const { line1, line2, city, state, pin, country } = address;
  db.run(
    `INSERT INTO addresses (customer_id, line1, line2, city, state, pin, country)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [customerId, line1, line2, city, state, pin, country || "India"],
    function (err) {
      callback(err, { id: this?.lastID, ...address });
    }
  );
};

exports.getAddressesByCustomer = (customerId, callback) => {
  db.all("SELECT * FROM addresses WHERE customer_id = ?", [customerId], callback);
};

exports.updateAddress = (id, address, callback) => {
  const { line1, line2, city, state, pin, country } = address;
  db.run(
    UPDATE addresses SET line1=?, line2=?, city=?, state=?, pin=?, country=? WHERE id=?,
    [line1, line2, city, state, pin, country, id],
    function (err) {
      callback(err, { changes: this.changes });
    }
  );
};

exports.deleteAddress = (id, callback) => {
  db.run("DELETE FROM addresses WHERE id = ?", [id], function (err) {
    callback(err, { changes: this.changes });
  });
};