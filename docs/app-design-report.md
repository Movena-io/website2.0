# Movena app: design system report (extract for the website)

Source: the Movena app repo, read by Claude Code on 06.11.2026 (Next 15.5, Tailwind 3, shadcn "new-york"). This file holds sections 1 to 5 of that report, which is everything the website foundation needs: versions, tokens, fonts and UI primitives. The screens (leads, quotes, calendar, crew, vehicles, invoices, dashboard), status colours and Danish UI copy are not here; they are added later for the product visuals.

Things to know first:
- The app is light-only. A `.dark` token block exists in the CSS, but nothing applies the class. The website is light-only too.
- There are two UI primitive sets. Use the token-based set (`components/ui`, section 5a). The older slate/blue set is not used on the website.
- Every large radius is really 4px. `rounded-md`, `-lg`, `-xl`, `-2xl` and `-3xl` all resolve to 4px because of the `borderRadius` override in `tailwind.config.js`. Copy that config exactly or the corners come out too round.
- `--muted` is white, so `bg-muted` is white. A light grey fill comes from `bg-accent` (`#F1F5F9`).

---

## 1. Versions

| Package | Version |
| --- | --- |
| next | 15.5.28 |
| react / react-dom | 18.3.1 |
| tailwindcss | 3.4.19 |
| tailwindcss-animate | 1.0.7 |
| tailwind-merge | 2.6.1 |
| clsx | 2.1.1 |
| lucide-react | 1.18.0 |
| class-variance-authority | 0.7.1 |
| next-intl | 4.13.0 |
| sonner | 2.0.7 |

Radix, installed versions: avatar 1.1.12, checkbox 1.3.4, dialog 1.1.16, dropdown-menu 2.1.17, label 2.1.9, popover 1.1.16, radio-group 1.4.0, scroll-area 1.2.11, select 2.3.0, separator 1.1.9, slot 1.2.5, switch 1.3.0, tabs 1.1.14, tooltip 1.2.9.

Tailwind is v3: `tailwind.config.js`, `darkMode: "class"`, PostCSS with `tailwindcss` and `autoprefixer`. There is no `@theme` block. Colours are HSL CSS variables in `app/globals.css`.

`components.json`:

```json
{
  "style": "new-york", "rsc": false, "tsx": true,
  "tailwind": { "config": "tailwind.config.js", "css": "app/globals.css", "baseColor": "slate", "cssVariables": true, "prefix": "" },
  "iconLibrary": "lucide",
  "aliases": { "components": "@/components", "ui": "@/components/ui", "lib": "@/lib", "utils": "@/lib/utils", "hooks": "@/hooks" }
}
```

`postcss.config.js` is `{ plugins: { tailwindcss: {}, autoprefixer: {} } }`. No font-size, spacing or other shadow scale is overridden; the Tailwind defaults apply.

`lib/utils.ts`: `cn(...inputs) = twMerge(clsx(inputs))`.

---

## 2. Theme tokens

