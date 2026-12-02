# VELORA DIGITAL — AGENT GUIDELINES

## Project Overview & Architecture
Velora Digital is a boutique web design and local SEO studio serving high-trust commercial clients (clinics, real estate advisory firms, culinary brands, and professional services).
- **Stack:** Next.js 16 (App Router, `proxy.ts`), React 19, TypeScript, Tailwind CSS 3.4.19, `next/font/local`, React Bits, GSAP (Core, ScrollTrigger, SplitText where justified), Lenis, and Resend.
- **Deployment Target:** Single-instance Render Web Service (`npm run build && npm start`) on Node.js 24.x.
- **Core Principle:** Commercial clarity, intentional visual composition, photography-led storytelling, and disciplined motion over flashy, ungrounded effects.

---

## 1. Design Authority Order
Always resolve implementation conflicts using this strict hierarchy:
1. **Approved Velora Rebuild Implementation Plan & Visual Freeze Gates**
2. **Existing frozen experience milestones**
3. **Accessibility and functional requirements** (WCAG 2.1 AA, keyboard navigability, 44×44px touch targets)
4. **Vercel Web Interface Guidelines** (Quality-control layer for interactions, layout, and motion)
5. **Personal aesthetic preference**

---

## 2. Velora Visual & Honesty Rules
- **Aesthetic:** Contemporary, art-directed, photography-led, and commercially credible. Each of the six experiences (`04 Modern` default, `01 Architect`, `02 Classic`, `03 Editorial`, `05 Atelier`, `06 Noir`) must remain structurally distinct even in grayscale.
- **Plain Commercial Language:** Avoid design-school jargon; communicate clear buyer outcomes.
- **Prohibited Tropes:**
  - No generic SaaS dashboard cards, floating metric widgets, or stacked `backdrop-filter` chrome collisions.
  - No `70vw` animated `filter: blur(...)` background blobs or infinite decorative animation loops.
  - No fake testimonials, fabricated metric counters, invented client logos, or RERA/medical claims.
- **Honesty:** Maintain explicit conceptual demonstration labels on showcase projects (*Aurora Clinic*, *Aarav Properties*, *The Spice Room*).

---

## 3. Motion, GSAP & Lenis Rules
- **Immediate Hero First Paint:** Hero `<h1>`, subcopy, primary CTA, and critical hero media must render visible (`opacity: 1`) in SSR HTML — never hidden until JS hydration or `IntersectionObserver`.
- **Property Priority:** Prefer `transform` and `opacity` first, SVG `stroke-dashoffset` second, and `clip-path` only where profiling confirms smooth frame times. Strictly avoid animating layout properties (`height`, `width`, `margin`, `padding`, `top`, `left`) or using `transition: all`.
- **Single-Loop Lifecycle:** Maintain at most one root `Lenis` instance synced with `gsap.ticker` (and disabled when `prefers-reduced-motion: reduce` is active).
- **Strict Cleanup:** Scope every experience's GSAP animations inside `gsap.context()` and call `ctx.revert()` on unmount/switch so rapid switching and React StrictMode never leak listeners or ScrollTriggers.
- **No Scroll-Jacking:** Scroll choreography must remain responsive, reversible, and accessible.

---

## 4. Accessibility & Security Rules
- **Keyboard Operable & Focus Management:** Full keyboard navigation with `:focus-visible`, `inert` + `aria-hidden="true"` on closed drawers, `Escape` to close, and focus restoration.
- **Reduced Motion:** Honor `prefers-reduced-motion: reduce` by disabling `Lenis`, bypassing `SplitText`/scroll scrubs, and settling transitions cleanly.
- **Touch Ergonomics & Numerics:** Minimum 44×44px touch targets on mobile controls and `font-variant-numeric: tabular-nums` on prices/counters.
- **API & Input Security:** Enforce bounded `10 KB` streaming body limits, strict server-side schema validation, `CF-Connecting-IP` trusted proxy handling, bounded sliding-window rate limits, concurrency-safe `409` duplicate suppression without storing raw PII, and server-only `Resend` secrets.
