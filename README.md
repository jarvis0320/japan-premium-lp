# Japan Premium LP - Next.js

Next.js (App Router) + Tailwind implementation of the Japan Premium landing page with bilingual EN/AR toggle and conversion sections.

## Features

- **Language Toggle**: EN | AR switch in hero (AR shows placeholder text with `[AR]` prefix, RTL layout)
- **3 New Conversion Sections**:
  1. **Case Examples** (after Categories): 2 discreet execution examples
  2. **Pricing** (before Trust layer): 3-tier pricing cards
  3. **FAQ** (before Consultation): 3 common questions
- **Responsive Design**: Mobile-first with Tailwind CSS
- **Clean Architecture**: Reusable components, data-driven approach

## Setup

```bash
# Install dependencies
npm install
# or
pnpm install

# Run development server
npm run dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Files

- `package.json` - Dependencies
- `postcss.config.js` - PostCSS configuration
- `tailwind.config.js` - Tailwind configuration
- `src/app/globals.css` - Global styles
- `src/app/layout.jsx` - Root layout
- `src/app/page.jsx` - Main page component (all UI + logic)

## Implementation Notes

- Language toggle uses `useState` hook with `t()` helper function
- AR text is placeholder only (prefixed with `[AR]`), no actual translation
- RTL layout applied via `dir` attribute on root div
- All existing UI styles and components preserved
- New sections follow same design language (rounded-3xl cards, zinc color palette)
