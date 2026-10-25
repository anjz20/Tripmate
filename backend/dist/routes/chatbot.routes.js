"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const chatbot_controller_1 = require("../controllers/chatbot.controller");
const router = (0, express_1.Router)();
router.post('/message', chatbot_controller_1.handleChatMessage);
exports.default = router;
