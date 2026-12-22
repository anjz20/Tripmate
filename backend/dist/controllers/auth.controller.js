"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProfile = exports.verifyResetCode = exports.forgotPassword = exports.register = exports.login = void 0;
const User_1 = require("../models/User");
const DEFAULT_USER = {
    id: 'usr-101',
    name: 'Elena Vance',
    email: 'elena@tripmate.ai',
    city: 'Kyoto, Japan',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
};
const login = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res
            .status(400)
            .json({ success: false, message: 'Email and password required' });
    }
    try {
        const existing = await User_1.UserModel.findOne({ email: email.toLowerCase() });
        if (existing) {
            if (existing.password !== password) {
                return res
                    .status(401)
                    .json({ success: false, message: 'Invalid credentials' });
            }
            return res.json({
                success: true,
                message: 'Welcome back to TripMate AI',
                token: 'jwt-tripmate-token-2026',
                user: {
                    id: existing._id.toString(),
                    name: existing.name,
                    email: existing.email,
                    city: existing.city,
                    avatarUrl: existing.avatarUrl,
                },
            });
        }
        return res.json({
            success: true,
            message: 'Welcome back to TripMate AI',
            token: 'jwt-tripmate-token-2026',
            user: { ...DEFAULT_USER, email },
        });
    }
    catch (error) {
        return res
            .status(500)
            .json({ success: false, message: 'Database error during login' });
    }
};
exports.login = login;
const register = async (req, res) => {
    const { name, email, password, city } = req.body;
    if (!name || !email || !password) {
        return res
            .status(400)
            .json({ success: false, message: 'Name, email and password required' });
    }
    try {
        const existing = await User_1.UserModel.findOne({ email: email.toLowerCase() });
        if (existing) {
            return res
                .status(409)
                .json({ success: false, message: 'Email already registered' });
        }
        const created = await User_1.UserModel.create({
            name,
            email: email.toLowerCase(),
            password,
            city: city || 'Kyoto, Japan',
        });
        return res.status(201).json({
            success: true,
            message: 'Account created successfully. Welcome to TripMate!',
            token: 'jwt-tripmate-token-2026',
            user: {
                id: created._id.toString(),
                name: created.name,
                email: created.email,
                city: created.city,
                avatarUrl: created.avatarUrl,
            },
        });
    }
    catch (error) {
        return res
            .status(500)
            .json({ success: false, message: 'Database error during registration' });
    }
};
exports.register = register;
const forgotPassword = (req, res) => {
    const { identifier } = req.body;
    if (!identifier) {
        return res
            .status(400)
            .json({ success: false, message: 'Identifier required' });
    }
    return res.json({
        success: true,
        message: `Verification code dispatched to ${identifier}`,
        mockCode: '4820',
    });
};
exports.forgotPassword = forgotPassword;
const verifyResetCode = (req, res) => {
    const { code } = req.body;
    if (!code || code.length !== 4) {
        return res
            .status(400)
            .json({ success: false, message: 'Invalid 4-digit verification code' });
    }
    return res.json({
        success: true,
        message: 'Verification confirmed. Proceed to set your new password.',
    });
};
exports.verifyResetCode = verifyResetCode;
const getProfile = async (_req, res) => {
    try {
        const user = await User_1.UserModel.findOne().sort({ createdAt: -1 });
        if (user) {
            return res.json({
                success: true,
                user: {
                    id: user._id.toString(),
                    name: user.name,
                    email: user.email,
                    city: user.city,
                    avatarUrl: user.avatarUrl,
                },
            });
        }
        return res.json({ success: true, user: DEFAULT_USER });
    }
    catch {
        return res.json({ success: true, user: DEFAULT_USER });
    }
};
exports.getProfile = getProfile;
