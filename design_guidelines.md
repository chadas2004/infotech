# Design Guidelines: Africa Infotech Innovation

## Design Approach

**Reference-Based Approach**: Drawing inspiration from modern B2B/SaaS leaders like Stripe, Vercel, and Linear, combined with professional IT services aesthetics. The design will emphasize trust, technological expertise, and conversion optimization.

**Core Design Principles**:
- Credibility through clean, professional aesthetics
- Strategic use of contrast to guide user attention
- Conversion-focused layouts with clear CTAs
- Technical sophistication without complexity

---

## Color Palette

**Light Mode**:
- Primary: 220 90% 45% (Deep professional blue)
- Background: 0 0% 100% (Pure white)
- Surface: 220 20% 98% (Subtle off-white)
- Text Primary: 220 15% 15% (Rich dark)
- Text Secondary: 220 10% 45% (Muted gray)
- Accent: 142 70% 45% (Success green for CTAs)

**Dark Mode**:
- Primary: 220 85% 60% (Brighter blue)
- Background: 220 15% 8% (Deep navy-black)
- Surface: 220 12% 12% (Elevated surface)
- Text Primary: 0 0% 98% (Near white)
- Text Secondary: 220 5% 65% (Muted light gray)
- Accent: 142 65% 55% (Vibrant green)

---

## Typography

**Font Families** (via Google Fonts):
- Primary: 'Inter' - Headings, UI elements
- Secondary: 'Inter' - Body text (400, 500, 600, 700 weights)

**Type Scale**:
- Hero Headline: text-5xl md:text-6xl lg:text-7xl, font-bold
- Section Headers: text-3xl md:text-4xl, font-bold
- Subsection Headers: text-xl md:text-2xl, font-semibold
- Body Large: text-lg, font-normal
- Body: text-base, font-normal
- Small/Meta: text-sm, font-medium

---

## Layout System

**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Small gaps: space-y-4, gap-4
- Medium spacing: py-12, px-6
- Large sections: py-20 md:py-32
- Extra large: py-24 md:py-40 (hero sections)

**Container Strategy**:
- Max-width: max-w-7xl for main content
- Hero sections: Full-width with inner max-w-6xl
- Text content: max-w-3xl for optimal readability

**Grid System**:
- Services: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Features: grid-cols-1 md:grid-cols-2
- Testimonials/Stats: grid-cols-2 md:grid-cols-4

---

## Component Library

### Navigation
- Sticky header with logo left, navigation center/right
- Transparent on hero, solid background on scroll
- Mobile: Hamburger menu with slide-in drawer
- CTA buttons: "Devis Gratuit" (primary), "Contact" (secondary)

### Hero Section
- Full-width with gradient overlay on background image
- Large headline + supporting text + dual CTAs (WhatsApp + Quote)
- Height: min-h-[600px] md:min-h-[700px]
- Trust indicators below (stats or client logos)

### Service Cards
- Clean cards with icon, title, short description
- Hover effect: subtle lift (shadow increase)
- Click-through to detailed service pages
- Icon library: Heroicons (outline style)

### CTA Components
- Primary: Solid background with accent color
- Secondary: Outline style with backdrop blur on images
- WhatsApp floating button: Fixed bottom-right, z-50, green (#25D366)
- Size: px-6 py-3 md:px-8 md:py-4

### Forms
- Clean, spacious inputs with clear labels
- File upload area with drag-and-drop styling
- Success states with green accent
- Error states with red-500
- Submit buttons: Full-width on mobile, auto on desktop

### Admin Dashboard
- Sidebar navigation (collapsible on mobile)
- Card-based metrics overview
- Data tables with hover states
- Action buttons with icon + text

---

## Page-Specific Layouts

### Home Page
1. **Hero**: Large image background (tech/office), headline, dual CTAs, trust indicators
2. **Services Overview**: 3-column grid, icon cards, brief descriptions
3. **Value Proposition**: 2-column with image + benefits list
4. **Social Proof**: Client logos or stats in 4-column grid
5. **Process/How It Works**: 3-4 steps with icons
6. **CTA Section**: Centered with contact form preview
7. **Footer**: Comprehensive with quick links, contact, social

### Services Listing
- Hero: Service-focused headline
- Grid of service cards (3 columns)
- Each card links to detailed page
- Sidebar: Quick contact form

### Service Detail Pages
- Hero: Service name + icon
- Rich content area with images
- Feature list with checkmarks
- Pricing/packages section
- Bottom CTA: "Demander un Devis"

### Contact Page
- 2-column layout: Form (left) + Info/Map (right)
- Prominent WhatsApp buttons
- Office hours, email, phone numbers
- Optional Google Maps embed

---

## Images

### Hero Images
- **Home Page**: Modern office with technology/computers, professionals working (1920x1080)
- **Services Page**: Abstract tech imagery, network visualization (1920x800)
- **About Page**: Team collaboration or workspace (1920x800)

### Supporting Images
- Service detail pages: Relevant tech/service illustrations
- About page: Team photos, office environment
- Use high-quality stock from Unsplash/Pexels (tech, business themes)

### Image Treatment
- Subtle gradient overlays on hero images for text readability
- Rounded corners: rounded-lg (8px) for cards, rounded-xl (12px) for feature images
- Consistent aspect ratios: 16:9 for landscape, 4:3 for cards

---

## Animations

**Minimal, purposeful animations**:
- Page transitions: Smooth fade-in for main content
- Scroll reveals: Subtle fade-up for sections (intersection observer)
- Hover states: Scale (1.02) + shadow increase on cards
- No auto-playing carousels or distracting effects

---

## Dark/Light Mode Toggle

- Switch component in header (sun/moon icons)
- Smooth transition: transition-colors duration-200
- Persist preference in localStorage
- All form inputs maintain consistent dark mode styling with proper contrast

---

## Accessibility & Performance

- High contrast ratios (WCAG AA minimum)
- Focus states: ring-2 ring-primary with offset
- Keyboard navigation for all interactive elements
- Image lazy loading with loading="lazy"
- Icon fonts loaded via CDN for performance