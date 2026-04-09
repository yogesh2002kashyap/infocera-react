
# Infocera — React Application

A full React conversion of the Infocera tech company website, built with Vite, React 18, and CSS Modules.

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Start development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for production

```bash
npm run build
```

### 4. Preview production build

```bash
npm run preview
```

---

## 📦 Dependencies

| Package | Version | Purpose |
|---|---|---|
| `react` | ^18.3.1 | UI library |
| `react-dom` | ^18.3.1 | DOM renderer |
| `react-router-dom` | ^6.26.2 | Client-side routing |
| `vite` | ^5.4.8 | Build tool & dev server |
| `@vitejs/plugin-react` | ^4.3.1 | React fast refresh |

---

## 🗂️ Folder Structure

```
infocera-react/
├── index.html                  # HTML entry point
├── vite.config.js              # Vite configuration
├── package.json
└── src/
    ├── main.jsx                # App bootstrap (ReactDOM.createRoot)
    ├── App.jsx                 # Root component with router + global wrappers
    │
    ├── styles/
    │   └── global.css          # CSS variables, reset, keyframes, utilities
    │
    ├── pages/
    │   └── Home.jsx            # Home page — composes all sections
    │
    ├── components/
    │   ├── Cursor.jsx / .module.css        # Custom cursor + trail
    │   ├── ParticleCanvas.jsx / .module.css # Canvas particle field
    │   ├── BlobBackground.jsx / .module.css # Animated blob gradients
    │   ├── Navbar.jsx / .module.css         # Fixed nav with scroll + mobile menu
    │   ├── Hero.jsx / .module.css           # Hero with typing effect + orb
    │   ├── Marquee.jsx / .module.css        # Infinite scrolling ticker
    │   ├── Services.jsx / .module.css       # Service cards with tilt
    │   ├── About.jsx / .module.css          # About section with chart card
    │   ├── Features.jsx / .module.css       # Feature cards with tilt
    │   ├── Stats.jsx / .module.css          # Animated counters
    │   ├── Portfolio.jsx / .module.css      # Project cards with 3D tilt
    │   ├── Testimonials.jsx / .module.css   # Auto-playing slider
    │   ├── Contact.jsx / .module.css        # Form with floating labels
    │   ├── Footer.jsx / .module.css         # Footer with links
    │   ├── Button.jsx / .module.css         # Reusable button (ripple effect)
    │   └── SectionLabel.jsx / .module.css  # Reusable section tag
    │
    ├── hooks/
    │   ├── useScrollReveal.js   # IntersectionObserver scroll animations
    │   ├── useTypingEffect.js   # Typewriter cycling through phrases
    │   └── useCounter.js        # Animated number counter on scroll
    │
    └── utils/
        ├── data.jsx             # All static data (services, stats, etc.)
        └── smoothScroll.js      # Smooth scroll utility
```

---

## ✨ Features Implemented

| Original Feature | React Approach |
|---|---|
| Custom cursor + trail | `Cursor.jsx` with `useRef` + RAF |
| Particle canvas | `ParticleCanvas.jsx` with canvas API in `useEffect` |
| Blob parallax on scroll | `BlobBackground.jsx` with scroll listener |
| Navbar scroll effect | `useState(scrolled)` + scroll listener |
| Mobile hamburger menu | `useState(menuOpen)` toggle |
| Typing effect | `useTypingEffect` hook with `useState` + `setTimeout` |
| Scroll reveal animations | `useScrollReveal` hook with `IntersectionObserver` |
| Animated counters | `useCounter` hook with `IntersectionObserver` + RAF |
| Testimonial slider | `useState(current)` + pointer drag + auto-interval |
| Card 3D tilt (services/features/portfolio) | `useRef` + mousemove/mouseleave handlers |
| Button ripple | DOM span injection in click handler |
| Contact form | `useState(form)` + simulated async submit |
| Smooth scroll | `smoothScrollTo` utility function |
| Active nav highlight | `IntersectionObserver` on sections in `Navbar.jsx` |
| CSS Modules | All component styles scoped via `.module.css` |
