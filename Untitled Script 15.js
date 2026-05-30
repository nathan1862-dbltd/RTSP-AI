// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: gray; icon-glyph: magic;
// Mini Calendar – Apple Style (Centered, Compact, Weekends + Myanmar Holidays dimmed)

// ================= COLORS =================
const bg = new Color("#1c1c1e")
const accent = new Color("#ff3b30")
const text = Color.white()
const muted = new Color("#8e8e93")
const dimmed = new Color("#6e6e73")

// ================= WIDGET =================
const widget = new ListWidget()
widget.backgroundColor = bg
widget.setPadding(0, 0, 0, 0)

// ================= LAYOUT =================
const CELL = 16
const GAP = 3
const ROW_GAP = 2

// ================= DATE =================
const now = new Date()
const year = now.getFullYear()
const month = now.getMonth()
const today = now.getDate()

const months = ["JANUARY","FEBRUARY","MARCH","APRIL","MAY","JUNE","JULY","AUGUST","SEPTEMBER","OCTOBER","NOVEMBER","DECEMBER"]
const days = ["S","M","T","W","T","F","S"]

// ================= MYANMAR HOLIDAYS 2026 =================
const HOLIDAYS = {
  "2026-01-01": true,
  "2026-01-02": true,
  "2026-01-04": true,
  "2026-02-12": true,
  "2026-02-13": true,
  "2026-02-16": true,
  "2026-02-17": true,
  "2026-03-02": true,
  "2026-03-27": true,
  "2026-04-12": true,
  "2026-04-13": true,
  "2026-04-14": true,
  "2026-04-15": true,
  "2026-04-16": true,
  "2026-04-17": true,
  "2026-04-18": true,
  "2026-04-19": true,
  "2026-04-30": true,
  "2026-05-01": true,
  "2026-07-19": true,
  "2026-10-26": true,
  "2026-10-27": true,
  "2026-11-23": true,
  "2026-11-24": true,
  "2026-12-25": true
}

// ================= HELPERS =================
function fmt(y, m, d) {
  return `${y}-${String(m+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`
}
function isWeekend(col) {
  return col === 0 || col === 6
}

// ================= CENTERING WRAPPER =================
widget.addSpacer()

const centerStack = widget.addStack()
centerStack.layoutVertically()
centerStack.centerAlignContent()

centerStack.addSpacer()

const card = centerStack.addStack()
card.layoutVertically()
card.centerAlignContent()
card.setPadding(8, 8, 8, 8)

centerStack.addSpacer()
widget.addSpacer()

// ================= MONTH =================
let monthTxt = card.addText(months[month])
monthTxt.font = Font.boldSystemFont(13)
monthTxt.textColor = accent
monthTxt.centerAlignText()

card.addSpacer(3)

// ================= WEEK HEADER =================
let weekRow = card.addStack()
weekRow.centerAlignContent()

for (let i = 0; i < 7; i++) {
  let cell = weekRow.addStack()
  cell.size = new Size(CELL, CELL)
  cell.centerAlignContent()

  let t = cell.addText(days[i])
  t.font = Font.mediumSystemFont(9)
  t.textColor = muted

  if (i < 6) weekRow.addSpacer(GAP)
}

card.addSpacer(3)

// ================= CALENDAR GRID =================
const firstDay = new Date(year, month, 1).getDay()
const totalDays = new Date(year, month + 1, 0).getDate()

let dateNum = 1

for (let r = 0; r < 6; r++) {
  let row = card.addStack()
  row.centerAlignContent()

  for (let c = 0; c < 7; c++) {

    let cell = row.addStack()
    cell.size = new Size(CELL, CELL)
    cell.centerAlignContent()

    if ((r === 0 && c < firstDay) || dateNum > totalDays) {
      cell.addText(" ")
    } else {

      const key = fmt(year, month, dateNum)
      const weekend = isWeekend(c)
      const holiday = HOLIDAYS[key] === true

      if (dateNum === today) {
        cell.backgroundColor = accent
        cell.cornerRadius = CELL / 2

        let t = cell.addText(String(dateNum))
        t.font = Font.boldSystemFont(9)
        t.textColor = Color.white()

      } else {

        let t = cell.addText(String(dateNum))
        t.font = Font.systemFont(9)

        if (weekend || holiday) {
          t.textColor = dimmed
        } else {
          t.textColor = text
        }
      }

      dateNum++
    }

    if (c < 6) row.addSpacer(GAP)
  }

  if (r < 5) card.addSpacer(ROW_GAP)
}

// ================= AUTO REFRESH =================
widget.refreshAfterDate = new Date(Date.now() + 60 * 60 * 1000)

// ================= OUTPUT =================
Script.setWidget(widget)
widget.presentSmall()
Script.complete()