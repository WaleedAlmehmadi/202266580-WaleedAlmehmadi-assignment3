# Technical Documentation

## Overview
This Assignment 3 project is a static portfolio website enhanced with advanced front-end functionality. It builds on the previous assignment by adding a live external API, more advanced conditional logic, additional application state, and stronger validation rules.

## Architecture
- `index.html` contains the page structure and semantic sections.
- `css/styles.css` contains layout, theming, responsive behavior, transitions, and card styling.
- `js/script.js` controls application state, API calls, timer updates, project rendering, filtering logic, and form validation.
- `docs/` contains assignment documentation.

## External API Integration
### GitHub Portfolio Data
- The website sends `fetch()` requests to the GitHub REST API:
  - `https://api.github.com/users/cn7n`
  - `https://api.github.com/users/cn7n/repos?sort=updated&per_page=3`
- The section builds cards dynamically from the JSON response.
- The interface displays profile information and the latest public repositories.
- If the request fails or GitHub returns a rate-limit response, the interface shows a stable fallback card and a user-friendly error message.

## Complex Logic
### Project Search, Filter, Sort, and Prioritization
- Project data is stored in a JavaScript array of objects.
- Users can:
  - search by typing keywords
  - filter by category
  - sort by title or date
- After filtering and sorting, the app applies one extra rule:
  - projects closest to the selected visitor level are prioritized higher in the final rendered list
- This creates multi-step logic instead of a single simple action.

### Visitor Level Rules
- The visitor can choose `beginner`, `intermediate`, or `advanced`.
- Based on the selected level:
  - the recommended message changes
  - the highlighted difficulty track changes
  - project ordering changes to better match the visitor's level

### Visit Timer
- A timer starts when the page loads.
- JavaScript updates the timer every second.
- The timer displays elapsed time in `MM:SS` format.

## State Management
The project stores key UI state in `localStorage`:
- `portfolio-theme`
- `portfolio-visitor-name`
- `portfolio-experience-level`
- `portfolio-login-state`

Saved state is restored on page load so the interface remains consistent between visits.

### State Behaviors
- Theme toggle switches between light and dark mode.
- Visitor name updates the greeting badge.
- Visitor level updates recommendation text and project priority.
- Login/logout simulation changes the displayed status label.

## Form Validation
The contact form validates several rules before it accepts the submission:
- name must contain at least 2 characters
- email must match a basic email pattern
- a subject option must be selected
- message must contain at least 20 characters
- confirmation checkbox must be checked

If validation fails:
- the related field is highlighted when applicable
- a clear message explains what needs to be fixed

If validation succeeds:
- a success message is shown
- the form resets

## Performance Considerations
- The website remains lightweight and does not depend on heavy images.
- Reusable CSS classes reduce repeated styling code.
- Project cards and repository cards are generated from data rather than duplicated manually.
- The site works as a simple static page with no build process or backend.

## Responsive Design
- Mobile navigation appears on smaller screens.
- Grid layouts collapse into one column on tablets and phones.
- Buttons and control groups stack vertically on narrow screens for better usability.

## Browser Compatibility
Target browsers:
- Google Chrome
- Microsoft Edge
- Mozilla Firefox

## Running the Project
Open `index.html` in a browser or serve the repository with a local static server such as VS Code Live Server.
