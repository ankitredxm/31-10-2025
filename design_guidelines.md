# Design Guidelines: Religion and Secularism in France Educational Website

## Design Approach
**Selected Approach**: Design System-Based (Material Design principles)
**Justification**: Educational platform requiring clarity, information hierarchy, and accessibility. Material Design's structured approach to content organization and clear visual hierarchy perfectly suits academic content delivery while maintaining modern appeal.

## Layout System
**Spacing Units**: Tailwind units of 4, 6, 8, 12, 16, 20, 24 (as in p-4, gap-6, mb-8, py-12, mt-16, space-y-20, py-24)
- Section vertical padding: py-16 (mobile) to py-24 (desktop)
- Component spacing: gap-6 to gap-8 for grids
- Content containers: max-w-7xl for full sections, max-w-4xl for text-heavy content
- Card padding: p-6 to p-8

## Typography Hierarchy
**Font Stack**: 
- Headings: Inter (weights: 700 for main titles, 600 for section headers, 500 for card titles)
- Body: Inter (weights: 400 regular, 500 medium for emphasis)

**Scale**:
- Main Title (H1): text-4xl md:text-5xl lg:text-6xl, font-bold, leading-tight
- Section Headers (H2): text-3xl md:text-4xl, font-semibold, mb-8
- Subsections (H3): text-2xl md:text-3xl, font-semibold, mb-6
- Card Titles (H4): text-xl md:text-2xl, font-medium, mb-4
- Body Text: text-base md:text-lg, leading-relaxed
- Small Text/Captions: text-sm, leading-normal

## Navigation
**Fixed Header**: Sticky top navigation with backdrop blur effect
- Height: h-16 md:h-20
- Layout: Flex container with logo/title left, nav links center/right
- Mobile: Hamburger menu transforming to horizontal desktop nav at md breakpoint
- Smooth scroll behavior to section anchors
- Active section indicator (underline or highlight on current section)

## Section Structure

**Home Section**:
- Full viewport height (min-h-screen) with centered content
- Max-width container (max-w-4xl) for introduction paragraph
- Typography: text-lg md:text-xl for readability
- Spacing: p-8 md:p-12 around content

**Laïcité Section**:
- Two-column layout on desktop (grid-cols-1 md:grid-cols-2 gap-8)
- Left column: Explanatory text with bullet points (space-y-4)
- Right column: Illustrative content area (image or infographic placeholder)
- Bullet points styled with custom markers or icons (•, →, or small icon from Heroicons)

**Major Religions Section**:
- Card grid: grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6
- Each card: Rounded corners (rounded-xl), shadow (shadow-lg), padding (p-6 md:p-8)
- Card structure: Large emoji/icon at top (text-4xl md:text-5xl), title, 2-3 bullet facts
- Hover effect: Subtle transform (hover:-translate-y-1) and shadow enhancement

**Freedom & Equality Section**:
- Content max-width: max-w-3xl, centered
- Quiz component: Bordered container (border-2, rounded-lg, p-6 md:p-8)
- Question display: text-xl, mb-6
- Answer options: Button-style choices in vertical stack (space-y-3)
- Each option: Full width button with left-aligned text, p-4, rounded-lg

**Learning Outcomes Section**:
- Timeline/List layout: max-w-4xl centered
- Each outcome: Flex layout with number/icon left, content right
- Numbered circles (w-12 h-12, rounded-full, flex items-center justify-center)
- Content spacing: ml-6, space-y-4 between items
- Outcome text: text-lg md:text-xl, font-medium

## Component Library

**Cards** (Religion cards, fact boxes):
- Border radius: rounded-xl
- Padding: p-6 md:p-8
- Shadow: shadow-lg, hover:shadow-xl
- Transition: transition-all duration-300

**Buttons** (Quiz options, navigation):
- Padding: px-6 py-3 for regular, px-8 py-4 for primary CTAs
- Border radius: rounded-lg
- Font weight: font-medium
- Size variants: text-base for regular, text-lg for primary
- Full width on mobile (w-full sm:w-auto)

**Toggle Switch** (Dark/Light mode):
- Position: Top right of header, fixed
- Size: w-14 h-8 clickable area
- Animated slide transition for toggle indicator
- Icon display (sun/moon) using Heroicons (SunIcon, MoonIcon)

**Did You Know Box**:
- Position: Floating card or integrated into Home section
- Border: border-l-4 accent border
- Padding: p-6, rounded-r-lg
- Icon: Small lightbulb or info icon from Heroicons
- Text: Italic style (italic) for emphasis

**Footer**:
- Full width, py-12
- Content: max-w-7xl centered
- Layout: Flex column on mobile, row justify-between on desktop
- Sections: Credits left, reference links right
- Text size: text-sm

## Animations
**Page Load**: Fade-in effects for sections using CSS (opacity, translateY)
- Stagger delays: 0ms, 100ms, 200ms for sequential elements
- Duration: 600ms ease-out

**Scroll Animations**: Subtle fade-in as sections enter viewport (Intersection Observer)
- Transform: translateY(20px) to translateY(0)
- Opacity: 0 to 1

**Interactive Elements**:
- Hover states: Transform scale (hover:scale-105) for cards
- Quiz feedback: Smooth color transitions on answer selection
- Navigation: Smooth scroll behavior (scroll-smooth)

## Responsive Breakpoints
- Mobile: Base styles (< 640px)
- Tablet: sm (640px) and md (768px)
- Desktop: lg (1024px) and xl (1280px)

**Mobile-First Adjustments**:
- Single column layouts stack vertically
- Navigation collapses to hamburger
- Reduced padding (p-4 vs p-8)
- Smaller typography scale
- Full-width buttons and cards

## Dark/Light Mode Strategy
**Implementation**: Toggle switch in header, preference stored in localStorage
**Scope**: All sections, cards, text, and backgrounds adapt
**Transition**: Smooth color transitions (transition-colors duration-300)
**Contrast**: Maintain WCAG AA accessibility standards in both modes

## Images
**Laïcité Section Illustration**: Conceptual image or infographic representing secularism and religious equality (dimensions: aspect-ratio 4:3 or 16:9, positioned in right column on desktop, above text on mobile)

**Icons**: Use Heroicons for UI elements (menu, close, sun, moon, info icons) - loaded via CDN, outline style for consistency

## Accessibility
- Semantic HTML throughout (nav, section, article, footer tags)
- ARIA labels for navigation and interactive elements
- Focus visible states for keyboard navigation (focus:ring-2, focus:ring-offset-2)
- Sufficient contrast ratios in both light and dark modes
- Alt text for all images and icons