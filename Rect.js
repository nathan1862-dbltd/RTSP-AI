// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: light-gray; icon-glyph: magic;
// ===================================================
// RECTANGULAR FULL-INFO WIDGET (SCRIPTABLE)
// Hospital + Tomorrow Date + Duty Type + Next Duty
// DATE TEXT = LIGHTER BLACK (#444444)
// ===================================================

// ---- Hospital rules ----
function getHospitalFor(date) {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  if (m === 11 && d >= 12 && d <= 25) return "NOGH";
  return "TGH";
}

// ---- Duty calendar ----
const CAL_DATA = {
  "2025-11-25": "DAY Duty",
  "2025-11-26": "Off",
  "2025-11-27": "DAY Duty",
  "2025-11-28": "24hr Duty",
  "2025-11-29": "Off",
  "2025-11-30": "DAY Duty",
  "2025-12-01": "DAY Duty",
  "2025-12-02": "24hr Duty",
  "2025-12-03": "Off",
  "2025-12-04": "DAY Duty",
  "2025-12-05": "DAY Duty",
  "2025-12-06": "DAY Duty",
  "2025-12-07": "24hr Duty",
  "2025-12-08": "Off",
  "2025-12-09": "DAY Duty",
  "2025-12-10": "DAY Duty",
  "2025-12-11": "DAY Duty",
  "2025-12-12": "24hr Duty",
  "2025-12-13": "Off",
  "2025-12-14": "Off",
  "2025-12-15": "DAY Duty",
  "2025-12-16": "24hr Duty",
  "2025-12-17": "Off",
  "2025-12-18": "DAY Duty",
  "2025-12-19": "DAY Duty",
  "2025-12-20": "24hr Duty",
  "2025-12-21": "Off",
  "2025-12-22": "DAY Duty",
  "2025-12-23": "DAY Duty",
  "2025-12-24": "24hr Duty",
  "2025-12-25": "Off",
  "2025-12-26": "Off",
  "2025-12-27": "DAY Duty",
  "2025-12-28": "24hr Duty",
  "2025-12-29": "Off",
  "2025-12-30": "DAY Duty",
  "2025-12-31": "DAY Duty"
};

// ---- Helper formatting ----
function keyFor(d) {
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}

function formatDisplay(d) {
  const dow = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][d.getDay()];
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return `${dow} ${d.getDate()} ${months[d.getMonth()]}`;
}

function dutyLabel(type) {
  if (type === "day") return "Day Duty";
  if (type === "night") return "Night Duty";
  if (type === "night_off") return "Night Off";
  return "Off Day";
}

// ---- Tomorrow ----
let today = new Date();
today.setHours(0,0,0,0);

let tomorrow = new Date(today);
tomorrow.setDate(today.getDate() + 1);

const tKey = keyFor(tomorrow);
const dutyType = CAL_DATA[tKey] || "off";
const dutyText = dutyLabel(dutyType);

// ---- Hospital for tomorrow ----
const hospital = getHospitalFor(tomorrow);

// ---- Find next duty ----
function getNextDuty(afterDate) {
  let d = new Date(afterDate);
  for (let i = 0; i < 60; i++) {
    d.setDate(d.getDate() + 1);
    let k = keyFor(d);
    if (CAL_DATA[k] && CAL_DATA[k] !== "night_off") return new Date(d);
  }
  return null;
}

let nextDutyDate = getNextDuty(tomorrow);
let nextDutyText = nextDutyDate ? formatDisplay(nextDutyDate) : "None";

// ===================================================
// BUILD RECTANGULAR WIDGET
// ===================================================

const W = new ListWidget();
W.backgroundColor = Color.black();
W.setPadding(14, 14, 14, 14);


// Date (lighter black)
W.addSpacer(3);
let t2 = W.addText(formatDisplay(tomorrow));
t2.font = Font.semiboldSystemFont(16);
t2.textColor = new Color("#777777");   // ⭐ lighter black

// Duty type (bold and dark)
W.addSpacer(4);
let t3 = W.addText(dutyText);
t3.font = Font.heavySystemFont(20);
t3.textColor = Color.white();

// Next duty (footer)
W.addSpacer(6);
let t4 = W.addText("Next: " + nextDutyText);
t4.font = Font.systemFont(10);
t4.textColor = new Color("#777777");

// Render
if (!config.runsInWidget) { await W.presentSmall(); }
Script.setWidget(W);
Script.complete();