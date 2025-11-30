const express = require("express");
const router = express.Router();

router.post("/", (req,res)=>res.json({ message: "Order created (placeholder)" }));
router.get("/:id", (req,res)=>res.json({ message: "Order details placeholder" }));

module.exports = router;
