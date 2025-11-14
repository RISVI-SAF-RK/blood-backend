"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_middleware_1 = require("../middleware/auth.middleware");
const r = (0, express_1.Router)();
r.get("/test", auth_middleware_1.verifyToken, (req, res) => {
    const user = req.user;
    res.json({ message: `Hello ${user.email}, you are verified!` });
});
exports.default = r;
//# sourceMappingURL=secure.routes.js.map