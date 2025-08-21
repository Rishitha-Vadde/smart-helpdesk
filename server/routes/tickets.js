import express from "express";
import Ticket from "../models/Ticket.js";
import { classifyTicket, draftReply } from "../services/agent.js";
import AuditLog from "../models/AuditLog.js";
import crypto from "crypto";

const router = express.Router();

// ✅ Get all tickets
router.get("/", async (req, res) => {
  try {
    const tickets = await Ticket.find();
    res.json(tickets);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch tickets" });
  }
});

// ✅ Create a new ticket
router.post("/", async (req, res) => {
  try {
    const ticket = new Ticket(req.body);
    await ticket.save();

    const traceId = req.headers["x-trace-id"] || crypto.randomUUID();

    // 🔹 Log ticket creation
    await AuditLog.create({
      ticketId: ticket._id,
      traceId,
      actor: "user",
      action: "ticket_created",
      meta: { title: ticket.title, description: ticket.description }
    });

    // 🔹 Classification
    const classification = classifyTicket(ticket.description);
    await AuditLog.create({
      ticketId: ticket._id,
      traceId,
      actor: "agent",
      action: "classified",
      meta: classification,
    });

    // 🔹 Draft reply suggestion
    const draft = draftReply(ticket, [{ _id: "1", title: "Sample KB Article" }]);
    await AuditLog.create({
      ticketId: ticket._id,
      traceId,
      actor: "agent",
      action: "draft_generated",
      meta: draft,
    });

    res.json({ ticket, agent: classification, draft });
  } catch (err) {
    res.status(500).json({ error: "Failed to create ticket" });
  }
});

// ✅ Update ticket status (add this)
router.patch("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) return res.status(404).json({ error: "Ticket not found" });

    const oldStatus = ticket.status;
    ticket.status = status;
    await ticket.save();

    await AuditLog.create({
      ticketId: ticket._id,
      traceId: req.headers["x-trace-id"] || crypto.randomUUID(),
      actor: "agent",
      action: "status_updated",
      meta: { oldStatus, newStatus: status },
    });

    res.json(ticket);
  } catch (err) {
    res.status(500).json({ error: "Failed to update status" });
  }
});

export default router;
