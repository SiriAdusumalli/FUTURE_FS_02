const router = require("express").Router();
const Lead = require("../models/lead.model");

// Create a new lead
router.post("/", async (req, res, next) => {
  try {
    const { name, email, source } = req.body;

    if (!name || !email || !source) {
      const err = new Error("name, email and source are required");
      err.statusCode = 400;
      throw err;
    }

    const lead = await Lead.create({ name, email, source });
    return res.status(201).json(lead);
  } catch (err) {
    return next(err);
  }
});

// Get all leads
router.get("/", async (req, res, next) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    return res.json(leads);
  } catch (err) {
    return next(err);
  }
});

// Update lead status
router.put("/:id", async (req, res, next) => {
  try {
    const { status } = req.body;
    const allowed = ["new", "contacted", "converted"];
    if (!allowed.includes(status)) {
      const err = new Error("Invalid status");
      err.statusCode = 400;
      throw err;
    }

    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!lead) {
      const err = new Error("Lead not found");
      err.statusCode = 404;
      throw err;
    }

    return res.json(lead);
  } catch (err) {
    return next(err);
  }
});

// Add a note to a lead
router.post("/:id/notes", async (req, res, next) => {
  try {
    const { text } = req.body;
    if (!text) {
      const err = new Error("Note text is required");
      err.statusCode = 400;
      throw err;
    }

    const lead = await Lead.findById(req.params.id);
    if (!lead) {
      const err = new Error("Lead not found");
      err.statusCode = 404;
      throw err;
    }

    lead.notes.push({ text });
    await lead.save();

    return res.status(201).json(lead);
  } catch (err) {
    return next(err);
  }
});

module.exports = router;

