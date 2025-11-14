"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
require("./config/firebase");
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const secure_routes_1 = __importDefault(require("./routes/secure.routes"));
const app = (0, express_1.default)();
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// health check
app.get('/api/v1/health', (_req, res) => {
    res.json({ ok: true, message: 'Backend is working!', time: new Date().toISOString() });
});
// 👇 register auth routes here
app.use("/api/v1/auth", auth_routes_1.default);
app.use("/api/v1/secure", secure_routes_1.default);
const port = process.env.PORT || 8080;
exports.default = app;
//# sourceMappingURL=index.js.map