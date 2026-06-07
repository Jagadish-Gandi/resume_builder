const express = require("express");
const router = express.Router();
const supportController = require("../controllers/SupportController");

router.post("/", supportController.createTicket);
router.get("/", supportController.getAllTickets);
router.patch("/:id", supportController.updateTicketStatus);
router.delete("/:id", supportController.deleteTicket);

module.exports = router;