### `tailwind.config.js` (comments shortened, all values unchanged)

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background) / <alpha-value>)",
        foreground: "hsl(var(--foreground) / <alpha-value>)",
        card: {
          DEFAULT: "hsl(var(--card) / <alpha-value>)",
          foreground: "hsl(var(--card-foreground) / <alpha-value>)",
        },
        popover: {
          DEFAULT: "hsl(var(--popover) / <alpha-value>)",
          foreground: "hsl(var(--popover-foreground) / <alpha-value>)",
        },
        primary: {
          DEFAULT: "hsl(var(--primary) / <alpha-value>)",
          foreground: "hsl(var(--primary-foreground) / <alpha-value>)",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary) / <alpha-value>)",
          foreground: "hsl(var(--secondary-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted) / <alpha-value>)",
          foreground: "hsl(var(--muted-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "hsl(var(--accent) / <alpha-value>)",
          foreground: "hsl(var(--accent-foreground) / <alpha-value>)",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
        },
        success: {
          DEFAULT: "hsl(var(--success) / <alpha-value>)",
          foreground: "hsl(var(--success-foreground) / <alpha-value>)",
        },
        warning: {
          DEFAULT: "hsl(var(--warning) / <alpha-value>)",
          foreground: "hsl(var(--warning-foreground) / <alpha-value>)",
        },
        border: "hsl(var(--border) / <alpha-value>)",
        input: "hsl(var(--input) / <alpha-value>)",
        ring: "hsl(var(--ring) / <alpha-value>)",
        // The app registers brand colours only as CSS variables (--navy, --teal, --orange),
        // NOT as Tailwind colours, because a single-value `teal` or `orange` would overwrite
        // Tailwind's default scales. On the website, register them as brand-navy and brand-teal.
        sidebar: {
          DEFAULT: "hsl(var(--sidebar) / <alpha-value>)",
          foreground: "hsl(var(--sidebar-foreground) / <alpha-value>)",
          primary: {
            DEFAULT: "hsl(var(--sidebar-primary) / <alpha-value>)",
            foreground: "hsl(var(--sidebar-primary-foreground) / <alpha-value>)",
          },
          accent: {
            DEFAULT: "hsl(var(--sidebar-accent) / <alpha-value>)",
            foreground: "hsl(var(--sidebar-accent-foreground) / <alpha-value>)",
          },
          border: "hsl(var(--sidebar-border) / <alpha-value>)",
          ring: "hsl(var(--sidebar-ring) / <alpha-value>)",
        },
        chart: {
          1: "hsl(var(--chart-1) / <alpha-value>)",
          2: "hsl(var(--chart-2) / <alpha-value>)",
          3: "hsl(var(--chart-3) / <alpha-value>)",
          4: "hsl(var(--chart-4) / <alpha-value>)",
          5: "hsl(var(--chart-5) / <alpha-value>)",
        },
      },
      // All radius tokens pinned to 4px; xs/sm = 2px. Sharp Linear/Attio look.
      borderRadius: {
        none: "0",
        xs: "0.125rem",
        sm: "0.125rem",
        DEFAULT: "0.25rem",
        md: "0.25rem",
        lg: "0.25rem",
        xl: "0.25rem",
        "2xl": "0.25rem",
        "3xl": "0.25rem",
        panel: "0.375rem",   // 6px: modal and panel surfaces
        full: "9999px",
      },
      boxShadow: {
        pop: "0 1px 2px rgba(0,0,0,.04), 0 8px 24px -8px rgba(0,0,0,.18)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      keyframes: {
        "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
        "accordion-up": { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
```

### `app/globals.css`: the parts the website needs

Left out because they are app-only: AddressAutocomplete styling, mobile-shell and cockpit-frame scroll locks, kanban classes, ghost-input, the save-button glow, print rules and the `.dark` block.

```css
/* Fallback font while Manrope loads: Arial tuned to Manrope's metrics */
@font-face {
  font-family: "Manrope Fallback";
  src: local("Arial");
  ascent-override: 103.31%;
  descent-override: 29.07%;
  line-gap-override: 0%;
  size-adjust: 103.19%;
}

@tailwind base;
@tailwind components;
@tailwind utilities;

/* Movena design tokens: HSL space-separated (no hsl() wrapper) so <alpha-value> works. */
:root {
  /* Brand */
  --navy: 216 69% 14%;                 /* #0B1F3B */
  --teal: 199 76% 53%;                 /* #29ABE2 */
  --orange: 21 90% 48%;                /* #EA580C (the website does not use orange) */

  /* Surface / text */
  --background: 0 0% 100%;             /* #FFFFFF */
  --foreground: 222 47% 11%;           /* #0F172A, slate-900 */
  --card: 0 0% 100%;
  --card-foreground: 222 47% 11%;
  --popover: 0 0% 100%;
  --popover-foreground: 222 47% 11%;

  /* Action / state */
  --primary: 224 76% 48%;              /* #1D4ED8, blue-700 */
  --primary-foreground: 0 0% 100%;
  --secondary: 0 0% 100%;
  --secondary-foreground: 216 69% 14%; /* navy */
  --muted: 0 0% 100%;
  --muted-foreground: 215 19% 35%;     /* #475569, slate-600 */
  --accent: 210 40% 96%;               /* #F1F5F9, slate-100 */
  --accent-foreground: 224 76% 48%;

  /* Semantic */
  --destructive: 0 73% 50%;            /* #DC2626 */
  --destructive-foreground: 0 0% 100%;
  --success: 142 76% 36%;              /* #16A34A */
  --success-foreground: 0 0% 100%;
  --warning: 38 92% 50%;               /* #F59E0B */
  --warning-foreground: 222 47% 11%;

  /* Lines / focus */
  --border: 0 0% 90%;                  /* ~#E5E5E5 */
  --input: 0 0% 93%;                   /* ~#EDEDED */
  --ring: 224 76% 48%;                 /* primary */

  /* Charts (recharts), not used on the website */
  --chart-1: 224 76% 48%;
  --chart-2: 199 76% 53%;
  --chart-3: 21 90% 48%;
  --chart-4: 142 76% 36%;
  --chart-5: 216 69% 14%;

  /* Sidebar (navy chrome in the app); the website footer uses --navy directly */
  --sidebar: 216 69% 14%;
  --sidebar-foreground: 0 0% 100%;
  --sidebar-primary: 0 0% 100%;
  --sidebar-primary-foreground: 216 69% 14%;
  --sidebar-accent: 0 0% 100%;
  --sidebar-accent-foreground: 0 0% 100%;
  --sidebar-border: 0 0% 100%;
  --sidebar-ring: 0 0% 100%;

  --radius: 0.25rem;
}

html,
body {
  max-width: 100vw;
  overflow-x: hidden;
}

@layer base {
  * {
    border-color: hsl(var(--border));
  }
  body {
    color: hsl(var(--foreground));
    background: hsl(var(--background));
    font-family: var(--font-sans), Manrope, ui-sans-serif, system-ui, sans-serif;
    font-feature-settings: "cv11", "ss01";
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
  table {
    font-variant-numeric: tabular-nums;
  }
}

a {
  color: inherit;
  text-decoration: none;
}

/* The app's typography utilities (reference only; the website uses the marketing scale in CLAUDE.md) */
@layer utilities {
  .text-page-title { font-size: 24px; font-weight: 600; line-height: 1.2; }
  .text-section    { font-size: 18px; font-weight: 600; line-height: 1.3; }
  .text-label      { font-size: 14px; font-weight: 500; }
  .text-body       { font-size: 14px; font-weight: 400; }
  .text-body-sm    { font-size: 13px; font-weight: 400; }
  .text-caption    { font-size: 12px; font-weight: 500; }
  .tabular { font-variant-numeric: tabular-nums; }
}
```

### Colour reference

| Token | Value | Use |
| --- | --- | --- |
| background / card / popover | `#FFFFFF` | Page and surfaces |
| foreground | `#0F172A` | Text |
| primary | `#1D4ED8` | Buttons, links, active states |
| primary-foreground | `#FFFFFF` | Text on primary |
| muted | `#FFFFFF` (white, not grey) | |
| muted-foreground | `#475569` | Secondary text |
| accent | `#F1F5F9` | Hover fill, menus, light grey sections |
| accent-foreground | `#1D4ED8` | |
| destructive | `#DC2626` | |
| success | `#16A34A` | |
| warning | `#F59E0B` | |
| border | ~`#E5E5E5` (0 0% 90%) | All borders |
| input | ~`#EDEDED` (0 0% 93%) | Input borders |
| ring | `#1D4ED8` | Focus ring |
| navy | `#0B1F3B` | Dark chrome; on the website, the footer and dark bands |
| teal | `#29ABE2` | CSS variable only |
| orange | `#EA580C` | CSS variable only; not used on the website |

The viewport theme colour in the app is `#1d4ed8`.

---

## 3. Fonts

- Manrope only. The app self-hosts six variable `.woff2` subsets (latin, latin-ext, cyrillic, cyrillic-ext, greek, vietnamese) with `next/font/local`, `weight: "400 800"`, `display: "swap"`, `--font-sans` set on the latin file, and the "Manrope Fallback" above. **On the website, use `next/font/google` for Manrope instead** (weights 400 to 800, latin and latin-ext): Next downloads and self-hosts it at build time, so visitors make no request to Google.
- `<body className={manrope.variable}>`. The base layer in section 2 sets the family, `font-feature-settings: "cv11", "ss01"`, antialiasing and tabular numbers in tables.
- Weights in use: 400 (`font-normal`), 500 (`font-medium`), 600 (`font-semibold`), 700 (`font-bold`).
- Mono exceptions in the app (case numbers, plates): `"SF Mono", Menlo, monospace`. Not needed on the website.
- App size scale for reference: page title `text-xl md:text-2xl font-bold tracking-tight`, body 14px, table body 13px, meta 11 to 12px, uppercase eyebrow `text-[10px] font-semibold uppercase tracking-[0.08em]`, KPI figure `text-[18px] font-semibold tabular-nums`. The website has its own larger scale in CLAUDE.md.

---

## 4. Dark mode

Exists in the CSS only. `darkMode: "class"` is set and a `.dark` block is defined, but nothing ever adds the class, and there is no OS-preference handling. Build the website in light mode only.

---

## 5. UI primitives

### 5a. `components/ui/` (token-based shadcn set)

**`button.tsx`**

```tsx
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all duration-75 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);
// Button = forwardRef, supports asChild via Radix Slot; className merged with cn(buttonVariants({variant,size,className}))
```

Website addition: a marketing size, `h-12 px-6 text-base font-semibold` (48px tall).

**`badge.tsx`**

```tsx
const badgeVariants = cva(
  "inline-flex items-center rounded-sm border border-transparent px-2 py-0.5 text-[11px] font-normal transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        secondary: "bg-neutral-100 text-neutral-700",
        destructive: "bg-red-600/[0.06] text-red-800",
        outline: "border-border text-foreground bg-transparent",
        success: "bg-green-600/[0.06] text-green-800",
        warning: "bg-amber-600/[0.06] text-amber-800",
        error: "bg-red-600/[0.06] text-red-800",
        neutral: "bg-neutral-100 text-neutral-700",
      },
    },
    defaultVariants: { variant: "neutral" },
  },
);
// renders a <div>
```

**`card.tsx`**

```tsx
Card:            "rounded border bg-card p-4 text-card-foreground"
CardHeader:      "flex flex-col space-y-1.5 p-6"
CardTitle:       "font-semibold leading-none tracking-tight"
CardDescription: "text-sm text-muted-foreground"
CardContent:     "p-6 pt-0"
CardFooter:      "flex items-center p-6 pt-0"
// The app's dashboard overrides: <Card className="... border-border p-0 shadow-none">
```

**`input.tsx` and `textarea.tsx`**

```tsx
Input:    "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
Textarea: "flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
```

**`select.tsx`** (Radix select)

```tsx
SelectTrigger: "flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background data-[placeholder]:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1"
  // trailing icon: <ChevronDown className="h-4 w-4 opacity-50" />
SelectContent: "relative z-50 max-h-[var(--radix-select-content-available-height)] min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in ... fade/zoom-95/slide-in-from-*-2"
SelectItem: "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
  // check indicator: <Check className="h-4 w-4" /> at "absolute right-2 flex h-3.5 w-3.5 items-center justify-center"
```

**Other primitives the website needs** (class summaries from the report)

| File | What it is |
| --- | --- |
| `label.tsx` | Radix label |
| `checkbox.tsx` | Radix checkbox: `h-4 w-4 rounded-sm border border-primary shadow`; checked fills `bg-primary` with a white `Check` icon |
| `dropdown-menu.tsx` | Radix menu: content `rounded-md border bg-popover p-1 shadow-md` (up to `shadow-lg`), item `rounded-sm px-2 py-1.5 text-sm focus:bg-accent` |
| `sheet.tsx` | Radix side sheet: overlay `bg-black/80`, close button `X h-4 w-4` |
| `popover.tsx` | `z-50 w-72 rounded-md border bg-popover p-4 shadow-md` |
| `separator.tsx` | Radix separator |
| `skeleton.tsx` | `animate-pulse rounded-md bg-primary/10` |
| `tooltip.tsx` | `rounded-md bg-primary px-3 py-1.5 text-xs text-primary-foreground` |

---

## 6. Other things that define the look

- **Icons:** lucide-react, `strokeWidth={1.5}` by default; KPI-card icons use `strokeWidth={1.75}` at `h-4 w-4`.
- **Shadows in use:** `shadow-sm` on cards, `shadow-md` on menus and popovers, `shadow-lg` on dialogs and dragged cards, and `shadow-pop` (`0 1px 2px rgba(0,0,0,.04), 0 8px 24px -8px rgba(0,0,0,.18)`) on floating panels. The website uses only `shadow-pop`.
- **Motion:** buttons use `active:scale-[0.98]` with `duration-75`; cards lift with `hover:-translate-y-px`; `tailwindcss-animate` supplies `animate-in`, `fade-in-0`, `zoom-in-95` and `slide-in-from-*` for popovers and dialogs. The app does not allow plain spinners (`animate-spin`, `Loader2`) in new code; it uses its own Movena loader components.
- **Radii:** 4px for `rounded`, `-md`, `-lg`, `-xl`, `-2xl`, `-3xl`; 2px for `-sm` and `-xs`; 6px for `rounded-panel`; 9999px for `rounded-full`.
- **Layout constants:** app header height 56px (`h-14`); page gutters `px-6` (headers) and `px-8` (tab and kanban rows); kanban gap `gap-3`.
- **Logos in the app's `public/`:** `movena-horizontal-inverse.svg` (white on navy) and `movena-mark-inverse.svg`. The inverse files are white, so they only work on navy. The website needs the primary (dark and blue) versions on white.
- **UI text rule:** no em dashes in UI text; "—" only as an empty value.
