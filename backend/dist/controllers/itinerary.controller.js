"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.replaceStop = exports.saveItinerary = exports.getItinerary = void 0;
const itineraries_data_1 = require("../data/itineraries.data");
let savedItineraries = [itineraries_data_1.mockDefaultItinerary];
const getItinerary = (req, res) => {
    const { id } = req.params;
    const itinerary = savedItineraries.find((i) => i.id === id) || savedItineraries[0];
    return res.json({
        success: true,
        itinerary,
    });
};
exports.getItinerary = getItinerary;
const saveItinerary = (req, res) => {
    const itineraryData = req.body;
    if (!itineraryData || !itineraryData.id) {
        return res.status(400).json({ success: false, message: 'Valid itinerary data required' });
    }
    const existingIdx = savedItineraries.findIndex((i) => i.id === itineraryData.id);
    if (existingIdx >= 0) {
        savedItineraries[existingIdx] = itineraryData;
    }
    else {
        savedItineraries.push(itineraryData);
    }
    return res.json({
        success: true,
        message: 'Itinerary saved to My Journeys',
        itinerary: itineraryData,
    });
};
exports.saveItinerary = saveItinerary;
const replaceStop = (req, res) => {
    const { itineraryId, stopId } = req.params;
    const { newStop } = req.body;
    const itinerary = savedItineraries.find((i) => i.id === itineraryId) || savedItineraries[0];
    const stopIndex = itinerary.stops.findIndex((s) => s.id === stopId);
    if (stopIndex >= 0 && newStop) {
        itinerary.stops[stopIndex] = {
            ...itinerary.stops[stopIndex],
            ...newStop,
        };
    }
    return res.json({
        success: true,
        message: 'Stop successfully updated',
        itinerary,
    });
};
exports.replaceStop = replaceStop;
