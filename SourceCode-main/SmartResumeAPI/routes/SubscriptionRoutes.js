const express = require("express");
const {
  addSubscription,
  getAllSubscriptions,
  deleteSubscription,
  updateSubscription,
} = require("../controllers/SubscriptionController");

const router = express.Router();

router.post("/", addSubscription);

router.get("/", getAllSubscriptions);

router.delete("/:id", deleteSubscription);

router.patch("/:id", updateSubscription);

module.exports = router;
