// SkillMatch - app.js
// Handles input, report rendering and browser-local analysis history.

const HISTORY_KEY = "skillmatch-history";
const resumeBox = document.getElementById("resume");
const jobBox = document.getElementById("job");
const analyseButton = document.getElementById("analyse");
const resultPanel = document.getElementById("result");
const message = document.getElementById("message");
const historyPanel = document.getElementById("history-summary");

function loadHistory() {
  try {
    const saved = JSON.parse(localStorage.getItem(HISTORY_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

function saveHistory(history) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch (error) {
    message.textContent = "Browser storage is unavailable. The current analysis is still shown.";
    message.classList.add("error");
  }
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function renderSkillList(container, items, type) {
  if (!items.length) {
    container.appendChild(createElement("p", "", type === "matched"
      ? "No matched requirements were found."
      : "No missing requirements were found."));
    return;
  }

  const list = createElement("div", "skill-list");
  for (const item of items) {
    const chip = createElement("span", `skill-chip ${type}`);
    chip.appendChild(document.createTextNode(item.term + " "));
    const detail = createElement("small", "", `${item.category} · weight ${item.weight}`);
    chip.appendChild(detail);
    list.appendChild(chip);
  }
  container.appendChild(list);
}

function renderReport(report) {
  resultPanel.innerHTML = "";
  resultPanel.hidden = false;

  const top = createElement("div", "result-top");
  const scoreCard = createElement("div", "score-card");
  scoreCard.appendChild(createElement("span", "score-number", `${report.score}%`));
  scoreCard.appendChild(createElement("span", "score-label", "Match score"));
  scoreCard.appendChild(createElement("span", "verdict", report.verdict));

  const summary = createElement("article", "result-card");
  summary.appendChild(createElement("h3", "","Analysis summary"));
  summary.appendChild(createElement("p", "", "The score is the percentage of total requirement weight covered by the resume. Known skills carry weight 3; repeated job-description keywords carry weight 2 or 3."));
  const stats = createElement("div", "stats");
  [
    ["Requirements", report.totalRequirements],
    ["Matched", report.matched.length],
    ["Missing", report.missing.length],
    ["Matched weight", `${report.matchedWeight}/${report.totalWeight}`]
  ].forEach(([label, value]) => {
    const stat = createElement("span", "stat");
    stat.appendChild(createElement("strong", "", value));
    stat.appendChild(document.createTextNode(` ${label}`));
    stats.appendChild(stat);
  });
  summary.appendChild(stats);
  top.append(scoreCard, summary);
  resultPanel.appendChild(top);

  const grid = createElement("div", "match-grid");
  const matchedCard = createElement("article", "result-card");
  matchedCard.appendChild(createElement("h3", "", "Matched skills"));
  renderSkillList(matchedCard, report.matched, "matched");

  const missingCard = createElement("article", "result-card");
  missingCard.appendChild(createElement("h3", "", "Missing skills"));
  renderSkillList(missingCard, report.missing, "missing");

  const suggestionCard = createElement("article", "result-card");
  suggestionCard.appendChild(createElement("h3", "", "Suggestions"));
  const suggestions = suggestionsFor(report.missing);
  if (suggestions.length) {
    const list = createElement("ol", "suggestion-list");
    suggestions.forEach((item) => list.appendChild(createElement("li", "", item)));
    suggestionCard.appendChild(list);
  } else {
    suggestionCard.appendChild(createElement("p", "", "All extracted requirements were found in the resume."));
  }

  grid.append(matchedCard, missingCard);
  resultPanel.append(grid, suggestionCard);
}

function renderHistory(history) {
  historyPanel.innerHTML = "";
  const gaps = topMissingSkills(history);

  if (!gaps.length) {
    historyPanel.appendChild(createElement("p", "empty-state",
      "Your most frequent missing skills will appear here after you analyse job descriptions."));
    return;
  }

  const list = createElement("div", "history-list");
  gaps.forEach(([skill, count]) => {
    const item = createElement("div", "history-item");
    item.appendChild(createElement("strong", "", skill));
    item.appendChild(createElement("span", "", `Missing in ${count} ${count === 1 ? "analysis" : "analyses"}`));
    list.appendChild(item);
  });
  historyPanel.appendChild(list);
}

function updateCharacterCounts() {
  document.getElementById("resume-count").textContent = `${resumeBox.value.length} characters`;
  document.getElementById("job-count").textContent = `${jobBox.value.length} characters`;
}

resumeBox.addEventListener("input", updateCharacterCounts);
jobBox.addEventListener("input", updateCharacterCounts);

analyseButton.addEventListener("click", () => {
  const resumeText = resumeBox.value.trim();
  const jobText = jobBox.value.trim();

  if (!resumeText || !jobText) {
    message.textContent = "Please paste both your resume and the job description.";
    message.classList.add("error");
    resultPanel.hidden = true;
    return;
  }

  const report = analyzeResume(resumeText, jobText);
  const history = loadHistory();

  history.push({
    date: new Date().toISOString(),
    score: report.score,
    missing: report.missing
  });

  saveHistory(history);
  renderReport(report);
  renderHistory(history);
  message.textContent = "Analysis complete. Your resume text was not saved.";
  message.classList.remove("error");
});

renderHistory(loadHistory());
updateCharacterCounts();
