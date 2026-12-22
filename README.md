# SkillMatch — Smart Resume and Job Description Analyzer

SkillMatch is a browser-based mini project that compares pasted resume text with a job description. It calculates a weighted keyword match score, identifies matched and missing skills, suggests ways to demonstrate missing skills, and tracks recurring skill gaps across saved analyses.

> **Privacy:** Analysis runs in the browser. Resume and job-description text are not sent to a server and are not stored in browser history. Only each analysis date, score, and missing-skill list are stored in `localStorage` on the current device.

## Features

- Compare resume text with a job description.
- Normalise text before matching.
- Recognise a predefined dictionary of technical and soft skills.
- Give known skills a weight of **3**.
- Detect repeated job-description words and assign a weight from **2 to 3**.
- Calculate a transparent weighted match score.
- Display matched skills, missing skills, and improvement suggestions.
- Track the five most frequently missing requirements across analyses.
- Save analysis history locally in the browser.
- Responsive interface for desktop and mobile screens.
- No server, database, API key, package installation, or paid service required.

## Technology

- HTML5
- CSS3
- Vanilla JavaScript (ES2015+)
- Browser `localStorage`

## Project structure

```text
SkillMatch/
├── index.html       # Page structure and input fields
├── style.css        # Responsive user interface
├── analyzer.js      # Skill dictionary, extraction and scoring logic
├── app.js           # UI events, report rendering and local history
├── README.md        # Project documentation
├── LICENSE          # MIT License
└── .gitignore       # Files excluded from Git
```

## Run locally

No installation is needed.

1. Download or clone this repository.
2. Open the project folder.
3. Double-click `index.html` to open it in Chrome, Edge, or Firefox.
4. Paste your resume text into the first box.
5. Paste the target job description into the second box.
6. Select **Analyse match**.
7. Review the score, matched skills, missing skills, and suggestions.
8. Analyse more job descriptions to build the skill-gap history.

You can also open the folder in Visual Studio Code and use the **Live Server** extension if you prefer a local development server. Live Server is optional.

## How the score works

The application extracts requirements from the job description in two passes:

1. **Known skills:** Each skill found in the built-in skill dictionary receives a weight of 3.
2. **Repeated keywords:** Other words with at least three characters are counted, excluding the stop-word list and pure numbers. A word repeated at least twice is included with a weight capped at 3.

Each requirement is checked against the normalised resume text.

```text
Match Score =
(Sum of weights of matched requirements
 / Sum of weights of all requirements) × 100
```

The score is rounded to a whole number.

| Score | Verdict | Interpretation |
|---|---|---|
| 75–100 | Strong match | The resume covers most extracted requirements. |
| 50–74 | Good match | Review and address the missing requirements. |
| 0–49 | Needs improvement | Focus on the main missing requirements. |

If the job description contains no extracted requirements, the score is 0.

## Skill-gap history

After each analysis, SkillMatch stores the following information in the browser:

- Analysis date
- Match score
- Missing requirement names and categories

The history summary counts how often each requirement was missing and displays the five most frequent gaps. The data is local to the browser and device. It is not synchronised across devices.

To remove saved history, clear this site's browser storage (site data/local storage) in your browser settings or developer tools.

## Testing checklist

Try these manual checks:

| Test | Input / action | Expected behaviour |
|---|---|---|
| Empty resume | Leave resume blank and analyse | Validation message appears |
| Empty job description | Leave job description blank and analyse | Validation message appears |
| Full match | Include all extracted job requirements in resume | Score should be 100% |
| No match | Use a resume with none of the extracted requirements | Score should be 0% |
| Phrase matching | Include `machine learning` in both texts | Phrase is matched as one skill |
| Skill categories | Include `Python`, `SQL`, and `teamwork` | Skills appear with their categories |
| History | Analyse multiple job descriptions | Repeated missing skills are counted |
| Persistence | Reload the page after analysis | Skill-gap history remains |

## Limitations

- Matching is based on exact keywords and phrases; it does not understand meaning.
- Synonyms and alternate spellings may not be recognised.
- The skill dictionary is fixed and must be updated manually to add skills.
- It accepts pasted text only; PDF and Word resume parsing are not included.
- It does not evaluate project quality, experience depth, or candidate suitability.
- It is an educational prototype, not a replica of any commercial ATS.
- A keyword score does not guarantee an interview or job offer.

## Possible future improvements

- Add configurable skill categories and synonyms.
- Support PDF and DOCX text extraction.
- Add exportable analysis reports.
- Add charts for skill-gap trends.
- Improve phrase matching and language support.
- Add user-controlled history management.

## GitHub Pages deployment

1. Create a **public** repository on GitHub, for example `SkillMatch`.
2. Upload all project files while preserving the folder structure.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then save.
6. Wait for GitHub Pages to publish the site. The published address will appear in the Pages settings.

Because this is a static website, no backend deployment is required.

## Academic project details

**Project title:** SkillMatch: Smart Resume and Job Description Analyzer Using Keyword Matching and Skill-Gap Tracking  
**Institution:** KPR Institute of Engineering and Technology  
**Academic year:** 2026–2027  
**Project type:** Mini Project

## Disclaimer

SkillMatch is intended for educational use and personal resume improvement. Its score is a simple keyword-overlap indicator. It should not be treated as an actual ATS result or as a hiring decision.

## License

This project is released under the MIT License. See [`LICENSE`](LICENSE).
