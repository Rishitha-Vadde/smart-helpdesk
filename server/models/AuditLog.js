import mongoose from "mongoose";

const auditLogSchema = new mongoose.Schema({
  ticketId: { type: mongoose.Schema.Types.ObjectId, ref: "Ticket" },
  traceId: { type: String, required: true },   // unique per workflow
  actor: { type: String, enum: ["system", "agent", "user"], required: true },
  action: { type: String, required: true },    // e.g. "ticket_created", "classified", "draft_generated"
  meta: { type: Object },                      // store extra details (category, confidence, draft text)
  timestamp: { type: Date, default: Date.now }
});

export default mongoose.model("AuditLog", auditLogSchema);