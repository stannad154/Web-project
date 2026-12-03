"use strict";

const readingButton = document.querySelector("#reading-toggle");
const readingNote = document.querySelector("#chart-reading");
const highlightButton = document.querySelector("#highlight-toggle");
const keyFinding = document.querySelector("#key-finding");
const initialReading = readingNote.textContent;
let readingExpanded = false;
let findingHighlighted = false;

function toggleChartReading() {
  readingExpanded = !readingExpanded;
  readingNote.textContent = readingExpanded
    ? "Each dot represents one observation in the 2019 country-level study sample. Read GDP per capita along the horizontal axis and life expectancy in years along the vertical axis. Income values are widely spread: using log GDP in the regression compresses large values and compares proportional income differences. This chart keeps the original linear axis; the pattern shows association, not causation."
    : initialReading;
  readingButton.textContent = readingExpanded ? "Show Short Summary" : "How to Read This Chart";
  readingButton.setAttribute("aria-expanded", String(readingExpanded));
}

function toggleKeyFinding() {
  findingHighlighted = !findingHighlighted;
  keyFinding.style.backgroundColor = findingHighlighted ? "var(--finding-highlight)" : "";
  keyFinding.style.borderLeftColor = findingHighlighted ? "var(--accent)" : "";
  highlightButton.textContent = findingHighlighted ? "Remove Highlight" : "Highlight Key Finding";
  highlightButton.setAttribute("aria-pressed", String(findingHighlighted));
}

readingButton.addEventListener("click", toggleChartReading);
highlightButton.addEventListener("click", toggleKeyFinding);
