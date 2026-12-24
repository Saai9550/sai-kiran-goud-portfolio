# Sai Kiran Goud: portfolio

Plain HTML, CSS and JavaScript. No build step.

    index.html
    assets/style.css
    assets/script.js
    assets/resume.pdf    <- add this
    assets/profile.png   <- add this (cut-out photo, transparent background)
    assets/logos/        <- optional: amazon, nykaa, tatacliq, flipkart, myntra (.png)

## Add or replace your resume or photo
Upload the file into `assets/` with exactly that name (lowercase). No code changes.
Without a resume, the button reads "Request resume". Without a photo, initials show.

## Upload to GitHub
1. Unzip on your computer.
2. Open https://github.com/Saai9550/sai-kiran-goud-portfolio
3. Keep a copy of the old site: Code > Download ZIP.
4. Add file > Upload files. Drag in `index.html`, `README.md` and the `assets` folder. Commit.

## Deploy on Vercel
A linked repository redeploys on commit. In project settings use Framework Preset "Other",
no build command, and the repository root as Root Directory. If the old site used a framework
(there is a package.json), delete the old files first.

## Notes
- The contact form opens the visitor's email app; it does not send from the site.
- The download button appears only over http(s), not when index.html is opened from disk.
