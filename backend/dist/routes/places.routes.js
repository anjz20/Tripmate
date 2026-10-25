"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const places_controller_1 = require("../controllers/places.controller");
const router = (0, express_1.Router)();
router.get('/', places_controller_1.getPlaces);
router.get('/:id', places_controller_1.getPlaceById);
exports.default = router;
