import mongoose from "mongoose";

const agentSuggestionSchema = new mongoose.Schema({
  ticketId: { type: mongoose.Schema.Types.ObjectId, ref: "Ticket", required: true },
  predictedCategory: { type: String, enum: ["billing", "tech", "shipping", "other"], required: true },
  articleIds: [String],  // later can store Article IDs
  draftReply: { type: String },
  confidence: { type: Number },
  autoClosed: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("AgentSuggestion", agentSuggestionSchema);