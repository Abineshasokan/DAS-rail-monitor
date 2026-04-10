async function fetchData() {
  try {
    const res = await fetch('/api/data');
    const data = await res.json();

    document.getElementById('status').innerText =
      data.status === "ALERT" ? "🚨 CRACK DETECTED" : "✅ TRACK NORMAL";

    document.getElementById('s1').innerText = data.s1;
    document.getElementById('s2').innerText = data.s2;
    document.getElementById('s3').innerText = data.s3;

  } catch {
    document.getElementById('status').innerText = "❌ OFFLINE";
  }
}

setInterval(fetchData, 1000);
fetchData();
