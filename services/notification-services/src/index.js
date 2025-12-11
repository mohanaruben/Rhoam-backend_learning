import express from "express";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(express.json());

app.get("api/v1/notify", (req, res) => {
  res.json({ service: "notification-service", message: "Notification service working" });
});

const PORT = process.env.PORT || 4002;
app.listen(PORT, () =>
  console.log(`Notification Service running on ${PORT}`)
);
