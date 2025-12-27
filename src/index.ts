import "dotenv/config";
import express from "express";
import { prisma } from "./prisma";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("hi from root");
});

app.post("/users", async (req, res) => {
  const { username, password } = req.body;

  const users = await prisma.user.create({
    data: {
      username,
      password,
    },
  });

  return res.json({ users });
});

app.listen(3004, () => console.log("Server started on 3004"));
