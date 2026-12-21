# SocialPulse Dashboard
A responsive single-page social media dashboard built with HTML5, CSS3 and
vanilla JavaScript. All data comes from the JSONPlaceholder REST API.

**Live demo:** https://mahtabaheravi.github.io/SocialPulse-Dashboard/
## Features
- Posts feed with author names, loading state and error handling
- Live title search and author filter (combined, no extra API calls)
- Post details page with comments
- Users directory and user profiles with their posts
- Todo tracker with counters and status filters
- Bonus: favorite posts and dark/light theme saved in localStorage
- Responsive layout for phone, tablet and desktop

## Tech
HTML5, CSS3 (Flexbox and Grid), vanilla ES6+ JavaScript, fetch API.
No frameworks or libraries.

## Project structure
    social-dashboard/
    ├── index.html
    ├── css/style.css
    └── js/
        ├── api.js     (fetch helper and endpoints)
        ├── posts.js   (posts, filters, details, favorites)
        ├── users.js   (users and profiles)
        ├── todos.js   (todos, counters, filters)
        └── app.js     (navigation, theme, startup)

## Run locally
Open `index.html` with the VS Code Live Server extension.

## API
https://jsonplaceholder.typicode.com
