const db = require("../config/db");

exports.createTicket = async (req, res) => {
  try {
    const { userType, name, email, phone, description } = req.body;

    if (!userType || !description) {
      return res.status(400).json({
        success: false,
        message: "User type and description required",
      });
    }

    const [result] = await db.query(
      "INSERT INTO support_tickets (userType, name, email, phone, description) VALUES (?, ?, ?, ?, ?)",
      [userType, name, email, phone, description]
    );

    const [tickets] = await db.query(
      "SELECT * FROM support_tickets ORDER BY createdAt DESC"
    );
    res.json({ success: true, data: tickets });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get All Tickets
exports.getAllTickets = async (req, res) => {
  try {
    const [tickets] = await db.query(
      "SELECT * FROM support_tickets ORDER BY createdAt DESC"
    );
    res.json({ success: true, data: tickets });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Update Ticket
exports.updateTicketStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { id } = req.params;

    if (!["Pending", "Solved"].includes(status)) {
      return res
        .status(400)
        .json({ success: false, message: "Status must be Pending or Solved" });
    }

    await db.query("UPDATE support_tickets SET status = ? WHERE id = ?", [
      status,
      id,
    ]);

    const [updated] = await db.query(
      "SELECT * FROM support_tickets WHERE id = ?",
      [id]
    );

    res.json({ success: true, data: updated[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Delete Ticket
exports.deleteTicket = async (req, res) => {
  try {
    const { id } = req.params;

    const [ticket] = await db.query(
      "SELECT * FROM support_tickets WHERE id = ?",
      [id]
    );
    if (ticket.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Ticket not found" });
    }

    await db.query("DELETE FROM support_tickets WHERE id = ?", [id]);

    res.json({ success: true, message: "Ticket deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
