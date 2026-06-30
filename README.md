# Aranya Misra — Portfolio

Personal portfolio site for **Aranya Misra**, a Computer Science & Engineering undergrad at MIT World Peace University. Built with React and Vite as a single-page site with scroll-based navigation.

## Features

- **Hero** — animated typewriter intro and floating skill tags
- **About** — background, interests, and quick facts
- **Projects** — featured builds (NextUp, DataGenie, Precision Labs, Wellness Wave)
- **Experience** — achievements and competition highlights
- **Skills** — languages, frameworks, concepts, and tools
- **Beyond** — personal interests outside of code
- **Contact** — social links and email

Scroll-spy navigation highlights the active section as you move through the page.

## Tech Stack

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- CSS (component-scoped styles + global tokens)
- Google Fonts — Playfair Display, DM Sans, Space Mono

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm

### Install & run

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

### Other scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production → `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
├── App.jsx              # Root layout and scroll-spy logic
├── data/index.js        # Projects, skills, links, and other content
├── components/          # Section components (Hero, About, Projects, …)
├── hooks/useReveal.js   # Scroll-reveal animation hook
└── styles/global.css    # CSS variables and shared styles
```

## Customization

Most site content lives in `src/data/index.js`. Update that file to change:

- Projects, achievements, and skill groups
- Navigation items and social links
- Hero code snippet and floating skill tags

Section layout and styling live in the corresponding files under `src/components/`.

## Author

**Aranya Misra**

- [GitHub](https://github.com/aranyamisra)
- [LinkedIn](https://www.linkedin.com/in/aranya-misra)
- [Email](mailto:aranyanathmisra@email.com)
