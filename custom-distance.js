function parseDecimal(val) {
  return parseFloat(String(val).replace(',', '.'));
}

function getPaceMin() {
  const min = parseFloat(document.getElementById("a-min").value) || 0;
  const sec = parseFloat(document.getElementById("a-sec").value) || 0;
  return min + sec / 60;
}

function getDistance() {
  return parseDecimal(document.getElementById("distance").value) || 0;
}

function updateResult(totalMin) {
  const dist = getDistance();
  const resultEl = document.getElementById("custom-result");
  if (totalMin <= 0 || dist <= 0) {
    resultEl.textContent = "—";
    return;
  }
  resultEl.textContent = formatDistance(totalMin, dist);
}

function onPaceChange() {
  const totalMin = getPaceMin();
  const speedEl = document.getElementById("b-speed");

  if (totalMin <= 0) {
    speedEl.value = "";
    document.getElementById("custom-result").textContent = "—";
    return;
  }

  speedEl.value = (60 / totalMin).toFixed(2);
  updateResult(totalMin);
}

function onSpeedChange() {
  const spd = parseDecimal(document.getElementById("b-speed").value);
  const minEl = document.getElementById("a-min");
  const secEl = document.getElementById("a-sec");

  if (!spd || spd <= 0) {
    minEl.value = "";
    secEl.value = "";
    document.getElementById("custom-result").textContent = "—";
    return;
  }

  const totalSec = 3600 / spd;
  const m = Math.floor(totalSec / 60);
  const s = Math.round(totalSec % 60);
  minEl.value = m;
  secEl.value = String(s).padStart(2, "0");
  updateResult(totalSec / 60);
}

function calculate() {
  const totalMin = getPaceMin();
  updateResult(totalMin);
}

function formatDistance(totalMin, distance) {
  const totalSec = Math.round(totalMin * distance * 60);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return (
    h + ":" + String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0")
  );
}
