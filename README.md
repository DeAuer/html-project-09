# Stitch — Custom Clothing Landing Page

Stitch is a responsive landing page for a custom clothing brand that creates
unique, made-to-measure garments. The website introduces the brand, explains its
design and production process, showcases previous creations, and provides a
contact form for potential customers.

This project was developed as a team project during the GoIT Fullstack Developer
course, based on a Figma design.

## Live Demo

[View the Stitch website](https://deauer.github.io/html-project-09/)

## Features

- Mobile-first responsive layout.
- Desktop navigation and a full-screen menu for mobile and tablet devices.
- Smooth scrolling to page sections.
- Mobile menu with keyboard navigation, focus management, and Escape-key
  support.
- Responsive images with Retina support (`srcset`) and lazy loading for
  below-the-fold images.
- SVG icon sprite and reusable button and navigation styles.
- Contact form with client-side input validation.
- Semantic HTML and accessible interactive elements.

## Page Sections

- **Header** — brand logo, navigation, and call to action.
- **Hero** — introduction to Stitch and its custom clothing service.
- **Manifesto** — the brand's identity and philosophy.
- **The Process** — four steps from concept to finished garment.
- **Our Works** — a gallery of unique creations.
- **Our Principles** — the brand's approach to quality and collaboration.
- **Materials** — an overview of the fabrics used to create garments.
- **Testimonials** — customer reviews.
- **Contacts** — a form for sharing a clothing concept.
- **Footer** — navigation, social media links, and copyright information.

## Technologies

- HTML5 — semantic markup and reusable partials
- CSS3 — Flexbox, Grid, media queries, and responsive styling
- Vanilla JavaScript — mobile menu interactions
- Vite — development server and production build
- npm — dependency management
- Git and GitHub — version control and team collaboration
- GitHub Pages — deployment
- Figma — design reference

## Responsive Breakpoints

| Device  | Screen width |
| ------- | ------------ |
| Mobile  | From 375px   |
| Tablet  | From 768px   |
| Desktop | From 1440px  |

The layout follows the mobile-first approach. Shared styles define the
container, typography, and UI components, while individual section styles handle
their own layout.

## Getting Started

### Prerequisites

- Node.js and npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/DeAuer/html-project-09.git
cd html-project-09
```

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

### Production Build

```bash
npm run build
```

To preview the production build locally, if the preview script is defined in
`package.json`:

```bash
npm run preview
```

## Development Approach

- Mobile-first layout based on the supplied Figma design.
- Modular HTML and CSS organized by page section.
- Shared reset and base styles for consistency across the website.
- Feature branches, pull requests, and code review for team collaboration.

## Contributors

This website is a collaborative educational project. See the
[GitHub repository](https://github.com/DeAuer/html-project-09) for the project's
source code and contribution history.
