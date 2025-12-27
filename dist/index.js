"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const prisma_1 = require("./prisma");
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.get("/", (req, res) => {
    res.send("hi from root");
});
app.post("/users", async (req, res) => {
    const { username, password } = req.body;
    const users = await prisma_1.prisma.user.create({
        data: {
            username,
            password,
        },
    });
    return res.json({ users });
});
app.listen(3004, () => console.log("Server started on 3004"));
