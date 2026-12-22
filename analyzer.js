// SkillMatch - analyzer.js
// Keyword extraction, weighted matching, suggestions and skill-gap history.

const SKILL_DICTIONARY = {
  "javascript": "Language",
  "python": "Language",
  "java": "Language",
  "c++": "Language",
  "c#": "Language",
  "c": "Language",
  "sql": "Database",
  "mysql": "Database",
  "mongodb": "Database",
  "html": "Web",
  "css": "Web",
  "react": "Web",
  "node.js": "Web",
  "express": "Web",
  "rest api": "Web",
  "bootstrap": "Web",
  "git": "Tool",
  "github": "Tool",
  "docker": "Tool",
  "aws": "Tool",
  "linux": "Tool",
  "machine learning": "Concept",
  "data structures": "Concept",
  "algorithms": "Concept",
  "object oriented programming": "Concept",
  "unit testing": "Concept",
  "communication": "Soft skill",
  "teamwork": "Soft skill",
  "problem solving": "Soft skill"
};

const STOP_WORDS = new Set([
  "and", "the", "for", "with", "you", "are", "our", "will", "this", "that",
  "have", "from", "your", "who", "can", "etc", "able", "good", "strong",
  "experience", "work", "team", "years", "role", "skills", "knowledge",
  "ability", "using", "job", "looking", "candidate", "must", "should",
  "preferred", "plus", "including", "based", "new", "need"
]);

/**
 * Normalise text while preserving technical terms such as C++, C# and Node.js.
 * Padding makes whole-term matching possible and prevents "java" matching
 * inside "javascript".
 */
function normalize(text) {
  const cleaned = String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9+#.\\s]/g, " ")
    .replace(/\\.+(?=\\s|$)/g, " ")
    .replace(/\\s+/g, " ")
    .trim();

  return " " + cleaned + " ";
}

function hasTerm(normalizedText, term) {
  return normalizedText.includes(" " + term + " ");
}

/**
 * Known skills receive weight 3. Other non-stop words repeated in the job
 * description receive a weight from 2 to 3.
 */
function extractRequirements(jobText) {
  const normalizedJob = normalize(jobText);
  const requirements = new Map();

  for (const [skill, category] of Object.entries(SKILL_DICTIONARY)) {
    if (hasTerm(normalizedJob, skill)) {
      requirements.set(skill, { weight: 3, category });
    }
  }

  const counts = new Map();
  for (const word of normalizedJob.trim().split(" ")) {
    if (word.length < 3 || STOP_WORDS.has(word) || /^\\d+$/.test(word)) {
      continue;
    }
    counts.set(word, (counts.get(word) || 0) + 1);
  }

  for (const [word, count] of counts) {
    if (count >= 2 && !requirements.has(word)) {
      requirements.set(word, {
        weight: Math.min(count, 3),
        category: "Keyword"
      });
    }
  }

  return requirements;
}

function verdictFor(score) {
  if (score >= 75) return "Strong match";
  if (score >= 50) return "Good match";
  return "Needs improvement";
}

function analyzeResume(resumeText, jobText) {
  const requirements = extractRequirements(jobText);
  const normalizedResume = normalize(resumeText);
  let totalWeight = 0;
  let matchedWeight = 0;
  const matched = [];
  const missing = [];

  for (const [term, info] of requirements) {
    totalWeight += info.weight;

    if (hasTerm(normalizedResume, term)) {
      matchedWeight += info.weight;
      matched.push({ term, category: info.category, weight: info.weight });
    } else {
      missing.push({ term, category: info.category, weight: info.weight });
    }
  }

  const score = totalWeight === 0
    ? 0
    : Math.round((matchedWeight / totalWeight) * 100);

  missing.sort((a, b) => b.weight - a.weight);

  return {
    score,
    verdict: verdictFor(score),
    matched,
    missing,
    totalRequirements: requirements.size,
    matchedWeight,
    totalWeight
  };
}

function suggestionsFor(missing) {
  return missing.slice(0, 5).map((item) =>
    `Show ${item.term} (${item.category}) in a project, course or certificate.`
  );
}

/** Return the five requirements most frequently missing across saved analyses. */
function topMissingSkills(history) {
  const counts = {};

  for (const entry of history) {
    for (const item of entry.missing || []) {
      counts[item.term] = (counts[item.term] || 0) + 1;
    }
  }

  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 5);
}

// Export for browser use and simple Node-based tests.
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    normalize, hasTerm, extractRequirements, verdictFor,
    analyzeResume, suggestionsFor, topMissingSkills
  };
}
