# Serenity Nails & Spa — Portfolio Website

A luxury nail salon website built with React, TypeScript, Vite, and Framer Motion. This is a portfolio project for A&M Studios showcasing high-quality web design for small businesses.

## 🎨 Design Features

- **Elegant Color Palette**: Soft blush pink, rose gold, and cream tones
- **Premium Typography**: Playfair Display for headings, Inter for body text
- **Smooth Animations**: Scroll-triggered animations with Framer Motion
- **Fully Responsive**: Mobile-first design that looks great on all devices
- **Conversion-Focused**: Strategic CTA placement and user journey optimization

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Navigate to the project directory**
   ```bash
   cd serenity-nails
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:5173`
   - The site should be running!

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
serenity-nails/
├── src/
│   ├── components/
│   │   ├── shared/          # Reusable components
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Button.tsx
│   │   │   └── SectionHeading.tsx
│   │   └── sections/        # Page sections
│   │       ├── Hero.tsx
│   │       ├── Services.tsx
│   │       ├── About.tsx
│   │       ├── Gallery.tsx
│   │       ├── Testimonials.tsx
│   │       ├── CTA.tsx
│   │       └── Contact.tsx
│   ├── data/
│   │   └── content.ts       # All site content (easily editable)
│   ├── styles/
│   │   ├── variables.module.css  # Design tokens
│   │   └── globals.css           # Global styles
│   ├── types.ts             # TypeScript interfaces
│   ├── App.tsx              # Main app component
│   └── main.tsx             # Entry point
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 🎯 Key Sections

1. **Hero** — Headline, subheadline, and dual CTAs with beautiful imagery
2. **Services** — 4 service cards showcasing offerings
3. **About** — Brand story with image and value propositions
4. **Gallery** — Portfolio of nail art and spa work
5. **Testimonials** — 3 client reviews with ratings
6. **CTA** — Pre-contact conversion push
7. **Contact** — Booking form and business information

## 🎨 Customization

### Change Content

Edit `src/data/content.ts` to update:
- Business information
- Service descriptions
- Testimonials
- All copy and messaging

### Change Colors

Edit `src/styles/variables.module.css` to modify:
- Color palette
- Typography
- Spacing
- Border radius
- Shadows

### Change Images

Replace image URLs in:
- `src/components/sections/Hero.tsx`
- `src/components/sections/About.tsx`
- `src/data/content.ts` (gallery items)

## 🛠️ Technologies Used

- **React 18** — UI framework
- **TypeScript** — Type safety
- **Vite** — Build tool and dev server
- **Framer Motion** — Animation library
- **CSS Modules** — Scoped styling
- **Google Fonts** — Playfair Display & Inter

## 📱 Responsive Breakpoints

- **Mobile**: < 480px
- **Tablet**: 481px - 768px
- **Desktop**: 769px - 968px
- **Large Desktop**: > 968px

## ♿ Accessibility Features

- Semantic HTML elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Respects `prefers-reduced-motion`
- High color contrast ratios

## 📄 License

This is a portfolio project for A&M Studios. All rights reserved.

## 🙏 Credits

**Design & Development**: A&M Studios  
**Images**: Unsplash (placeholder images)  
**Fonts**: Google Fonts

---

Built with ❤️ by A&M Studios
