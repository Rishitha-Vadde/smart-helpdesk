import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import TicketForm from "./components/TicketForm";
import TicketList from "./components/TicketList";
import Logs from "./components/Logs";

export default function App() {
  return (
    <Router>
      <nav style={{ padding: "10px", background: "#eee" }}>
        <Link to="/" style={{ marginRight: "10px" }}>Tickets</Link>
        <Link to="/new">New Ticket</Link>
      </nav>
      <Routes>
        <Route path="/" element={<TicketList />} />
        <Route path="/new" element={<TicketForm />} />
        <Route path="/logs/:ticketId" element={<Logs />} />
      </Routes>
    </Router>
  );
}