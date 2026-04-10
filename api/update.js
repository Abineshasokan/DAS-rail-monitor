let latestData = {
  status: "NORMAL",
  s1: 0,
  s2: 0,
  s3: 0
};

export default function handler(req, res) {
  const { status, s1, s2, s3 } = req.query;

  latestData = {
    status: status || "NORMAL",
    s1: s1 || 0,
    s2: s2 || 0,
    s3: s3 || 0
  };

  res.status(200).json({ message: "OK" });
}
