const express = require("express");
const router = express.Router();
const FunFact = require("../models/FunFact");

router.get("/", async (req, res) => {
  try {
    const funFacts = await FunFact.find();
    res.json(funFacts);
  } catch (err) {
    console.error("Error fetching funfacts:", err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
