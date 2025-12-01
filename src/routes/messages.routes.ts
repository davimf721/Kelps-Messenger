import express = require("express");
import messagesController = require("../controllers/messages.controller");

const router = express.Router();

router.post("/", messagesController.sendMessage);
router.get("/", messagesController.listMessages);

export = router;
