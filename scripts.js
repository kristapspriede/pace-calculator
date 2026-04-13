function parseDecimal(val) {
  return parseFloat(String(val).replace(',', '.'));
}

function onPaceChange() {
  const min = parseFloat(document.getElementById("a-min").value) || 0;
  const sec = parseFloat(document.getElementById("a-sec").value) || 0;
  const totalMin = min + sec / 60;

  const speedEl = document.getElementById("b-speed");
  const marathonEl = document.getElementById("marathon-result");
  const halfMarathonEl = document.getElementById("half-marathon-result");
  const tenKEl = document.getElementById("10k-result");
  const fiveKEl = document.getElementById("5k-result");

  if (totalMin <= 0) {
    speedEl.value = "";
    marathonEl.textContent = "—";
    halfMarathonEl.textContent = "—";
    tenKEl.textContent = "—";
    fiveKEl.textContent = "—";
    return;
  }

  const speed = 60 / totalMin;
  speedEl.value = speed.toFixed(2);
  marathonEl.textContent = formatDistance(totalMin, 42.195);
  halfMarathonEl.textContent = formatDistance(totalMin, 21.1);
  tenKEl.textContent = formatDistance(totalMin, 10);
  fiveKEl.textContent = formatDistance(totalMin, 5);
}

function onSpeedChange() {
  const spd = parseDecimal(document.getElementById("b-speed").value);
  const minEl = document.getElementById("a-min");
  const secEl = document.getElementById("a-sec");
  const marathonEl = document.getElementById("marathon-result");
  const halfMarathonEl = document.getElementById("half-marathon-result");
  const tenKEl = document.getElementById("10k-result");
  const fiveKEl = document.getElementById("5k-result");

  if (!spd || spd <= 0) {
    minEl.value = "";
    secEl.value = "";
    marathonEl.textContent = "—";
    halfMarathonEl.textContent = "—";
    tenKEl.textContent = "—";
    fiveKEl.textContent = "—";
    return;
  }

  const totalSec = 3600 / spd;
  const m = Math.floor(totalSec / 60);
  const s = Math.round(totalSec % 60);
  minEl.value = m;
  secEl.value = String(s).padStart(2, "0");

  const totalMin = totalSec / 60;
  marathonEl.textContent = formatDistance(totalMin, 42.195);
  halfMarathonEl.textContent = formatDistance(totalMin, 21.1);
  tenKEl.textContent = formatDistance(totalMin, 10);
  fiveKEl.textContent = formatDistance(totalMin, 5);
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
