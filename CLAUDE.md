# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js-based corporate website for Integrity Audit and Accounting, an oil and gas joint venture auditing and accounting services company. The site uses Next.js 16 (Pages Router), React 19, and Tailwind CSS 3 for styling. Next.js 16 requires Node.js 20.9 or newer.

## Development Commands

```bash
# Development server (runs on http://localhost:3000)
npm run dev

# Production build
npm run build

# Start production server (requires build first)
npm start
```

## Architecture

### Content-Driven Architecture

This website follows a **content-driven component pattern** where:
- **Content files** (in `content/` directory) define the data and structure for each page section
- **Components** (in `components/` directory) are reusable, presentational components that receive content via props
- **Pages** (in `pages/` directory) compose components and pass content from content files

This separation allows for easy content updates without touching component logic.

### Key Directories

- `pages/` - Next.js pages (no API routes; the contact form and SendGrid endpoint were removed)
- `components/` - Reusable React components (all in `.jsx` format)
- `content/` - Content objects organized by page (all in `.js` format)
- `context/` - React Context providers
- `lib/` - Site-wide constants (site URL, name, service list)
- `public/` - Static assets (images, SVGs, etc.)
- `styles/` - Global CSS with Tailwind directives

### Core Components

**Hero** - Primary hero sections with background images and custom content
- Accepts `customImage`, `containerClass`, `contentClass`, and `content` props
- Background images can be customized per page via content objects

**TwoColumnsWithImage** - Two-column layout with image on one side, content on the other
- Supports `imageOnRight` prop to control layout direction
- Can be used with or without container wrapper

**IconBox** - Grid layout for displaying icon-based feature cards
- Highly customizable with container and item-level classes

**OneColumn** - Single column content sections
- Supports background colors and background images via props

**OurTeam** - Displays team member profiles (likely populated from content)

**OurMission** - Mission statement component

### Layout System

The app uses a consistent layout structure defined in `pages/_app.js`:

```
HeaderProvider (Context)
  └─ Layout
      ├─ Header
      ├─ main (page content)
      └─ Footer
```

**HeaderContext** manages:
- Scroll state (`scrolled` - true when scrollY > 100)
- Layout size (`mobile` vs `desktop` - breakpoint at 1024px)
- Menu state (`menuOpened`)

### Content File Pattern

Content files export objects with this structure:
```javascript
export const contentName = {
  content: <>JSX content with text and components</>,
  image: '/path-to-image.jpg', // optional
  // other properties as needed
}
```

### Page Structure Pattern

Pages typically follow this pattern:
1. Import the `Seo` component (`components/Seo/Seo.jsx`), not `next/head` directly
2. Import needed presentational components
3. Import content objects from `content/` directory
4. Render `<Seo title="..." path="/page" description="..." />` first. It builds the title as `Title | Site Name` and adds the canonical URL, Open Graph and Twitter tags. Give every page a unique title and a description of at most 160 characters.
5. Service pages render `<RelatedServices current="/page" />` before `<OurMission />`

### SEO

- `lib/site.js` holds the site URL, the site name and the list of service pages (used by `RelatedServices`). Add new service pages there.
- Never write `<title>Text | {variable}</title>`: React 19 renders a `<title>` with mixed children as empty. Use one string, as `Seo` does.
- `public/sitemap.xml` is hand-maintained: add every new page or article to it. `public/robots.txt` points to it.
- Redirects for renamed or removed pages live in `next.config.js`.
- Articles live in `content/Articles/articlesContent.js` (each needs a `slug` and `description`) and render at `/resources/[slug]`.
- The home page's business structured data is in `content/Home/organizationJsonLd.js`. Keep its phone and email in step with the header and footer.

## Styling

- **Tailwind CSS** - Primary styling framework
- Custom theme colors defined in `tailwind.config.js`:
  - `primary`: #2CAC16 (green)
  - `secondary`: #04207A (blue)
  - `tertiary`: #222222 (dark gray)
- Custom fonts:
  - Heading: Palanquin
  - Body: Roboto
- Tailwind Forms plugin enabled for form styling
- Global styles in `styles/globals.css`

## Environment Variables

Required environment variables (should be in `.env.local`):
- `NEXT_PUBLIC_SITE_NAME` - Site name used in page titles (e.g., "Integrity Audit")

## File Naming Conventions

- Pages: kebab-case (e.g., `about-us.js`)
- Components: PascalCase with `.jsx` extension
- Content files: camelCase with `.js` extension
- Component organization: Each component in its own directory with PascalCase naming

## Next.js 16 / React 19 Notes

- `next/link` renders its own `<a>`: pass `className` and other anchor props to `<Link>` directly and never nest an `<a>` inside it. Put `<Link>` inside `<li>`, not around it.
- Use `next/image` (`next/future/image` no longer exists).
- Content JSX must be valid HTML nesting: no `<ul>`, `<div>`, headings or other `<p>` inside a `<p>`, and no `<a>` inside `<a>`. React 19 treats invalid nesting as a hydration error and re-renders the whole page on the client.
- Tailwind only scans `pages/` and `components/` (see `tailwind.config.js`), so utility classes that appear only in `content/` files may not be generated.
