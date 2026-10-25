"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tripplanner_controller_1 = require("../controllers/tripplanner.controller");
const router = (0, express_1.Router)();
router.post('/generate', tripplanner_controller_1.generateItinerary);
exports.default = router;
