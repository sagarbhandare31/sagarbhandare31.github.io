# Sagar Bhandare — Unity Technical Lead Portfolio

Complete 2-page portfolio repository ready for Git and GitHub Pages.

## Repository Structure
```text
├── index.html               # Main portfolio page
├── assets/
│   ├── style.css            # Layout, dark theme & print styles
│   ├── portfolio-data.js    # Skills & featured projects (thumbnails, videos, screenshots, role bullets)
│   └── app.js               # Rendering, YouTube/MP4 embedder & modal logic
├── projects/                # Game thumbnails, screenshots & local videos
├── resume/                  # Place Sagar-Bhandare-Resume.pdf here
├── .gitignore
└── README.md
```

## Adding YouTube Videos & Screenshots to Any Project
Open `assets/portfolio-data.js` and edit any project object:
- **`video`**: Paste a YouTube link (e.g. `'https://www.youtube.com/watch?v=TgVXztpIi3A'`) or local `.mp4` path to show an embedded player inside that project's Details modal.
- **`screenshots`**: Place `.jpg` / `.png` / `.webp` images inside `projects/` and list their paths in `screenshots: ['projects/shot-1.jpg', 'projects/shot-2.jpg']` to display a clickable screenshot gallery directly below the YouTube video in that project's Details modal.
