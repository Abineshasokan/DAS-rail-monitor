let latestData = {
  status: "NORMAL",
  s1: 0,
  s2: 0,
  s3: 0
};

export default function handler(req, res) {
  res.status(200).json(latestData);
}
