const FunFact = require("../models/FunFact");

const getFunFacts = async (req, res) => {
  try {
    const funFacts = await FunFact.find();
    res.status(200).json(funFacts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

const addFunFact = async (req, res) => {
  try {
    const { flower, fact, meaning, image } = req.body;
    const newFunFact = new FunFact({ flower, fact, meaning, image });
    await newFunFact.save();
    res.status(201).json(newFunFact);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: "Invalid data" });
  }
};

module.exports = { getFunFacts, addFunFact };
