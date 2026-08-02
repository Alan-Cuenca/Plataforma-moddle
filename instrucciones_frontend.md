---
name: Academic Precision
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#464555'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#777587'
  outline-variant: '#c7c4d8'
  surface-tint: '#4d44e3'
  primary: '#3525cd'
  on-primary: '#ffffff'
  primary-container: '#4f46e5'
  on-primary-container: '#dad7ff'
  inverse-primary: '#c3c0ff'
  secondary: '#565e74'
  on-secondary: '#ffffff'
  secondary-container: '#dae2fd'
  on-secondary-container: '#5c647a'
  tertiary: '#005338'
  on-tertiary: '#ffffff'
  tertiary-container: '#006e4b'
  on-tertiary-container: '#67f4b7'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2dfff'
  primary-fixed-dim: '#c3c0ff'
  on-primary-fixed: '#0f0069'
  on-primary-fixed-variant: '#3323cc'
  secondary-fixed: '#dae2fd'
  secondary-fixed-dim: '#bec6e0'
  on-secondary-fixed: '#131b2e'
  on-secondary-fixed-variant: '#3f465c'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  title-lg:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 32px
---

## Brand & Style
The design system is built for the sophisticated landscape of higher education, prioritizing clarity, focus, and a "Premium SaaS" aesthetic. The brand personality is authoritative yet accessible, stripping away unnecessary visual noise to highlight curriculum content and student data.

The style leans heavily into **Minimalism** with a **Corporate/Modern** execution. It utilizes generous whitespace, a structured grid, and high-contrast typography to ensure readability during long study sessions. Visual interest is maintained through subtle micro-interactions (like scaling effects) and a disciplined use of accent colors to denote progress and success.

## Colors
The palette is rooted in a "Slate & Indigo" foundation to evoke trust and academic excellence. 

- **Primary (Indigo 600):** Used for primary actions, active states, and focus indicators.
- **Secondary (Slate 900):** Reserved for deep navigation elements, headers, and high-priority branding.
- **Accent (Emerald 500):** Specifically for "Success" states, completion indicators, and positive progress tracking.
- **Neutrals:** The background (#F8FAFC) provides a cool, low-strain canvas, while the surface color (#FFFFFF) creates distinct "islands" of content.

## Typography
The design system exclusively uses **Inter** to leverage its exceptional legibility and systematic weight distribution. 

Headlines use a tighter letter-spacing and semi-bold/bold weights to create a strong visual anchor. Body copy is set with generous line heights to facilitate long-form reading common in educational contexts. Labels use a medium weight to distinguish them from standard body text, ensuring metadata is easily scannable.

## Layout & Spacing
This design system employs a **Fluid Grid** model with a max-width container for ultra-wide displays (1440px). 

- **Desktop:** 12-column grid, 24px gutters, 32px side margins.
- **Tablet:** 8-column grid, 16px gutters, 24px side margins.
- **Mobile:** 4-column grid, 16px gutters, 16px side margins.

Spacing follows a 4px/8px baseline rhythm. For dashboard layouts, use "md" (16px) for internal card padding and "lg" (24px) for spacing between major layout sections.

## Elevation & Depth
Depth is created through **Tonal Layers** and **Ambient Shadows** rather than harsh borders. 

- **Level 0 (Background):** #F8FAFC.
- **Level 1 (Cards/Surfaces):** White background with `shadow-sm`.
- **Level 2 (Hover States/Modals):** White background with `shadow-md`.

Shadows should be neutral (Slate-tinted) and multi-layered. 
- `shadow-sm`: `0 1px 2px 0 rgba(15, 23, 42, 0.05)`
- `shadow-md`: `0 4px 6px -1px rgba(15, 23, 42, 0.1), 0 2px 4px -2px rgba(15, 23, 42, 0.05)`

## Shapes
The design system uses a "Rounded" (Level 2) language to feel approachable and modern. 

- **Standard Components:** Buttons and inputs utilize a 12px (0.75rem) radius.
- **Container Elements:** Cards and larger modules utilize a 16px (1rem) radius.
- **Interactive Small Elements:** Chips and badges should be pill-shaped for immediate distinction from actionable buttons.

## Components

### Buttons
- **Primary:** Background #4F46E5, white text, 8px radius. Use `scale(0.98)` on click.
- **Secondary:** Slate 900 background or 1px Slate 900 outline. Bold text weight.
- **Tertiary/Ghost:** No background, Primary-colored text, 8px radius.

### Cards (Mat-Card)
- **Visuals:** Remove all borders. Apply 16px border-radius and `shadow-sm`.
- **Interactions:** On hover, transition to `shadow-md` and apply a subtle -2px Y-axis shift.

### Input Fields (Mat-FormField)
- **Style:** Outlined with a very subtle #E2E8F0 border.
- **States:** On focus, the border color transitions to Primary (#4F46E5) with a 3px soft Primary-tinted glow (ring).
- **Radius:** 12px for the input container.

### Chips & Badges
- Used for course categories or status (e.g., "In Progress"). Use the Accent color (#10B981) with 10% opacity for backgrounds and 100% opacity for text to create a soft, high-end look.

### Lists
- Use horizontal dividers (#F1F5F9) but prioritize whitespace over lines. Row height should be a minimum of 56px for touch targets and legibility.