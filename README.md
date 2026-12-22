# Shree Kitchenware

A premium, responsive retail demonstration website for **Shree Kitchenware**, built with React, Vite, React Router, Lucide icons, and Vanilla CSS.

> **Demonstration Notice:** All prices are sample INR demonstration prices, customer review slots are placeholders, contact details and map location are placeholders, and WhatsApp enquiry buttons remain in safe Preview Mode until a real business phone number is configured.

---

## Quick Start

```bash
cd shree-kitchenware
npm install
npm run dev
```

Open the local URL displayed in your terminal (typically `http://localhost:5173`).

## Production Build & Preview

```bash
npm run build
npm run preview
```

The production-ready static bundle is generated inside the `dist/` folder.

---

## Where to Edit Business Information

| What to change | File to edit |
|---|---|
| Store name, **WhatsApp number**, phone, email, address, opening hours | `src/config/storeConfig.js` |
| Category names, descriptions & cover photos | `src/data/categories.js` |
| Products, **actual INR prices**, SKUs, descriptions & specifications | `src/data/products.js` |
| Product & editorial images | `public/images/` |
| Colours, typography & spacing tokens | `src/index.css` |

### Enabling Real WhatsApp Links
Open `src/config/storeConfig.js` and replace:
```js
whatsappNumber: '91XXXXXXXXXX',
```
with your real WhatsApp Business number (country code + digits only, no `+` or spaces, e.g. `'919876543210'`). The WhatsApp Enquiry Composer will automatically switch from Preview Mode to a live `wa.me` chat link.

---

## Publishing Free Online

Because this app uses `HashRouter` and local product data (no paid APIs or backend required), it can be hosted free on:
- **Netlify:** Run `npm run build` and drag-and-drop `dist/` into Netlify Drop (or connect your Git repo with build command `npm run build` and publish directory `dist`).
- **Vercel:** Import the Git repository; Vite is detected automatically.
- **GitHub Pages:** Set `base: './'` in `vite.config.js` if serving from a subpath and deploy `dist/`.
