// agent.js

// --- Classification Stub ---
export function classifyTicket(text) {
  const lower = text.toLowerCase();

  if (lower.includes("refund") || lower.includes("invoice") || lower.includes("charge") || lower.includes("payment"))
    return { predictedCategory: "billing", confidence: 0.9 };

  if (lower.includes("error") || lower.includes("bug") || lower.includes("stack") || lower.includes("crash"))
    return { predictedCategory: "tech", confidence: 0.85 };

  if (lower.includes("shipment") || lower.includes("delivery") || lower.includes("package") || lower.includes("tracking"))
    return { predictedCategory: "shipping", confidence: 0.8 };

  return { predictedCategory: "other", confidence: 0.6 };
}

// --- Draft Reply Stub ---
export function draftReply(ticket, articles) {
  return {
    draftReply: `Based on your issue "${ticket.title}", please check these articles: ${articles.map(a => a.title).join(", ")}`,
    citations: articles.map(a => a._id)
  };
}