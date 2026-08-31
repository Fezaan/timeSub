export default async (req, res) => {
  const { time1, time2 } = req.body;

  if (!time1 || !time2) {
    return res.status(400).json({ error: "Both times are required." });
  }
  const result = subtractTime(time1, time2);

  if (!result) {
    return res.status(500).json({ error: "Failed to subtract times." });
  }

  res.json({ message: result });
};

function subtractTime(time1, time2) {
  const [h1, m1] = time1.split(":").map(Number);
  const [h2, m2] = time2.split(":").map(Number);

  let minutes = m1 - m2;
  let hours = h1 - h2;

  if (minutes < 0) {
    minutes += 60;
    hours--;
  }

  if (hours < 0) {
    hours += 24;
  }

  return `${hours}:${minutes}:${seconds}`;
}
