# Kalinka Syndicate Website

A responsive, static company website built with HTML, CSS and vanilla JavaScript.

## Open in VS Code
1. Extract `Kalinka-Syndicate-Website.zip` to a folder on your laptop.
2. Open VS Code.
3. Select **File → Open Folder** and choose `Kalinka-Syndicate-Website`.
4. Open `index.html` in your browser, or install the **Live Server** extension and click **Go Live**.

## Project structure
```text
Kalinka-Syndicate-Website/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── assets/
│   ├── kalinka-logo.png
│   └── product and factory images...
└── README.md
```

## Upload to GitHub
1. Create a new empty repository on GitHub.
2. In VS Code, open **Terminal → New Terminal** in this project folder.
3. Run (replace the URL with your own GitHub repository URL):

```bash
git init
git add .
git commit -m "Initial Kalinka Syndicate website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

You can also use **Source Control** in VS Code to initialize the repository, commit and publish it.

## Important before publishing
- The contact form currently prepares an email using the visitor's email app. It does not save enquiries to a database or send them silently. Connect a backend or form service before launch if you need stored leads.
- Check the contact information and website spelling with the company before publishing.
- The profile PDF lists the website as `www.kalinkasydicate.com` on page 1 and `www.kalinkasyndicate.com` on page 22. Confirm the correct domain before adding it to the live site.
- Product photos and company details are sourced from the supplied Kalinka Syndicate company profile.
- This is a static front-end project. No build tools or paid libraries are required.
