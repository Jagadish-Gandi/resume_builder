const express = require("express");
const router = express.Router();
const individualController = require("../controllers/IndividualController");

router.post("/", individualController.register);

router.post("/login", individualController.login);

router.get("/:userId", individualController.getUser);

router.get("/", individualController.getAllIndividual);

router.patch("/:id", individualController.updateUpdatedResumeLink);

module.exports = router;
