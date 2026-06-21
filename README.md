# Healthify Clinic — Website

A modern, responsive doctor's clinic website built with React, React Router, and Tailwind CSS. Fully scaffolded with placeholder content so you can swap in your own clinic's details quickly.

## Tech Stack
- React 18 (functional components + hooks)
- React Router v6
- Tailwind CSS v3
- Vite (build tool / dev server)
- lucide-react (icons)

## Getting Started

> **First time only:** delete the `node_modules` folder in this project before installing — it contains a partial install from initial setup that this build environment couldn't clean up. On Windows just delete the folder in File Explorer (or run `rmdir /s /q node_modules` in this directory), then proceed below.

```bash
npm install      # install dependencies
npm run dev       # start local dev server (http://localhost:5173)
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
```

## Folder Structure

```
src/
  components/
    layout/       Header, Footer, Layout (wraps every page)
    common/       LoadingSpinner, WhatsAppButton, BackToTop, SectionHeading
    cards/        ServiceCard, DoctorCard, TestimonialCard
    AppointmentForm.jsx
    ContactForm.jsx
    FAQAccordion.jsx
  pages/           One file per route (Home, About, Services, Doctors,
                    Appointments, Gallery, Testimonials, Contact, FAQ, NotFound)
  data/            Placeholder content — EDIT THESE FIRST
    clinicInfo.js  Clinic name, tagline, address, phone, email, hours, map, social
    services.js    List of medical services/departments
    doctors.js     Doctor profiles (name, specialization, photo, bio)
    testimonials.js Patient reviews
    faqs.js        FAQ accordion content
    gallery.js     Gallery images + captions
  hooks/           useDocumentTitle (per-page <title>), useScrollPosition
  App.jsx          Routes (lazy-loaded per page) + Suspense loading spinner
  main.jsx         App entry point
  index.css        Tailwind imports + global styles
```

## Customizing

1. **Clinic details** — edit `src/data/clinicInfo.js` (name, address, phone, WhatsApp number, email, working hours, Google Maps embed URL, social links).
2. **Doctors** — edit `src/data/doctors.js`. Replace the `image` URLs (currently placehold.co placeholders) with real photos — drop images in `public/` and reference them as `/your-image.jpg`.
3. **Services** — edit `src/data/services.js`. Icon options come from `lucide-react`; see the `iconMap` in `src/components/cards/ServiceCard.jsx` to add new icon keys.
4. **Gallery photos** — edit `src/data/gallery.js` the same way as doctor photos.
5. **Testimonials / FAQs** — edit `src/data/testimonials.js` and `src/data/faqs.js`.
6. **Colors** — the primary teal/blue theme is defined in `tailwind.config.js` under `theme.extend.colors` (`primary` and `accent`). Adjust the hex values to rebrand.
7. **Forms** — `AppointmentForm.jsx` and `ContactForm.jsx` currently simulate submission (show a success message, no backend). Wire the `handleSubmit` function in each to your email service or booking API.
8. **WhatsApp button** — uses `clinicInfo.whatsapp` (digits only, country code, no `+`).

## SEO Notes
- Each page sets its own `<title>` via the `useDocumentTitle` hook.
- Semantic HTML (`header`, `nav`, `main`, `section`, `footer`) is used throughout.
- For deeper SEO (per-page meta descriptions, structured data, sitemap), consider adding `react-helmet-async` and a static prerender step.

## Deployment
This is a standard Vite + React app — deploys directly to Netlify, Vercel, or any static host. Build with `npm run build` and deploy the `dist/` folder. Remember to configure your host's redirect rule so all routes fall back to `index.html` (required for React Router).
