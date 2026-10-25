"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProfile = exports.verifyResetCode = exports.forgotPassword = exports.register = exports.login = void 0;
let currentUser = {
    id: 'usr-101',
    name: 'Ananya Ray',
    email: 'ananya.ray@domain.com',
    city: 'Cuttack',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
};
const login = (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Email and password required' });
    }
    return res.json({
        success: true,
        message: 'Welcome back to TripMate AI',
        token: 'jwt-mock-tripmate-token-2025',
        user: currentUser,
    });
};
exports.login = login;
const register = (req, res) => {
    const { name, email, password, city } = req.body;
    if (!name || !email || !password) {
        return res.status(400).json({ success: false, message: 'Name, email and password required' });
    }
    currentUser = {
        id: `usr-${Date.now()}`,
        name,
        email,
        city: city || 'Cuttack',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    };
    return res.status(201).json({
        success: true,
        message: 'Account created successfully. Welcome to TripMate!',
        token: 'jwt-mock-tripmate-token-2025',
        user: currentUser,
    });
};
exports.register = register;
const forgotPassword = (req, res) => {
    const { identifier, method } = req.body;
    if (!identifier) {
        return res.status(400).json({ success: false, message: 'Identifier required' });
    }
    return res.json({
        success: true,
        message: `Verification code dispatched to ${identifier}`,
        mockCode: '7241',
    });
};
exports.forgotPassword = forgotPassword;
const verifyResetCode = (req, res) => {
    const { code } = req.body;
    if (!code || code.length !== 4) {
        return res.status(400).json({ success: false, message: 'Invalid 4-digit verification code' });
    }
    return res.json({
        success: true,
        message: 'Verification confirmed. Proceed to set your new password.',
    });
};
exports.verifyResetCode = verifyResetCode;
const getProfile = (_req, res) => {
    return res.json({ success: true, user: currentUser });
};
exports.getProfile = getProfile;
