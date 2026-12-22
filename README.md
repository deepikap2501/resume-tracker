# SkillMatch – Smart Resume and Job Description Analyzer

### Using Keyword Matching and Skill-Gap Tracking

## 📌 About the Project

SkillMatch is a simple, privacy-friendly web application that compares a candidate's resume with a job description using keyword matching and skill analysis.

It calculates a resume match percentage, identifies matched and missing skills, and provides suggestions to improve the resume.

The application also maintains a history of previous analyses and identifies frequently missing skills to help users understand which skills they should improve.

**The main objective is to help students prepare better resumes for internships and campus placements.**

## 🎯 Objectives

- Compare resumes with job descriptions.
- Extract important skills and keywords.
- Calculate a weighted resume match score.
- Identify matched and missing skills.
- Provide suggestions for improving skill gaps.
- Track frequently missing skills across multiple analyses.
- Protect user privacy by processing data locally in the browser.

## ✨ Features

1. **Resume Analysis:** Paste your resume and compare it with a job description.
2. **Match Percentage:** Get a score between 0% and 100%.
3. **Skill Identification:** View matched and missing skills.
4. **Skill-Gap Tracking:** Identify skills that are frequently missing.
5. **Improvement Suggestions:** Receive suggestions based on missing requirements.
6. **Privacy Protection:** Resume text is processed locally without uploading it to a server.
7. **Browser Storage:** Previous analysis records are stored using LocalStorage.
8. **Simple Interface:** Easy-to-use interface accessible through a web browser.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structure of the application |
| CSS3 | Styling and responsive layout |
| JavaScript | Keyword matching and analysis |
| LocalStorage | Saving analysis history |
| Git | Version control |
| GitHub | Project hosting and collaboration |

## ⚙️ How It Works

The application follows these steps:

1. User enters resume text.
2. User enters the job description.
3. The application normalizes both texts.
4. Important skills and repeated keywords are extracted.
5. Extracted requirements are compared with the resume.
6. A weighted match score is calculated.
7. Matched and missing skills are displayed.
8. Suggestions are generated for missing skills.
9. Analysis history is stored in browser LocalStorage.
10. Frequently missing skills are displayed.

## 📊 Match Score Calculation

The application uses a weighted keyword-matching approach.

**Formula:**

Match Score = (Matched Requirement Weight / Total Requirement Weight) × 100

### Match Categories

| Score | Result |
|---|---|
| 75–100% | Strong Match |
| 50–74% | Good Match |
| 0–49% | Needs Improvement |

Known skills receive a weight of 3, while repeated keywords receive a weight between 1 and 3.

## 📁 Project Structure

```text
SkillMatch/
│
├── index.html       # Main webpage
├── style.css        # Application styling
├── analyzer.js      # Skill extraction and scoring logic
├── app.js           # Application functionality and history
└── README.md        # Project documentation
```

## 🚀 How to Run the Project

### Step 1: Clone the Repository

```bash
git clone https://github.com/your-username/SkillMatch.git
```

### Step 2: Open the Project Folder

```bash
cd SkillMatch
```

### Step 3: Run the Application

Open `index.html` directly in any modern web browser.

You can use:
- Google Chrome
- Microsoft Edge
- Mozilla Firefox

### Step 4: Analyze Your Resume

1. Paste your resume into the first text box.
2. Paste the job description into the second text box.
3. Click **Analyse Match**.
4. View the match percentage.
5. Check matched skills and improvement suggestions.

No server installation, database configuration, or API key is required.

## 🔒 Privacy and Data Security

SkillMatch is designed with user privacy in mind.

- Resume analysis happens entirely inside the browser.
- Resume text is not uploaded to an external server.
- Resume text itself is not saved in browser storage.
- Only the analysis date, score, and missing skill names are stored in LocalStorage.
- Users can remove stored records by clearing the browser's site data.

## ⚠️ Limitations

- Uses keyword-based matching rather than advanced semantic understanding.
- May not recognize synonyms or differently written skill names.
- Does not directly read PDF or Word resumes.
- Uses a predefined skill dictionary.
- Does not evaluate the actual quality of projects or work experience.
- Match scores are estimates and do not guarantee ATS selection or recruitment.

## 🔮 Future Enhancements

- Support PDF and DOCX resume uploads.
- Introduce synonym recognition.
- Add advanced NLP-based text analysis.
- Improve skill extraction using machine learning.
- Add resume improvement recommendations.
- Introduce downloadable analysis reports.
- Add a clear-history option.
- Expand the skill dictionary to support more career domains.

## 🎓 Project Information

| Detail | Information |
|---|---|
| Project Name | SkillMatch |
| Project Type | Mini Project |
| Domain | Web Development |
| Department | Computer Science and Engineering |
| Institution | KPR Institute of Engineering and Technology |
| Academic Year | 2026–2027 |
| Language | HTML, CSS, JavaScript |

### 👩‍💻 Developed By

- Deepika P
- Ashia S
- Jyotsna S

### 📜 License

This project is developed for academic and educational purposes.

---

**SkillMatch – Helping Students Identify Skill Gaps and Prepare Better Resumes.**
