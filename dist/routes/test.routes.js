"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const firebase_1 = require("../config/firebase");
const r = (0, express_1.Router)();
r.post("/", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("➡️  POST /test received", req.body);
    try {
        const ref = firebase_1.db.ref("tests").push();
        const data = {
            id: ref.key,
            message: req.body.message || "Hello Firebase!",
            at: Date.now(),
        };
        console.log("Writing to Firebase...");
        yield ref.set(data);
        console.log("✅  Firebase write done");
        return res.status(201).json({ saved: data });
    }
    catch (err) {
        console.error("❌ POST /test error:", err);
        return res.status(500).json({
            error: "Server error",
            details: err.message,
        });
    }
}));
r.get("/", (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("➡️  GET /test received");
    try {
        const snap = yield firebase_1.db.ref("tests").get();
        return res.json(snap.val() || {});
    }
    catch (err) {
        console.error("❌ GET /test error:", err);
        return res.status(500).json({
            error: "Server error",
            details: err.message,
        });
    }
}));
exports.default = r;
//# sourceMappingURL=test.routes.js.map