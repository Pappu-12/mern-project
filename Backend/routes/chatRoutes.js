const express = require("express");
const router = express.Router();
const { chatBot } = require("../Controller/chatbotController");

router.post("/", chatBot);

module.exports = router;