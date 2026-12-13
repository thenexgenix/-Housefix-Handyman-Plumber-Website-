# HouseFix – Handyman Plumber Website

A responsive multi-page website for a plumbing and handyman service company, built with React from a Figma design.

**Live site:** https://housefix-final.vercel.app

## Features

- Pages built from the Figma design (Version 1), including layout, colors, typography and spacing
- Fully responsive layout for mobile, tablet and desktop
- Sticky header with dropdown menus and a mobile hamburger menu
- Active link highlighting and scroll to top on page change
- Reusable components for buttons, page banners and cards
- Contact form with field validation and a success message
- Newsletter form with email validation
- FAQ accordion (one answer open at a time)
- Blog list with a details page for each post (`/blog/:slug`)
- Custom 404 page for unknown routes
- Static data for services, team, pricing, FAQs and blog posts

## Tech Stack

- React
- React Router
- Vite
- HTML5 and CSS3 (CSS variables, Flexbox, Grid, media queries)
- JavaScript (ES6+)
- Deployed on Vercel

## Pages

| Page | Route |
| --- | --- |
| Home | `/` |
| Services | `/services` |
| About Us | `/about` |
| Our Team | `/team` |
| Pricing Plans | `/pricing` |
| Contact Us | `/contact` |
| FAQ | `/faq` |
| Blog | `/blog` |
| Blog Details | `/blog/:slug` |
| 404 | any other route |

## Project Structure

```
src/
  assets/       images, icons and logo
  components/   shared components (Header, Footer, Button, PageBanner, cards)
  pages/        one component per page
  data/         static content (services, team, pricing, faq, blog)
  styles/       global styles and CSS variables
  App.jsx       routes
  main.jsx      entry point
```

## Getting Started

Make sure Node.js is installed, then run:

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

To create a production build:

```bash
npm run build
npm run preview
```

## Deployment

The site is deployed on Vercel. The `vercel.json` file rewrites all routes to `index.html`, so refreshing any page works correctly.

## Author

**Zunaid Zihan**
Front-end Developer Intern, NexGenix
