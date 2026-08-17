const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

app.post("/subtract", (req, res) => {
  const { time1, time2 } = req.body;

  if (!time1 || !time2) {
    return res.status(400).json({
      error: "Please enter both times.",
    });
  }

  // Parse the times
  const [hours1, minutes1] = time1.split(":").map(Number);
  const [hours2, minutes2] = time2.split(":").map(Number);

  // Convert to total minutes
  const totalMinutes1 = hours1 * 60 + minutes1;
  const totalMinutes2 = hours2 * 60 + minutes2;

  // Calculate difference
  let difference;

  if (totalMinutes1 > totalMinutes2) {
    difference = totalMinutes2 - totalMinutes1 + 24 * 60;
  } else {
    difference = totalMinutes2 - totalMinutes1;
  }

  // Convert back to hours and minutes
  const hours = Math.floor(Math.abs(difference) / 60);
  const minutes = Math.abs(difference) % 60;

  res.json({
    hours,
    minutes,
    message: `The difference is ${hours} hours and ${minutes} minutes.`,
  });
});

module.exports = app;
