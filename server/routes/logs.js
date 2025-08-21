import express from "express";
import AuditLog from "../models/AuditLog.js";

const router = express.Router();

// Get all logs
router.get("/", async (req, res) => {
  try {
    const logs = await AuditLog.find().sort({ timestamp: -1 });
    res.json(logs);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get logs for a specific ticket
router.get("/ticket/:ticketId", async (req, res) => {
  try {
    const logs = await AuditLog.find({ ticketId: req.params.ticketId }).sort({ timestamp: 1 });
    res.json(logs);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;