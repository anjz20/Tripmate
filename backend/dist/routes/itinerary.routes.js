"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const itinerary_controller_1 = require("../controllers/itinerary.controller");
const router = (0, express_1.Router)();
router.get('/:id?', itinerary_controller_1.getItinerary);
router.post('/save', itinerary_controller_1.saveItinerary);
router.post('/:itineraryId/replace-stop/:stopId', itinerary_controller_1.replaceStop);
exports.default = router;
