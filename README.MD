# rmtDev — Remote Developer Job Finder

A clean, fast, and fully client-side job board for remote developer positions. Search through thousands of listings, sort results, bookmark favorites, and share direct links to any job — all without a backend.

![Main Screenshot](./assets/images/screenshot1.png)

---

## Features

- **Smart Search** — Type any keyword (technology, role, company) and instantly see matching jobs filtered by title, company, and description
- **Sort Results** — Toggle between _Relevant_ and _Recent_ to order listings by relevance score or posting date
- **Pagination** — Navigate through all results 7 items at a time with back/forward page controls
- **Job Details Panel** — Click any listing to see full details: salary, location, duration, qualifications, and company reviews
- **Bookmarks** — Save jobs to a bookmark list that persists across page refreshes via `localStorage`
- **Deep Linking / Routing** — Every job has a shareable URL (`/#jobId`). Paste the link in a new tab and the correct job loads automatically

---

## Tech Stack

| Layer      | Technology                                    |
| ---------- | --------------------------------------------- |
| Markup     | HTML5 (semantic)                              |
| Styling    | CSS3 (custom properties, flexbox, animations) |
| Logic      | Vanilla JavaScript (ES Modules)               |
| Icons      | Font Awesome 6                                |
| Typography | Google Fonts — Inter                          |
| Data       | Local JSON (`assets/data/data.json`)          |

No frameworks, no build tools, no dependencies to install.

---

## Project Structure

```
project 4/
├── index.html
├── README.MD
├── .gitignore
└── assets/
    ├── css/
    │   └── index.css
    ├── js/
    │   ├── index.js            # Entry point — imports all modules
    │   ├── common.js           # Shared state, selectors, and helpers
    │   └── component/
    │       ├── Search.js       # Handles search form submission and filtering
    │       ├── JobList.js      # Renders job list and handles item clicks
    │       ├── jobListRender.js# Template rendering for job list items
    │       ├── jobDetails.js   # Renders full job detail panel
    │       ├── Sorting.js      # Sort by relevant / recent
    │       ├── pagination.js   # Page navigation logic
    │       ├── bookmarks.js    # Bookmark toggle and dropdown
    │       ├── router.js       # Hash-based routing on load/navigation
    │       ├── Storage.js      # localStorage read/write
    │       ├── Spinner.js      # Loading spinner component
    │       └── Error.js        # Error message display
    ├── data/
    │   └── data.json           # Job listings dataset
    └── images/
        ├── pattern.svg
        └── screenshot1.png
```

---

## Getting Started

Since this is a fully static project, you only need a local server to avoid CORS issues when fetching the JSON data.

### VS Code Live Server (recommended)

1. Open the project folder in [VS Code](https://code.visualstudio.com/)
2. Install the [Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer)
3. Right-click `index.html` → **Open with Live Server**
4. The app opens at `http://127.0.0.1:5500`

---

## How to Use

1. **Search** — Type a keyword in the search bar (e.g. `React`, `Python`, `Full-Stack`) and press Enter or click the search icon
2. **Browse results** — Scroll through the left panel; use the pagination buttons at the bottom to see more
3. **View details** — Click any job card to load full details in the right panel
4. **Sort** — Use the _Relevant_ / _Recent_ buttons above the list to reorder results
5. **Bookmark** — Open a job's detail view and click the bookmark icon to save it
6. **View bookmarks** — Hover over the _Bookmarks_ button in the top-right corner
7. **Share a job** — Copy the URL from your browser's address bar while viewing any job and send it to anyone

---

## Notes

- All data is local — no real API calls are made; the dataset is bundled inside `assets/data/data.json`
- Bookmarks are saved in the browser's `localStorage` and survive page refreshes
- The project uses native ES Modules (`type="module"`) and requires a modern browser (Chrome, Firefox, Edge, Safari — all current versions)
