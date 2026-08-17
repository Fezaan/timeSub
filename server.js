const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());

// Serve frontend
app.use(express.static(path.join(__dirname, "public")));

// API
app.post("/subtract", (req, res) => {
  const { time1, time2 } = req.body;

  if (!time1 || !time2) {
    return res.status(400).json({
      error: "Please enter both times.",
    });
  }

  const [hours1, minutes1] = time1.split(":").map(Number);
  const [hours2, minutes2] = time2.split(":").map(Number);

  const totalMinutes1 = hours1 * 60 + minutes1;
  const totalMinutes2 = hours2 * 60 + minutes2;

  let difference;

  if (totalMinutes1 > totalMinutes2) {
    difference = totalMinutes2 - totalMinutes1 + 24 * 60;
  } else {
    difference = totalMinutes2 - totalMinutes1;
  }

  const hours = Math.floor(difference / 60);
  const minutes = difference % 60;

  res.json({
    hours,
    minutes,
    message: `The difference is ${hours} hours and ${minutes} minutes.`,
  });
});

module.exports = app;
