# feng-aqua

# Cambodia Aquaculture Resilience Prioritization Pilot

A static HTML and JavaScript prototype of the pilot proposed in [assessment.md](assessment.md).

**All commune records, scores and hazard levels are invented for demonstration.** They must not guide real decisions.

## Features
- Ranked communes using `exposure + hazard + sensitivity - response capacity`
- Hazard scenarios and province filter
- Recommended action, responsible organization and data-freshness label
- Six-step verification workflow, saved in your browser only
- CSV export and the full assessment

## Run locally
Open `index.html` in a browser. No install or build step is needed.

## Deploy to GitHub Pages
1. Create a new GitHub repository.
2. Upload the contents of this folder so `index.html` is at the repository root.
3. Go to **Settings > Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. After a few minutes the site is at `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`.

From the command line:

    git init
    git add .
    git commit -m "Add aquaculture pilot prototype"
    git branch -M main
    git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
    git push -u origin main

## Edit
Sample data, scenarios and actions are at the top of `app.js`. The assessment page is embedded in `index.html`; editing `docs/assessment.md` does not update it automatically.

## Before real use
- Confirm reuse terms with OD Mekong: the assessment says the dataset license is unspecified.
- Do not commit household or farm-level data to a public repository.
- The page does no authentication and has no shared database.
