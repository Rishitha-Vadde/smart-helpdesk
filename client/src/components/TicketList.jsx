import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function TicketList() {
  const [tickets, setTickets] = useState([]);
  const navigate = useNavigate();

  // fetch tickets
  const fetchTickets = () => {
    fetch("http://localhost:5000/api/tickets")
      .then(res => res.json())
      .then(data => setTickets(data));
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  // update status
  const updateStatus = async (ticketId, newStatus) => {
    try {
      await fetch(`http://localhost:5000/api/tickets/${ticketId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      // refresh tickets
      fetchTickets();

      // 🔹 Auto-open logs page for this ticket so logs refresh immediately
      navigate(`/logs/${ticketId}`);
    } catch (err) {
      console.error("Failed to update status", err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Tickets</h2>
      {tickets.map(ticket => (
        <div key={ticket._id} style={{ marginBottom: "10px" }}>
          <b>{ticket.title}</b> ({ticket.status}) —{" "}
          <Link to={`/logs/${ticket._id}`}>View Logs</Link>

          {/* Dropdown for status change */}
          <select
            value={ticket.status}
            onChange={(e) => updateStatus(ticket._id, e.target.value)}
            style={{ marginLeft: "10px" }}
          >
            <option value="open">Open</option>
            <option value="triaged">Triaged</option>
            <option value="waiting_human">Waiting Human</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>
        </div>
      ))}
    </div>
  );
}
