"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPlaceById = exports.searchPlaces = exports.getNearbyPlaces = exports.getPlaces = void 0;
const Place_1 = require("../models/Place");
const getPlaces = async (req, res) => {
    const { category, search } = req.query;
    const filter = { isActive: true };
    if (category && typeof category === 'string' && category.toLowerCase() !== 'all') {
        filter.category = new RegExp(`^${category}$`, 'i');
    }
    if (search && typeof search === 'string' && search.trim()) {
        const regex = new RegExp(search.trim(), 'i');
        filter.$or = [{ name: regex }, { subtitle: regex }, { description: regex }, { address: regex }];
    }
    try {
        const places = await Place_1.PlaceModel.find(filter).sort({ rating: -1 });
        return res.json({ success: true, total: places.length, places });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: 'Failed to fetch places' });
    }
};
exports.getPlaces = getPlaces;
const getNearbyPlaces = async (req, res) => {
    const lat = Number(req.query.latitude);
    const lng = Number(req.query.longitude);
    const radiusKm = Number(req.query.radius) || 15;
    const limit = Math.min(Number(req.query.limit) || 20, 50);
    const category = req.query.category;
    if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
        return res.status(400).json({ success: false, message: 'Valid latitude and longitude are required' });
    }
    const queryFilter = { isActive: true };
    if (category && typeof category === 'string' && category.toLowerCase() !== 'all') {
        queryFilter.category = new RegExp(`^${category}$`, 'i');
    }
    try {
        const places = await Place_1.PlaceModel.aggregate([
            {
                $geoNear: {
                    near: { type: 'Point', coordinates: [lng, lat] },
                    distanceField: 'distanceMeters',
                    maxDistance: radiusKm * 1000,
                    spherical: true,
                    query: queryFilter,
                },
            },
            { $limit: limit },
        ]);
        const formatted = places.map((p) => ({
            ...p,
            distanceKm: Number((p.distanceMeters / 1000).toFixed(2)),
        }));
        return res.json({ success: true, total: formatted.length, places: formatted });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: 'Failed to query nearby places' });
    }
};
exports.getNearbyPlaces = getNearbyPlaces;
const searchPlaces = async (req, res) => {
    const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';
    if (!q) {
        return (0, exports.getPlaces)(req, res);
    }
    req.query.search = q;
    return (0, exports.getPlaces)(req, res);
};
exports.searchPlaces = searchPlaces;
const getPlaceById = async (req, res) => {
    const { id } = req.params;
    try {
        const place = (await Place_1.PlaceModel.findOne({ slug: id, isActive: true })) ||
            (await Place_1.PlaceModel.findById(id).catch(() => null));
        if (!place) {
            return res.status(404).json({ success: false, message: 'Place not found' });
        }
        return res.json({ success: true, place });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: 'Failed to fetch place' });
    }
};
exports.getPlaceById = getPlaceById;
