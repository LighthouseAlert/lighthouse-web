# Lighthouse Landing Page

A high-conversion React landing page for **Lighthouse**, a B2B SaaS product that provides real-time alerts and proactive risk management for merchants, payment processors, and fintechs.

## 🎯 Overview

Lighthouse helps businesses prevent revenue loss by providing real-time alerts for suspicious transactions, anomalies, and early risk signals. This landing page is designed to be professional, modern, trustworthy, and conversion-optimized for enterprise fintech and e-commerce clients.

## 🛠️ Tech Stack

- **Framework:** React 18 with TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **UI Components:** Custom shadcn/ui-style components
- **Animations:** Framer Motion
- **Icons:** lucide-react
- **Font:** Inter (Google Fonts)

## 🎨 Brand Colors

The landing page uses a carefully selected color palette:

- **Primary (Cobalt Blue):** `#004EAB` - Trust, intelligence, stability
- **Accent (Signal Amber):** `#F8AA40` - Alert, energy, visibility
- **Secondary (Insight Teal):** `#4DC1EA` - Innovation, clarity, technology
- **Neutral Light:** `#F2F4F7` - Calm, balance, background contrast
- **Text (Charcoal):** `#333333` - Readability, seriousness

## 📦 Project Structure

```
lighthouse-web/
├── src/
│   ├── components/
│   │   ├── ui/           # Reusable UI components (Button, Card, Accordion)
│   │   ├── sections/     # Landing page sections
│   │   ├── Navigation.tsx
│   │   └── LandingPage.tsx
│   ├── lib/
│   │   └── utils.ts      # Utility functions
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 📄 Page Sections

1. **Hero Section** - Compelling headline, subheadline, and primary CTA
2. **Problem Section** - Highlights the cost of fraud and chargebacks
3. **Solution Section** - Features and benefits of Lighthouse
4. **Roadmap Section** - Two-phase product roadmap visualization
5. **Social Proof Section** - Testimonials and trust indicators
6. **FAQ Section** - Common questions with accordion UI
7. **Final CTA Section** - Conversion-focused call-to-action

## ✨ Features

- ✅ Fully responsive (mobile-first design)
- ✅ WCAG AA accessibility compliance
- ✅ Smooth scroll animations with Framer Motion
- ✅ Semantic HTML structure for SEO
- ✅ Modern, professional design
- ✅ Fast loading and optimized performance
- ✅ Clean, maintainable TypeScript code

## 🎯 Conversion Optimization

- Clear value proposition in hero section
- Multiple strategically placed CTAs
- Social proof and trust indicators
- Benefit-focused copywriting
- Strong visual hierarchy
- Low-friction user experience

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🔧 Customization

### Colors

Edit the color palette in `tailwind.config.js`:

```javascript
colors: {
  'cobalt': { ... },
  'amber': { ... },
  'teal': { ... },
}
```

### Copy & Content

All copy is located in the section components within `src/components/sections/`.

### Styling

The project uses Tailwind CSS utility classes. Modify component styles directly or extend the Tailwind config.

## 📝 License

This project is proprietary and confidential.

## 🤝 Contributing

This is a private project. Please follow internal coding standards and review processes.

---

Built with ❤️ for Lighthouse

