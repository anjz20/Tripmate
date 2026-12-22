"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const routes_1 = __importDefault(require("./routes"));
const db_1 = require("./config/db");
const seedPlaces_1 = require("./data/seedPlaces");
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 5000;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Health check
app.get('/health', (_req, res) => {
    res.json({
        status: 'ok',
        service: 'TripMate AI Backend API',
        time: new Date().toISOString(),
    });
});
// Main API Routes
app.use('/api', routes_1.default);
// 404 Handler
app.use((_req, res) => {
    res.status(404).json({ success: false, message: 'Endpoint not found' });
});
const startServer = async () => {
    await (0, db_1.connectDB)();
    await (0, seedPlaces_1.seedPlacesIfEmpty)();
    app.listen(PORT, () => {
        console.log(`🌿 TripMate AI Server is running smoothly on http://localhost:${PORT}`);
        console.log(`📡 Health Check: http://localhost:${PORT}/health`);
        console.log(`🗺️ API Base: http://localhost:${PORT}/api`);
    });
};
startServer();
exports.default = app;
