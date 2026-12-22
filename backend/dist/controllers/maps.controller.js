"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDirections = void 0;
const getDirections = async (req, res) => {
    const { origin, destination, travelMode = 'DRIVE' } = req.body;
    if (!origin ||
        !destination ||
        typeof origin.latitude !== 'number' ||
        typeof origin.longitude !== 'number' ||
        typeof destination.latitude !== 'number' ||
        typeof destination.longitude !== 'number') {
        return res.status(400).json({
            success: false,
            message: 'Valid origin and destination coordinates are required',
        });
    }
    const apiKey = process.env.GOOGLE_ROUTES_API_KEY;
    if (!apiKey) {
        return res.status(503).json({
            success: false,
            message: 'Google Routes API key is not configured on the server',
        });
    }
    try {
        const response = await fetch('https://routes.googleapis.com/directions/v2:computeRoutes', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Goog-Api-Key': apiKey,
                'X-Goog-FieldMask': 'routes.duration,routes.distanceMeters,routes.polyline.encodedPolyline',
            },
            body: JSON.stringify({
                origin: { location: { latLng: { latitude: origin.latitude, longitude: origin.longitude } } },
                destination: { location: { latLng: { latitude: destination.latitude, longitude: destination.longitude } } },
                travelMode,
            }),
        });
        const data = await response.json();
        if (!response.ok || !data.routes?.length) {
            return res.status(502).json({
                success: false,
                message: data.error?.message || 'No route found between the selected locations',
            });
        }
        const route = data.routes[0];
        return res.json({
            success: true,
            distanceMeters: route.distanceMeters,
            duration: route.duration,
            encodedPolyline: route.polyline?.encodedPolyline || '',
        });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: 'Failed to compute directions' });
    }
};
exports.getDirections = getDirections;
