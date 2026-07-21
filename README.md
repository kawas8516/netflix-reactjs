# Netflix Clone (React)

A Netflix-style movie browsing app built with React and Vite. Search a catalog of movies by name, genre, director, or cast, and click a card to view details in a modal.

## Features

- Live search across movie name, genre, director, and cast
- Responsive movie grid with poster cards
- Detail modal for the selected movie
- "No movies found" state when a search yields no results

## Tech Stack

- [React 19](https://react.dev/)
- [Vite](https://vite.dev/) for dev server and build
- [ESLint](https://eslint.org/) for linting

## Getting Started

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Lint the project:

```bash
npm run lint
```

## Project Structure

```
src/
├── App.jsx              # Main app: search state and movie grid
├── App.css
├── index.css
├── main.jsx             # React entry point
├── components/
│   ├── MovieCard.jsx    # Movie poster card
│   └── MovieModal.jsx   # Movie detail modal
├── data/
│   └── movies.js        # Movie data source
└── assets/              # Images (hero, icons)
```
