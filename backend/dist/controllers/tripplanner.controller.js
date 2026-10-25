"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateItinerary = void 0;
const itineraries_data_1 = require("../data/itineraries.data");
const generateItinerary = (req, res) => {
    const { budget = 1000, duration = 'Half day', moods = ['Nature'], companion = 'Solo', transport = 'Walk / Auto', notes, city = 'Cuttack', } = req.body;
    const numericBudget = typeof budget === 'number' ? budget : parseInt(budget.toString().replace(/[^0-9]/g, ''), 10) || 1000;
    const estimatedExpense = Math.round(numericBudget * 0.85);
    const remainingBuffer = numericBudget - estimatedExpense;
    const tailoredItinerary = {
        ...itineraries_data_1.mockDefaultItinerary,
        id: `itin-${Date.now()}`,
        title: `Your ${duration} in ${city}`,
        allocatedBudget: numericBudget,
        estimatedExpense,
        remainingBuffer,
        budgetUtilizationPercent: Math.round((estimatedExpense / numericBudget) * 100),
        expenseBreakdown: {
            transport: Math.round(estimatedExpense * 0.22),
            food: Math.round(estimatedExpense * 0.48),
            entry: Math.round(estimatedExpense * 0.3),
        },
        curatorsTip: notes
            ? `Special request noted: "${notes}". Optimized for ${companion} traveler using ${transport}.`
            : itineraries_data_1.mockDefaultItinerary.curatorsTip,
    };
    return res.json({
        success: true,
        message: 'Itinerary generated successfully by TripMate AI Concierge',
        itinerary: tailoredItinerary,
    });
};
exports.generateItinerary = generateItinerary;
