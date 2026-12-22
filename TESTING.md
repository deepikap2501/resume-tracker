# SkillMatch Manual Testing Notes

Use these cases after opening `index.html` in a browser.

| ID | Test | Expected result |
|---|---|---|
| T01 | Click Analyse with both fields empty | A validation message is displayed. |
| T02 | Enter only resume text | A validation message is displayed. |
| T03 | Enter only job-description text | A validation message is displayed. |
| T04 | Include all extracted requirements in the resume | Score is 100%. |
| T05 | Include none of the extracted requirements | Score is 0%. |
| T06 | Use the phrase `machine learning` in both texts | The phrase is treated as one known skill. |
| T07 | Analyse multiple job descriptions with recurring gaps | The history summary counts recurring missing terms. |
| T08 | Reload the browser page after analysis | The saved skill-gap history remains visible. |

The score depends on the extracted requirements and their weights. Use the same test text when comparing expected and actual results.
