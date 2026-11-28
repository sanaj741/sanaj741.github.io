# Robotics & Web Development Portfolio

A one page portfolio built with the Next.js App Router. The page is split into reusable components, while the copy, skills, services and project list live in `data/portfolio.ts`.

## Project structure

- `app/` — Next.js route, root layout and global styles
- `components/` — page sections and reusable project/heading components
- `data/portfolio.ts` — portfolio content and shared TypeScript data types
- `public/` — static assets such as a CV or project screenshots

## Personalize the portfolio

Edit `data/portfolio.ts` to update the name, role, availability, copyright year, project cards, skill groups, about copy, contact email and social links. Add project screenshots or a CV under `public/`, then set the corresponding project URLs or `cvUrl` in that data file. Visitors can switch between dark and light themes with the header control; their preference is saved in the browser.

Project cards show an “Add live link” note when no live URL is set. Keep the social links and email address pointed at your own accounts before publishing.

Run the development server with `npm run dev`.
