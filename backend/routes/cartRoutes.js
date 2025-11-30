const express = require("express");
const router = express.Router();

router.get("/", (req, res) => res.json({ message: "Cart endpoint placeholder" }));
router.post("/add", (req, res) => res.json({ message: "Add to cart placeholder" }));

module.exports = router;
