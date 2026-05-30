# Delhi Technical Campus — Technical Specification

## 1. Development Environment

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS 3.4
- **UI Components:** shadcn/ui
- **Animation:** GSAP + ScrollTrigger
- **Icons:** Lucide React
- **Routing:** React Router DOM (v7)

---

## 2. Dependencies

### Core (pre-installed by init)
- `react`, `react-dom`
- `typescript`
- `vite`
- `tailwindcss`, `postcss`, `autoprefixer`
- `@radix-ui/*` (via shadcn components)
- `clsx`, `tailwind-merge`, `class-variance-authority`

### Additional to install
```bash
npm install gsap @gsap/react react-router-dom lucide-react
```

### shadcn/ui components to add
```bash
npx shadcn add button card input select badge dialog sheet
```

---

## 3. Component Inventory

### 3.1 shadcn/ui Components

| Component | Purpose | Customization |
|-----------|---------|---------------|
| Button | CTAs, form submit, navigation | Orange/navy variants, rounded-full option |
| Card | Course cards, stat cards, testimonial cards | Navy bg variant, orange border variant |
| Input | Admission form fields | Standard with focus ring color override |
| Select | Form dropdowns (course, state, city) | Custom chevron color |
| Badge | UGC-DTBU badge, date badges | Orange bg variant |
| Dialog | Mobile menu overlay, popup modal | Slide-in from right for mobile menu |
| Sheet | Mobile navigation drawer | - |

### 3.2 Custom Components (by Section)

#### Global/Shared
| Component | Props | Description |
|-----------|-------|-------------|
| `TopBar` | - | Dark navy bar with contact info, quick links, social icons |
| `Header` | - | Logo + college name + affiliation + GGSIPU logo |
| `Navbar` | `items: NavItem[]` | Desktop nav with mega dropdowns |
| `MobileMenu` | `isOpen, onClose` | Sheet-based mobile nav with accordion submenus |
| `Footer` | - | 4-column footer with map embed |
| `WhatsAppButton` | - | Fixed floating WhatsApp FAB |
| `ApplyModal` | `isOpen, onClose` | Registration popup modal with form |
| `SectionTitle` | `title, subtitle?, className?` | Reusable orange/navy section heading |
| `AnimatedCounter` | `end, suffix?, duration?` | Count-up number animation |
| `GrainOverlay` | - | Static noise PNG overlay for dark sections |

#### Section Components
| Component | Description |
|-----------|-------------|
| `HeroSlider` | Full-width image carousel with auto-play, arrows, dots |
| `WelcomeSection` | Two-column: video thumbnail + text + CTA |
| `FeaturedCourses` | 4-column course cards grid |
| `WhyDTCSection` | 4x2 icon feature grid with carousel behavior |
| `StatsCounter` | 3 large animated stat blocks on navy band |
| `RecruitersSection` | Logo grid with grayscale-to-color hover |
| `PlacementHighlights` | 5-column placement stats |
| `HigherStudies` | University logo grid in bordered box |
| `StartupsSection` | 3 startup stats with counters |
| `NewsEvents` | Event list with date blocks + featured image |
| `CampusLifeCards` | 3 photo cards with overlay text + arrow buttons |
| `AdmissionSection` | Two-column: video + orange form panel |
| `Testimonials` | 3-column testimonial cards with quotes |

---

## 4. Animation Implementation Plan

### 4.1 GSAP ScrollTrigger Patterns

| Animation | Library | Implementation | Complexity |
|-----------|---------|---------------|------------|
| Hero entrance (load) | GSAP timeline | Staggered card fly-in from bottom with random rotation | High |
| Hero scroll exit | GSAP ScrollTrigger | Cards drift up + fade on scroll; headline slides left | High |
| Section reveal (flowing) | GSAP ScrollTrigger batch | Fade + translateY for each section's children | Medium |
| Stats count-up | GSAP tween | `textContent` tween from 0 to target value | Medium |
| Why DTC carousel dots | React state | Active dot triggers smooth scroll to position | Low |
| Hero slider auto-play | React interval | 5s interval with GSAP crossfade transition | Medium |
| Testimonial carousel | React state + CSS | Slide transition with dot navigation | Low |
| Navbar scroll behavior | ScrollTrigger | Add `scrolled` class for sticky shadow effect | Low |
| Mobile menu accordion | Framer Motion | `AnimatePresence` + height animation for submenus | Low |
| Button hover effects | Tailwind + CSS | `transition-all duration-200` on all interactive elements | Low |
| Image hover scale | Tailwind | `hover:scale-105 transition-transform` on cards | Low |
| Logo grayscale hover | Tailwind | `grayscale hover:grayscale-0 transition-all` | Low |

### 4.2 Animation Timing Reference

```
Easing functions:
- Standard: power2.out
- Entrance: power3.out
- Bounce: power2.inOut (for counters only)

Durations:
- Micro (hover): 200ms
- Standard (reveal): 500-700ms
- Hero entrance: 1000ms
- Count-up: 2000ms
- Scroll scrub smoothing: 0.6
```

---

## 5. Project File Structure

