# Assignment 3 - Advanced Portfolio Website
Waleed Almehmadi - 202266580

## Project Description
This project upgrades my portfolio from Assignment 2 into a more advanced web application. It adds external API integration, stronger JavaScript logic, more persistent state management, and improved validation while keeping the project simple to run as a static website.

## Main Features
- GitHub API integration that fetches live profile and repository data dynamically
- Friendly API error handling with a visible fallback message
- Project list rendered with JavaScript
- Combined project search, category filtering, and sorting
- Visitor level selector that changes recommendation messages and prioritizes projects
- Theme toggle with saved preference
- Saved visitor name with greeting update
- Simulated login/logout mode saved in `localStorage`
- Visit timer that updates while the user stays on the page
- Contact form with multi-step validation rules
- Responsive mobile navigation and reveal animations

## Technologies Used
- HTML5
- CSS3
- JavaScript
- GitHub REST API
- Google Fonts (`Manrope` and `Space Grotesk`)

## Folder Structure
```text
202266580-WaleedAlmehmadi-assignment3/
├── README.md
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── assets/
│   └── images/
├── docs/
│   ├── ai-usage-report.md
│   └── technical-documentation.md
└── .gitignore
```

## Setup Instructions
1. Clone or download the repository.
2. Open the folder in VS Code.
3. Open `index.html` directly in a browser, or run it with Live Server.
4. Make sure internet access is available if you want the GitHub section to load live data.

## Assignment 3 Requirements Covered
- API Integration: the GitHub section fetches live profile and repository data and shows an error fallback if loading fails.
- Complex Logic: projects are searched, filtered, and sorted together, then re-prioritized based on the selected visitor skill level.
- State Management: theme, visitor name, visitor level, and login status are stored in `localStorage`.
- Performance: the project stays lightweight, uses no large image assets, and keeps CSS and JavaScript organized in single reusable files.
- Code Quality: structure is clear, logic is separated, validation is readable, and important areas include comments.
- Documentation: README, technical documentation, and AI usage report are included in `docs/`.

## AI Usage Summary
AI tools were used for implementation support, debugging, and documentation refinement. All generated suggestions were reviewed, modified, and integrated manually. Full details are in `docs/ai-usage-report.md`.

## Testing Notes
- Tested as a static front-end website with no backend required.
- Recommended browsers: Chrome, Edge, and Firefox.
- The GitHub section depends on network access in the browser.

## Optional Deployment
Add your GitHub Pages or Netlify link here after deployment.
