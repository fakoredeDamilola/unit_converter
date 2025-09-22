"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const functions_1 = require("./utils/functions");
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use(express_1.default.static("public"));
app.post("/convert/:type", (req, res) => {
    try {
        const params = req.params.type;
        const body = req.body;
        const response = (0, functions_1.convertToOtherUnit)(params, body);
        return res.json({ status: 200, response, message: "success" });
    }
    catch (error) {
        return res.json({ status: 500, message: error.message });
    }
});
app.listen(3333, () => {
    console.log("Server started on port 3333");
});
