// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: orange; icon-glyph: magic;
// ============================================
// AUTO ROTATING DUTY WIDGET
// Duty → Night Off → Ordin → Ordin
// Ordin becomes OFF on Sat/Sun/Holidays
// ============================================

// ---------- CONFIG ----------
const START_DATE = "2026-05-21"; // Your Duty start date
const ROTATION = ["Duty", "Night Off", "Ordin", "Ordin"];

// Myanmar holidays
const HOLIDAYS = [
  "2026-05-27",
  "2026-05-28"
];

// ---------- HELPERS ----------
function formatDate(d) {
  return d.toISOString().split("T")[0];
}

function prettyDate(d) {
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    day: "2-digit",
    month: "short"
  });
}

function daysBetween(a, b) {
  return Math.floor((b - a) / (1000 * 60 * 60 * 24));
}

// ---------- DUTY LOGIC ----------
function getDutyStatus(dateObj) {

  let start = new Date(START_DATE);
  let diff = daysBetween(start, dateObj);

  let cycleIndex = ((diff % 4) + 4) % 4;
  let status = ROTATION[cycleIndex];

  let day = dateObj.getDay();
  let dateStr = formatDate(dateObj);

  // Ordin becomes OFF on weekends/holidays
  if (
    status === "Ordin" &&
    (
      day === 0 || // Sunday
      day === 6 || // Saturday
      HOLIDAYS.includes(dateStr)
    )
  ) {
    status = "Off";
  }

  return status;
}

// ---------- DATES ----------
let today = new Date();

let tomorrow = new Date();
tomorrow.setDate(today.getDate() + 1);

// ---------- STATUS ----------
let todayStatus = getDutyStatus(today);
let tomorrowStatus = getDutyStatus(tomorrow);

// ---------- WIDGET ----------
let w = new ListWidget();

w.backgroundColor = new Color("#111111");

// TODAY DATE
let row1 = w.addStack();

let d1 = row1.addText(prettyDate(today));
d1.font = Font.boldSystemFont(12);
d1.textColor = new Color("#9e9e9e");

w.addSpacer(4);

// TODAY STATUS
let row2 = w.addStack();

let s1 = row2.addText(todayStatus);
s1.font = Font.boldSystemFont(22);
s1.textColor = Color.white();

w.addSpacer(3);

// TOMORROW
let row3 = w.addStack();

let s2 = row3.addText("Tmr: " + tomorrowStatus);
s2.font = Font.systemFont(11);
s2.textColor = new Color("#8a8a8a");

// ---------- DONE ----------
Script.setWidget(w);
w.presentSmall();
Script.complete();