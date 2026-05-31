# Design System Master File - MLB Athletic Theme

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Navegantes del Magallanes (MLB/Baseball Redesign)
**Category:** Sports Team/Club - High Energy Athletic Dashboard

---

## Global Rules

### Color Palette (Modo Oscuro & Modo Claro)

**Modo Oscuro (Por defecto):**

| Role | Hex | CSS Variable |
|------|-----|--------------|
| Primary (Electric Navy) | `#004BBB` | `--color-primary` |
| Secondary (Stadium Navy) | `#050F21` | `--color-bg` |
| Surface (Steel Slate) | `#0B1629` | `--color-surface` |
| Surface Hover | `#12223D` | `--color-surface-hover` |
| CTA/Accent (Championship Gold) | `#FFD300` | `--color-accent` |
| Accent Hover | `#E0BB00` | `--color-accent-hover` |
| Text (Clean White) | `#FFFFFF` | `--color-text` |
| Text Muted | `#94A3B8` | `--color-text-muted` |
| Field Green (Live Turf) | `#10B981` | `--color-turf` |
| Red Accent (Stitch Crimson) | `#EF4444` | `--color-stitch` |
| Borders | `#1E2D4A` | `--color-border` |

**Modo Claro:**

| Role | Hex | CSS Variable |
|------|-----|--------------|
| Primary (Electric Navy) | `#0055FF` | `--color-primary` |
| Secondary | `#F3F4F6` | `--color-bg` |
| Surface | `#FFFFFF` | `--color-surface` |
| Surface Hover | `#F8FAFC` | `--color-surface-hover` |
| CTA/Accent (Gold) | `#FFB300` | `--color-accent` |
| Accent Hover | `#E09E00` | `--color-accent-hover` |
| Text (Slate Black) | `#0F172A` | `--color-text` |
| Text Muted | `#64748B` | `--color-text-muted` |
| Field Green | `#059669` | `--color-turf` |
| Red Accent | `#DC2626` | `--color-stitch` |
| Borders | `#E2E8F0` | `--color-border` |

### Typography

- **Heading Font:** Bebas Neue (All-Caps Display Font for impact headers)
- **Subheading/Data Font:** Barlow Condensed (Tall, structured for stats, scoreboards, navigation)
- **Body Font:** Barlow (Clean athletic sans-serif for reading)
- **Mood:** athletic, energetic, sports-centric, action-packed, modern

**CSS Import:**
```css
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:wght@400;500;600;700;800;900&family=Barlow:wght@300;400;500;600;700;800&display=swap');
```

---

## Visual Sports Accents (New Additions)

### 1. Slanted Skew Effect
Use a skewed transformation `transform: skewX(-12deg)` on interactive buttons, active menu states, live badges, and category labels to convey speed, kinetic energy, and velocity. Include an opposite skew `transform: skewX(12deg)` on inner labels to keep text readable.

### 2. Baseball Pinstripes
Use repeating linear gradients for backgrounds of highlighted cards to pay homage to classic baseball uniforms:
```css
.jersey-pinstripe {
  background-image: repeating-linear-gradient(90deg, rgba(0, 75, 187, 0.05) 0px, rgba(0, 75, 187, 0.05) 1px, transparent 1px, transparent 20px);
}
```

### 3. Baseball Seam Stitching
Use a double red/gold dashed border line or custom accent to represent baseball stitching:
```css
.stitch-border {
  border-style: dashed;
  border-width: 1px;
  border-color: var(--color-stitch);
}
```

### 4. Stadium Lighting / LED Glow
Use bright text shadows and neon box shadows for scorecard digits and live indicators to simulate stadium tickers and field floodlights.

---

## Pre-Delivery Checklist

- [ ] No emojis used as icons (use Lucide SVG icons)
- [ ] Active tabs and interactive elements use the `athletic-skew` effect
- [ ] Text contrast maintains WCAG AA level (4.5:1)
- [ ] Typography uses Bebas Neue for headlines, Barlow for body
- [ ] Responsiveness tested at 375px, 768px, 1024px, 1440px
