# Learning Hub

Personal study notes and flashcards. Spine: the free
[FDE roadmap](https://github.com/amitshekhariitbhu/forward-deployed-engineer-roadmap).

Open `index.html` (double-click works). Progress and notes live in your browser's localStorage.

## Layout
| Path | What |
|---|---|
| `index.html` | Roadmap steps 0-14: Must (max 3 links), My notes, Additional (collapsed) |
| `assets/data.js` | Steps and links. Edit here to pick Must items |
| `flashcards.html` | Hint first, then answer. Missed cards return sooner |
| `decks/*.js` | One deck per course |
| `courses/<name>/` | Chapter notes pages |

## Add a course
1. Add a notes page under `courses/<name>/`, link `../../assets/style.css` and `notes.js`.
2. Add a deck in `decks/<name>.js` and a `<script>` line in `flashcards.html`.
3. Link the page from the right step in `assets/data.js`.

## Note
Keep this repo private. Notes from paid courses follow the lesson closely. Rewrite in your own words before sharing.
