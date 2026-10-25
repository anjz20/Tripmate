"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPlaceById = exports.getPlaces = void 0;
const places_data_1 = require("../data/places.data");
const getPlaces = (req, res) => {
    const { category, search } = req.query;
    let results = [...places_data_1.mockPlaces];
    if (category && typeof category === 'string' && category !== 'all') {
        results = results.filter((p) => p.category.toLowerCase() === category.toLowerCase());
    }
    if (search && typeof search === 'string') {
        const q = search.toLowerCase();
        results = results.filter((p) => p.name.toLowerCase().includes(q) ||
            p.subtitle.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q));
    }
    return res.json({
        success: true,
        total: results.length,
        places: results,
    });
};
exports.getPlaces = getPlaces;
const getPlaceById = (req, res) => {
    const { id } = req.params;
    const place = places_data_1.mockPlaces.find((p) => p.id === id);
    if (!place) {
        return res.status(404).json({ success: false, message: 'Place not found' });
    }
    return res.json({
        success: true,
        place,
    });
};
exports.getPlaceById = getPlaceById;
