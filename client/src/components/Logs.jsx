import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function Logs() {
  const { ticketId } = useParams();
  const [logs, setLogs] = useState([]);

  const fetchLogs = () => {
    fetch(`http://localhost:5000/api/tickets/${ticketId}/logs`)
      .then(res => res.json())
      .then(data => setLogs(data));
  };

  useEffect(() => {
    fetchLogs();

    // 🔹 Auto-refresh logs every 5 seconds
    const interval = setInterval(fetchLogs, 5000);
    return () => clearInterval(interval);
  }, [ticketId]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Audit Logs</h2>
      {logs.length === 0 ? (
        <p>No logs yet</p>
      ) : (
        logs.map((log) => (
          <div key={log._id} style={{ marginBottom: "15px" }}>
            <b>[{log.actor}] {log.action}</b> —{" "}
            {new Date(log.timestamp).toLocaleString()}
            <pre>{JSON.stringify(log.meta, null, 2)}</pre>
          </div>
        ))
      )}
    </div>
  );
}