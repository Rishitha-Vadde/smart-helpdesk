import mongoose from "mongoose";

const logSchema = new mongoose.Schema({
  ticketId: { type: mongoose.Schema.Types.ObjectId, ref: "Ticket", required: true },
  traceId: { type: String, required: true },
  actor: { type: String, enum: ["user", "agent"], required: true },
  action: { type: String, required: true },
  meta: { type: Object },
  timestamp: { type: Date, default: Date.now }
});

export default mongoose.model("Log", logSchema);