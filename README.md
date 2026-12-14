# Purrfect Pantry

Purrfect Pantry is a small bakery in Somerville, MA that makes handmade cat treats.
This React SPA lets visitors browse the treats, read the FAQ, and place a pickup order.

**Live site:** https://Ing-Ruei-Hub.github.io/purrfect-pantry/

## Pages (hash-based routing)

| Hash | Page |
|---|---|
| `#home` | Home page with the main call to action |
| `#treats` | All treats, with search and filtering |
| `#order` | Order form, thank-you modal, and orders placed this visit |
| `#faq` | Frequently asked questions in an accordion |

Any other hash (or no hash) shows the home page. Reloading and the back/forward
buttons always show the page that matches the hash.

## Run it

```
npm install
npm run dev
```

To test the production build:

```
npm run build
npx serve dist
```

## Optional features to notice

1. **Skip link** on every page. It focuses `<main>` without changing the hash, so it never breaks routing.
2. **Hamburger menu** below 48rem, with `aria-expanded` on the toggle button. Escape closes it.
3. **Adaptive menu**: the same links show as a horizontal row at 48rem and wider.
4. **Sticky navigation**: the header uses `position: sticky`.
5. **Modal dialog**: the thank-you message uses `<dialog>` opened with `showModal()` through `useRef`. It has an × button in the top right and a Close button.
6. **One-column form layout** on the Order page.
7. **JS validation**: name, email (format), treat, and number of bags (1 to 12) are checked on blur and on submit, with messages shown in the page and `aria-invalid` on the field.
8. **Collected data**: orders placed are listed under "Your orders this visit" until the page reloads.
9. **Alternating rows**: the orders table uses `:nth-child(even)`.
10. **Accordion** on the FAQ page with `aria-expanded`, `aria-controls`, and a labelled region for each of the 4 answers.
11. **Search and filtering** on the Treats page (search by text, filter by texture).
12. **CTA mix**: each page has at most one CTA ("Browse our treats" or "Place order"); other links and buttons use a plain style.
13. **Adaptive layouts**: the home hero, promises, treat filters, and order page change layout at wider viewports.

## Design principles

- **Hierarchy**: page titles, section titles, card titles, then muted body text.
- **Proximity**: hints and error messages sit right under their fields; a card's category, name, description, and price are grouped together.
- **Balance**: the home hero places text and illustration side by side; the order page pairs the form with the order list.
- **Emphasis**: the single red CTA on each page and the red error text with "Error:" labels.