```
├── public/
│   └── assets/
│       ├── dtc-logo.png              # DTC college logo
│       ├── ggsipu-logo.png           # GGSIPU university logo
│       ├── hero-1.jpg                # Hero slider image 1
│       ├── hero-2.jpg                # Hero slider image 2
│       ├── hero-3.jpg                # Hero slider image 3
│       ├── campus-amphitheater.jpg   # Welcome section video thumbnail
│       ├── campus-life.jpg           # Campus Life card image
│       ├── center-excellence.jpg     # Center of Excellence card image
│       ├── student-achievement.jpg   # Student Achievement card image
│       ├── admission-building.jpg    # Admission section building photo
│       ├── student-*.jpg             # 6 testimonial student portraits
│       └── grain.png                 # Noise texture overlay
│
├── src/
│   ├── components/
│   │   ├── ui/                       # shadcn/ui components (auto-generated)
│   │   ├── TopBar.tsx
│   │   ├── Header.tsx
│   │   ├── Navbar.tsx
│   │   ├── MobileMenu.tsx
│   │   ├── Footer.tsx
│   │   ├── WhatsAppButton.tsx
│   │   ├── ApplyModal.tsx
│   │   ├── SectionTitle.tsx
│   │   ├── AnimatedCounter.tsx
│   │   └── GrainOverlay.tsx
│   │
│   ├── sections/
│   │   ├── HeroSlider.tsx
│   │   ├── WelcomeSection.tsx
│   │   ├── FeaturedCourses.tsx
│   │   ├── WhyDTCSection.tsx
│   │   ├── StatsCounter.tsx
│   │   ├── RecruitersSection.tsx
│   │   ├── PlacementHighlights.tsx
│   │   ├── HigherStudies.tsx
│   │   ├── StartupsSection.tsx
│   │   ├── NewsEvents.tsx
│   │   ├── CampusLifeCards.tsx
│   │   ├── AdmissionSection.tsx
│   │   └── Testimonials.tsx
│   │
│   ├── pages/
│   │   ├── HomePage.tsx              # Assembles all home sections
│   │   ├── AboutPage.tsx
│   │   ├── AcademicsPage.tsx
│   │   ├── AdmissionPage.tsx
│   │   ├── PlacementsPage.tsx
│   │   ├── FacilitiesPage.tsx
│   │   └── InnerPageLayout.tsx       # Shared layout for inner pages
│   │
│   ├── hooks/
│   │   ├── useScrollReveal.ts        # GSAP ScrollTrigger reveal hook
│   │   ├── useCountUp.ts             # Animated counter hook
│   │   └── useMediaQuery.ts          # Responsive breakpoint hook
│   │
│   ├── lib/
│   │   ├── utils.ts                  # cn() utility (existing)
│   │   └── data.ts                   # All static content data (nav, courses, events, etc.)
│   │
│   ├── types/
│   │   └── index.ts                  # Shared TypeScript interfaces
│   │
│   ├── App.tsx                       # Root component with Router
│   ├── main.tsx                      # Entry point
│   └── index.css                     # Global styles + Tailwind directives
│
├── index.html
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

---

## 6. Tailwind Configuration Extensions

```javascript
// tailwind.config.js additions
{
  theme: {
    extend: {
      colors: {
        'dtc-navy': '#1B1464',
        'dtc-navy-light': '#2A2370',
        'dtc-orange': '#E87722',
        'dtc-orange-hover': '#D46918',
        'dtc-gray': '#F3F4F6',
        'dtc-text': '#111827',
        'dtc-muted': '#6B7280',
      },
      fontFamily: {
        serif: ['DM Serif Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
}
```

---

## 7. Routing Structure

```
/                           -> HomePage
/about                      -> AboutPage
/about/institute            -> AboutPage (with section)
/about/vision-mission       -> AboutPage
/about/leadership           -> AboutPage
/academics                  -> AcademicsPage
/academics/courses          -> AcademicsPage
/academics/departments      -> AcademicsPage
/academics/syllabus         -> AcademicsPage
/admission                  -> AdmissionPage
/admission/procedure        -> AdmissionPage
/admission/brochure         -> AdmissionPage
/placements                 -> PlacementsPage
/placements/team            -> PlacementsPage
/placements/recruiters      -> PlacementsPage
/placements/record          -> PlacementsPage
/facilities                 -> FacilitiesPage
/facilities/hostel          -> FacilitiesPage
/facilities/library         -> FacilitiesPage
/facilities/transport       -> FacilitiesPage
```

---

## 8. Responsive Breakpoints

```
Mobile:   < 768px   (single column, hamburger menu, stacked cards)
Tablet:   768px - 1024px   (2-column grids, condensed nav)
Desktop:  > 1024px  (full layout, mega menu, 4-column grids)
Large:    > 1280px  (max-width containers)
```

---

## 9. Performance Considerations

1. **Image optimization:** Use `loading="lazy"` for below-fold images; hero images eager load
2. **GSAP cleanup:** Use `@gsap/react` `useGSAP` hook for proper cleanup
3. **Font loading:** Use `font-display: swap` for Google Fonts
4. **Code splitting:** Lazy-load inner pages with `React.lazy()` + `Suspense`
5. **will-change:** Apply sparingly to animated elements only
6. **Reduced motion:** Respect `prefers-reduced-motion` media query

---

## 10. Data Architecture

All static content lives in `src/lib/data.ts` as exported constants:

- `NAV_ITEMS` — Navigation structure with nested children
- `COURSES` — Featured courses data
- `WHY_DTC_FEATURES` — Why DTC feature items
- `STATS` — Statistics data
- `RECRUITERS` — Recruiter company names (rendered as text/SVG)
- `PLACEMENTS` — Placement highlight stats
- `UNIVERSITIES` — Higher studies university names
- `STARTUP_STATS` — Startup section stats
- `EVENTS` — News & events data
- `TESTIMONIALS` — Student testimonial data

This centralizes content management and makes future updates trivial.
