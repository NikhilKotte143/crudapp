const express = require("express");
const router = express.Router();
const addressModel = require("../models/addressModel");

// Add address
router.post("/:customerId", (req, res) => {
  addressModel.addAddress(req.params.customerId, req.body, (err, address) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(address);
  });
});

// Update address
router.put("/:id", (req, res) => {
  addressModel.updateAddress(req.params.id, req.body, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.changes === 0) return res.status(404).json({ error: "Not found" });
    res.json({ id: req.params.id, ...req.body });
  });
});

// Delete address
router.delete("/:id", (req, res) => {
  addressModel.deleteAddress(req.params.id, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.changes === 0) return res.status(404).json({ error: "Not found" });
    res.json({ message: "Address deleted" });
  });
});

module.exports = router;