// ============================================================================ //
// VELORA DIGITAL — 04 MODERN EXPERIENCE PRESENTATION RENDERER                  //
// Architecture V10: Three Independently Art-Directed Website Worlds            //
// Zero-framework SSR · Strict ₹0 runtime libraries · WCAG 2.1 AA Compliant    //
// ============================================================================ //

const { CONFIG } = require('../data');
const { escapeHTML } = require('../components');

/**
 * Modern Studio Minimalist Gallery Masthead
 */
function ModernHeader(currentPath) {
    const navLink = (hash, label, num) => {
        return `<a href="${hash}" class="modern-masthead-link whitespace-nowrap px-2.5 lg:px-3.5 py-2 min-h-[44px] flex items-center gap-1.5 text-xs font-semibold tracking-wider text-slate-700 hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-colors">
            <span class="text-[10px] text-blue-700 font-bold">${num}</span>
            <span>${label}</span>
        </a>`;
    };

    const mobileLink = (hash, label, num) => {
        return `<a href="${hash}" class="modern-mobile-link flex items-center justify-between px-4 py-3 min-h-[44px] rounded-xl text-sm font-semibold tracking-wide text-slate-800 hover:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-colors">
            <span class="flex items-center gap-3">
                <span class="text-xs font-bold text-blue-700">${num}</span>
                <span>${label}</span>
            </span>
            <span class="text-xs text-slate-600" aria-hidden="true">→</span>
        </a>`;
    };

    return `
    <header class="modern-header sticky top-0 z-50 w-full bg-[#FAF9F5]/95 backdrop-blur-md border-b border-slate-200/80 transition-colors duration-300" role="banner" aria-label="Velora Modern Gallery Navigation">
        <div class="w-full px-3 sm:px-6 lg:px-10">
            <div class="flex items-center justify-between gap-2 sm:gap-3 h-14 sm:h-16">

                <!-- Studio Exhibition Mark -->
                <a href="/" class="flex items-center gap-2 sm:gap-2.5 min-w-0 shrink group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg p-1 min-h-[44px]" aria-label="Velora Digital Home">
                    <div class="w-8 h-8 shrink-0 rounded-lg bg-slate-900 text-white flex items-center justify-center font-black text-xs shadow-sm transition-transform duration-200 group-hover:scale-105">
                        VD
                    </div>
                    <div class="flex flex-col min-w-0">
                        <div class="flex items-center gap-1.5">
                            <span class="font-black text-sm tracking-tight text-slate-900 leading-none">VELORA</span>
                            <span class="px-1.5 py-0.5 rounded text-[8px] sm:text-[9px] font-bold tracking-wider bg-blue-100 text-blue-900 whitespace-nowrap">MODERN EXHIBITION</span>
                        </div>
                        <span class="text-[9px] font-bold uppercase tracking-widest text-slate-600 truncate">Spatial Exhibition</span>
                    </div>
                </a>

                <!-- Desktop Exhibition Beacons -->
                <nav class="hidden md:flex items-center gap-0.5 lg:gap-1 bg-white/95 border border-slate-200/90 rounded-full px-2.5 lg:px-3 py-0.5 shadow-sm shrink-0" aria-label="Exhibition Sections">
                    ${navLink('#exhibition-stage', 'Website Worlds', '01')}
                    ${navLink('#spatial-pricing', 'Typographic Tariff', '02')}
                    ${navLink('#spatial-intake', 'Studio Commission', '03')}
                </nav>

                <!-- Action CTA & Mobile Trigger -->
                <div class="flex items-center gap-2 sm:gap-2.5 shrink-0">
                    <a href="#spatial-intake" class="tactile-control hidden sm:inline-flex md:hidden lg:inline-flex items-center gap-2 whitespace-nowrap px-3.5 lg:px-4 py-2 min-h-[44px] rounded-full text-xs font-bold tracking-wider uppercase bg-slate-900 hover:bg-blue-700 text-white shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
                        <span>Commission Studio</span>
                        <span aria-hidden="true">→</span>
                    </a>
                    <button type="button" id="modern-mobile-menu-btn" class="md:hidden p-2 min-h-[44px] min-w-[44px] rounded-xl bg-white border border-slate-200 text-slate-800 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600" aria-label="Toggle exhibition index" aria-expanded="false" aria-controls="modern-mobile-drawer">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>

        <!-- Mobile Drawer Navigation -->
        <div id="modern-mobile-drawer" class="modern-mobile-drawer md:hidden fixed inset-x-4 top-16 z-50 p-5 rounded-2xl bg-white border border-slate-200 shadow-2xl" aria-hidden="true" inert role="dialog" aria-modal="true" aria-label="Mobile Exhibition Index">
            <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-200">
                <span class="text-xs font-bold uppercase tracking-widest text-slate-600">Exhibition Index</span>
                <button type="button" id="modern-mobile-close-btn" class="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-slate-700 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600" aria-label="Close navigation menu">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
            <div class="flex flex-col gap-1">
                ${mobileLink('#exhibition-stage', 'Website Worlds Exhibition', '01')}
                ${mobileLink('#spatial-pricing', 'Typographic Tariff (Pricing)', '02')}
                ${mobileLink('#spatial-intake', 'Studio Commission & Intake', '03')}
            </div>
            <div class="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between">
                <span class="text-xs font-semibold text-slate-600">Velora Digital Studio</span>
                <a href="#spatial-intake" class="modern-mobile-link inline-flex items-center min-h-[44px] px-2 text-xs font-bold text-blue-700 hover:underline">Commission →</a>
            </div>
        </div>
    </header>`;
}

/**
 * WORLD 1: AURORA CLINIC — "The Restorative Journal"
 * Visual Grammar: Editorial Alabaster Folio, Left Marginalia Rail, Arch-Clipped Contour Plate,
 * Hanging Pullquote, Non-Diagnostic Visual Balance Study, Unboxed Care Index, Light Practice Colophon.
 */
function renderAuroraWorld() {
    return `
    <article id="world-aurora" class="website-world active w-full" data-world="aurora" aria-label="Aurora Clinic Signature Design Concept">
        <div class="aurora-folio-shell relative bg-[#FAF6EE] text-[#16261D] rounded-2xl sm:rounded-[2rem] border border-[#D6CEC0] shadow-xl overflow-hidden">

            <!-- Static Paper Stock Grain Layer (Zero Continuous Loop) -->
            <div class="aurora-paper-grain absolute inset-0 pointer-events-none" aria-hidden="true"></div>

            <!-- 1. Double-Rule Editorial Journal Masthead (Non-Sticky) -->
            <div class="relative z-10 px-5 sm:px-10 pt-5 pb-4 border-b border-[#D6CEC0]">
                <div class="pb-3 border-b border-[#D6CEC0]/70 flex flex-wrap items-center justify-between gap-3">
                    <div class="flex items-baseline gap-2.5 min-w-0">
                        <span class="font-serif text-xl sm:text-2xl tracking-wide text-[#16261D] font-medium">AURORA</span>
                        <span class="text-[10px] uppercase tracking-[0.18em] text-[#345242] font-semibold hidden sm:inline">Clinic of Aesthetic Medicine</span>
                    </div>
                    <div class="flex flex-wrap items-center gap-3 sm:gap-5 text-xs text-[#345242]">
                        <span class="font-serif italic text-sm text-[#8F4A32] hidden md:inline">Folio No. 01</span>
                        <a href="#aurora-philosophy-essay" class="min-h-[44px] inline-flex items-center hover:text-[#16261D] underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4735] rounded px-1 transition-colors">Philosophy</a>
                        <a href="#aurora-balance-study" class="min-h-[44px] inline-flex items-center hover:text-[#16261D] underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4735] rounded px-1 transition-colors">Balance Study</a>
                        <a href="#aurora-practice-colophon" id="aurora-nav-cta" class="tactile-control min-h-[44px] inline-flex items-center px-3 font-semibold text-[#1F4735] border-b-2 border-[#1F4735] hover:text-[#16261D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4735] transition-colors">
                            Practice Inquiry
                        </a>
                    </div>
                </div>
                <div class="pt-2.5 flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.16em] text-[#345242]">
                    <span>Signature Design Concept · Aesthetic Healthcare Publication</span>
                    <span class="text-[#8F4A32] font-semibold">Sample Editorial Content</span>
                </div>
            </div>

            <!-- 2. Asymmetric 12-Col Folio Hero: Marginalia Rail + Arch Contour Plate -->
            <div class="relative z-10 px-5 sm:px-10 pt-5 sm:pt-10 lg:pt-11 pb-8 sm:pb-12">
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start">

                    <!-- Col 1-3: Left Marginalia Rail (Hosts Desktop Lens Callout in Calm Negative Space) -->
                    <aside class="lg:col-span-3 relative min-w-0 border-b lg:border-b-0 lg:border-r border-[#D6CEC0] pb-3.5 lg:pb-0 lg:pr-6">
                        <div class="flex flex-wrap lg:flex-col gap-x-5 gap-y-2.5 text-[11px] text-[#345242]">
                            <div>
                                <span class="text-[10px] uppercase tracking-[0.18em] text-[#8F4A32] font-semibold block">Folio Index</span>
                                <span class="font-serif italic text-base text-[#16261D]">Anatomical Restraint</span>
                            </div>
                            <ol class="hidden lg:flex flex-col gap-1.5 pt-3 border-t border-[#D6CEC0]/70 text-[11px]">
                                <li><a href="#aurora-philosophy-essay" class="min-h-[44px] flex items-center hover:text-[#16261D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4735] rounded">01 · Restraint Monograph</a></li>
                                <li><a href="#aurora-balance-study" class="min-h-[44px] flex items-center hover:text-[#16261D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4735] rounded">02 · Visual Balance Study</a></li>
                                <li><a href="#aurora-directory" class="min-h-[44px] flex items-center hover:text-[#16261D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4735] rounded">03 · Care Architecture</a></li>
                            </ol>
                            <div class="lg:pt-3 lg:border-t lg:border-[#D6CEC0]/70 text-[10px] uppercase tracking-[0.14em] text-[#345242]">
                                Non-Diagnostic Showcase · Zero Aggressive Timers
                            </div>
                        </div>
                        <!-- Curatorial Design Lens Overlay (Desktop: anchored cleanly in empty marginalia column below index) -->
                        <div class="design-lens-layer hidden lg:block absolute top-full left-0 right-4 mt-5 z-30 pointer-events-none opacity-0 transition-opacity duration-200">
                            <div class="flex flex-col items-start gap-2 text-left">
                                <div class="bg-[#16261D] text-[#FAF6EE] text-[10px] font-mono px-2.5 py-1 rounded shadow-sm">
                                    LENS: EDITORIAL ALABASTER FOLIO
                                </div>
                                <div class="border border-dashed border-[#345242] p-2.5 rounded bg-[#FAF6EE]/95 text-[10px] leading-relaxed text-[#16261D] font-mono">
                                    Cormorant Garamond + Marginalia Rail + Arch Clip &amp; Contour Draw Reveal
                                </div>
                            </div>
                        </div>
                    </aside>

                    <!-- Col 4-12: Towering Serif Headline + Arch-Clipped Botanical Contour Plate -->
                    <div class="lg:col-span-9 min-w-0">
                        <h2 class="aurora-blur-headline font-serif text-[2rem] sm:text-5xl lg:text-[3.35rem] font-normal tracking-tight text-[#16261D] leading-[1.08] mb-3.5 sm:mb-5">
                            Calm, Considered Digital Experiences for Aesthetic &amp; Restorative Practices.
                        </h2>

                        <p class="aurora-reveal text-sm sm:text-base text-[#345242] leading-relaxed max-w-2xl mb-5 sm:mb-6">
                            A Velora signature website concept demonstrating how aesthetic medical clinics establish patient confidence through editorial clarity, unhurried pacing, and transparent treatment education.
                        </p>

                        <div class="flex flex-wrap items-center gap-3 mb-6 sm:mb-7">
                            <a href="#aurora-balance-study" id="aurora-primary-cta" class="tactile-control px-5 sm:px-6 py-3 min-h-[44px] rounded-full bg-[#1F4735] text-[#FAF6EE] text-xs font-semibold tracking-wider hover:bg-[#16261D] transition-colors inline-flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4735]">
                                <span>Inspect Visual Balance Study</span>
                                <span aria-hidden="true">↓</span>
                            </a>
                            <a href="mailto:${CONFIG.email}?subject=Velora%20Digital%20Healthcare%20Web%20Design%20Enquiry&body=Hello%20Velora%20Digital%2C%20I%20would%20like%20to%20discuss%20a%20healthcare%20or%20clinic%20website%20project." class="tactile-control px-5 py-3 min-h-[44px] rounded-full bg-[#F2EBE0] border border-[#D6CEC0] text-[#16261D] text-xs font-semibold tracking-wider hover:bg-[#E8DEC9] transition-colors inline-flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4735]">
                                <span>Discuss Clinic Web Design</span>
                                <span aria-hidden="true">→</span>
                            </a>
                        </div>

                        <!-- ScrollExpand-Inspired Arch-Clipped Contour Plate -->
                        <div class="aurora-arch-frame relative bg-[#F2EBE0] border border-[#D6CEC0] p-4 sm:p-6">
                            <div class="flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-[#345242] mb-3 pb-2 border-b border-[#D6CEC0]/80">
                                <span>Plate I · Proportion &amp; Botanical Harmony</span>
                                <span class="font-serif italic normal-case text-xs text-[#8F4A32]">Editorial Contour Study</span>
                            </div>
                            <!-- Curatorial Design Lens Overlay (Mobile/Tablet: clear bottom-right corner inside Plate I) -->
                            <div class="design-lens-layer lg:hidden absolute bottom-3 right-3 sm:bottom-4 sm:right-5 z-30 pointer-events-none opacity-0 transition-opacity duration-200 max-w-[220px] sm:max-w-xs">
                                <div class="flex flex-col items-end gap-1.5 text-right">
                                    <div class="bg-[#16261D] text-[#FAF6EE] text-[10px] font-mono px-2.5 py-1 rounded shadow-sm">
                                        LENS: EDITORIAL ALABASTER FOLIO
                                    </div>
                                    <div class="hidden sm:block border border-dashed border-[#345242] p-2 rounded bg-[#FAF6EE]/95 text-[10px] text-[#16261D] font-mono">
                                        Cormorant Garamond + Marginalia Rail + Arch Clip Reveal
                                    </div>
                                </div>
                            </div>
                            <div class="w-full max-h-[200px] sm:max-h-[260px] flex items-center justify-center overflow-hidden">
                                <svg viewBox="0 0 720 260" class="w-full h-auto max-h-[200px] sm:max-h-[250px]" aria-hidden="true">
                                    <defs>
                                        <linearGradient id="aurora-arch-wash" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stop-color="#1F4735" stop-opacity="0.16"/>
                                            <stop offset="55%" stop-color="#C88A75" stop-opacity="0.18"/>
                                            <stop offset="100%" stop-color="#F2EBE0" stop-opacity="0.4"/>
                                        </linearGradient>
                                    </defs>
                                    <path d="M 80,235 C 80,95 210,25 360,25 C 510,25 640,95 640,235 Z" fill="url(#aurora-arch-wash)" stroke="#345242" stroke-width="1" stroke-opacity="0.45"/>
                                    <g id="aurora-svg-group" class="aurora-svg-origin">
                                        <path d="M 150,210 Q 255,80 360,110 T 570,150" fill="none" stroke="#1F4735" stroke-width="1.5" stroke-dasharray="4 4"/>
                                        <path pathLength="1" class="aurora-plate-draw" d="M 185,225 Q 290,125 385,155 T 545,195" fill="none" stroke="#C88A75" stroke-width="1.6"/>
                                        <line x1="360" y1="25" x2="360" y2="235" stroke="#345242" stroke-width="0.9" stroke-dasharray="3 5" stroke-opacity="0.5"/>
                                        <circle cx="360" cy="110" r="5" fill="#1F4735"/>
                                        <circle cx="265" cy="145" r="4" fill="#C88A75"/>
                                        <circle cx="465" cy="145" r="4" fill="#C88A75"/>
                                    </g>
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 3. Hanging Pullquote & Two-Column Monograph Preface -->
            <div id="aurora-philosophy-essay" class="relative z-10 px-5 sm:px-10 py-8 sm:py-10 bg-[#F2EBE0] border-t border-[#D6CEC0]">
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                    <div class="lg:col-span-5 min-w-0">
                        <span class="text-[10px] uppercase tracking-[0.18em] text-[#8F4A32] font-semibold block mb-2">01 · Editorial Care Philosophy</span>
                        <h3 class="font-serif text-2xl sm:text-3xl font-normal text-[#16261D] leading-tight mb-5">
                            The Philosophy of Restraint in Aesthetic Medicine.
                        </h3>
                        <blockquote class="pl-5 border-l-2 border-[#8F4A32]">
                            <p class="font-serif italic text-lg sm:text-xl text-[#16261D] leading-relaxed">
                                &ldquo;Aesthetic medicine websites should be conservative, patient, and anatomically grounded. We present natural character over dramatic claims.&rdquo;
                            </p>
                            <cite class="block text-[11px] uppercase tracking-[0.14em] text-[#345242] mt-3 not-italic font-semibold">
                                — Editorial Design Principle · Velora Digital
                            </cite>
                        </blockquote>
                    </div>

                    <div class="lg:col-span-7 min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm text-[#345242] leading-relaxed pt-1">
                        <p class="aurora-reveal">
                            Digital communication for healthcare and aesthetic practices requires an unhurried, evidence-informed tone. Rather than accelerating conversions through promotional countdowns or exaggerated promises, a high-trust site honors patient autonomy and realistic clinical expectations.
                        </p>
                        <p class="aurora-reveal">
                            By organizing care around clear anatomical zones, transparent consultation intervals, and measured home-care continuity, practitioners foster genuine alignment before a prospective patient ever schedules a first visit.
                        </p>
                    </div>
                </div>
            </div>

            <!-- 4. SIGNATURE INTERACTION: Visual Balance Study (Non-Diagnostic) -->
            <div id="aurora-balance-study" class="relative z-10 px-5 sm:px-10 py-9 sm:py-12 bg-[#FAF6EE] border-t border-[#D6CEC0]">
                <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7 pb-4 border-b border-[#D6CEC0]">
                    <div>
                        <span class="text-[10px] uppercase tracking-[0.18em] text-[#8F4A32] font-semibold block mb-1">02 · Conceptual Visual Balance Study · Non-Diagnostic</span>
                        <h3 class="font-serif text-2xl sm:text-3xl font-normal text-[#16261D]">Anatomical Harmony &amp; Consultation Cadence</h3>
                    </div>
                    <span class="text-[11px] font-mono text-[#345242] bg-[#F2EBE0] px-3 py-1 rounded border border-[#D6CEC0] self-start sm:self-auto">
                        Interactive Proportion Guide
                    </span>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">

                    <!-- Controls Column -->
                    <div class="lg:col-span-6 min-w-0 space-y-6">
                        <div>
                            <span id="aurora-zone-label" class="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#16261D] block mb-2.5">
                                1. Select Anatomical Harmony Zone
                            </span>
                            <div class="flex flex-col gap-2" role="tablist" aria-labelledby="aurora-zone-label">
                                <button type="button" id="aurora-zone-upper" role="tab" aria-selected="true" aria-controls="aurora-study-panel" class="aurora-zone-tab active tactile-control w-full min-h-[48px] px-4 py-3 rounded-xl border border-[#1F4735] bg-[#1F4735] text-[#FAF6EE] text-left flex items-center justify-between gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4735] transition-colors" data-zone="upper">
                                    <span>
                                        <span class="aurora-zone-kicker text-[10px] uppercase tracking-[0.14em] block">Zone 01</span>
                                        <span class="font-serif text-base font-medium block">Upper Third &amp; Brow Framing</span>
                                    </span>
                                    <span class="aurora-zone-arrow text-xs font-mono shrink-0" aria-hidden="true">→</span>
                                </button>
                                <button type="button" id="aurora-zone-mid" role="tab" aria-selected="false" aria-controls="aurora-study-panel" class="aurora-zone-tab tactile-control w-full min-h-[48px] px-4 py-3 rounded-xl border border-[#D6CEC0] bg-[#F2EBE0] text-[#16261D] text-left flex items-center justify-between gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4735] transition-colors" data-zone="mid">
                                    <span>
                                        <span class="aurora-zone-kicker text-[10px] uppercase tracking-[0.14em] block">Zone 02</span>
                                        <span class="font-serif text-base font-medium block">Mid-Profile Volume &amp; Light Catch</span>
                                    </span>
                                    <span class="aurora-zone-arrow text-xs font-mono shrink-0" aria-hidden="true">→</span>
                                </button>
                                <button type="button" id="aurora-zone-lower" role="tab" aria-selected="false" aria-controls="aurora-study-panel" class="aurora-zone-tab tactile-control w-full min-h-[48px] px-4 py-3 rounded-xl border border-[#D6CEC0] bg-[#F2EBE0] text-[#16261D] text-left flex items-center justify-between gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4735] transition-colors" data-zone="lower">
                                    <span>
                                        <span class="aurora-zone-kicker text-[10px] uppercase tracking-[0.14em] block">Zone 03</span>
                                        <span class="font-serif text-base font-medium block">Lower Contour &amp; Jawline Balance</span>
                                    </span>
                                    <span class="aurora-zone-arrow text-xs font-mono shrink-0" aria-hidden="true">→</span>
                                </button>
                            </div>
                        </div>

                        <div>
                            <span id="aurora-cadence-label" class="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#16261D] block mb-2.5">
                                2. Consultation Cadence Focus
                            </span>
                            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2" role="radiogroup" aria-labelledby="aurora-cadence-label">
                                <button type="button" class="aurora-cadence-btn active tactile-control min-h-[44px] px-3 py-2.5 rounded-lg border border-[#1F4735] bg-[#1F4735] text-[#FAF6EE] text-xs font-semibold text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4735] transition-colors" role="radio" aria-checked="true" data-cadence="discovery">
                                    Initial Discovery
                                </button>
                                <button type="button" class="aurora-cadence-btn tactile-control min-h-[44px] px-3 py-2.5 rounded-lg border border-[#D6CEC0] bg-[#F2EBE0] text-[#16261D] text-xs font-semibold text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4735] transition-colors" role="radio" aria-checked="false" data-cadence="staged">
                                    Staged Review
                                </button>
                                <button type="button" class="aurora-cadence-btn tactile-control min-h-[44px] px-3 py-2.5 rounded-lg border border-[#D6CEC0] bg-[#F2EBE0] text-[#16261D] text-xs font-semibold text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4735] transition-colors" role="radio" aria-checked="false" data-cadence="continuity">
                                    Seasonal Continuity
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Visual Contour Stage & Editorial Readout -->
                    <div id="aurora-study-panel" role="tabpanel" class="lg:col-span-6 min-w-0 bg-[#F2EBE0] border border-[#D6CEC0] rounded-2xl p-5 sm:p-6">
                        <div class="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#D6CEC0]">
                            <span id="aurora-study-badge" class="text-[10px] font-mono uppercase tracking-wider text-[#8F4A32] font-semibold">
                                ZONE 01 // UPPER THIRD &amp; BROW
                            </span>
                            <span class="text-[10px] font-mono text-[#345242]">NON-DIAGNOSTIC CONCEPT</span>
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center mb-4">
                            <div class="sm:col-span-5 flex items-center justify-center bg-[#FAF6EE] rounded-xl border border-[#D6CEC0] p-3">
                                <svg viewBox="0 0 220 240" class="w-full max-w-[180px] h-auto" aria-hidden="true">
                                    <!-- Classical Profile Reference Silhouette -->
                                    <path d="M 110,28 C 148,28 168,62 164,106 C 162,132 154,154 146,174 C 138,194 126,210 110,210 C 94,210 82,194 74,174 C 66,154 58,132 56,106 C 52,62 72,28 110,28 Z" fill="#F2EBE0" stroke="#345242" stroke-width="1.2" stroke-opacity="0.5"/>
                                    <line x1="110" y1="20" x2="110" y2="220" stroke="#345242" stroke-width="0.8" stroke-dasharray="3 4" stroke-opacity="0.45"/>

                                    <g id="aurora-balance-contours" class="aurora-svg-origin">
                                        <!-- Zone 1: Upper Third Contour -->
                                        <path id="aurora-path-upper" pathLength="1" d="M 70,78 Q 110,56 150,78" fill="none" stroke="#1F4735" stroke-width="2.4" class="aurora-contour-path is-active"/>
                                        <!-- Zone 2: Mid-Profile Contour -->
                                        <path id="aurora-path-mid" pathLength="1" d="M 64,122 Q 110,142 156,122" fill="none" stroke="#1F4735" stroke-width="2.4" class="aurora-contour-path"/>
                                        <!-- Zone 3: Lower Jawline Contour -->
                                        <path id="aurora-path-lower" pathLength="1" d="M 76,170 Q 110,206 144,170" fill="none" stroke="#1F4735" stroke-width="2.4" class="aurora-contour-path"/>

                                        <!-- Subtle Proportion Reference Nodes (Decorative) -->
                                        <circle id="aurora-node-upper" cx="110" cy="67" r="4.5" fill="#C88A75" class="aurora-zone-node is-active"/>
                                        <circle id="aurora-node-mid" cx="110" cy="132" r="4.5" fill="#C88A75" class="aurora-zone-node"/>
                                        <circle id="aurora-node-lower" cx="110" cy="188" r="4.5" fill="#C88A75" class="aurora-zone-node"/>
                                    </g>
                                </svg>
                            </div>

                            <div class="sm:col-span-7 min-w-0" aria-live="polite">
                                <h4 id="aurora-study-title" class="font-serif text-xl text-[#16261D] font-medium mb-2">
                                    Upper Third &amp; Periorbital Balance
                                </h4>
                                <p id="aurora-study-desc" class="text-xs sm:text-sm text-[#345242] leading-relaxed mb-3">
                                    Illustrates how aesthetic clinics present brow-to-temple proportion and natural expression dynamics without clinical over-promising.
                                </p>
                                <div id="aurora-cadence-note" class="p-3 rounded-lg bg-[#FAF6EE] border border-[#D6CEC0] text-xs text-[#16261D] leading-relaxed">
                                    <strong class="text-[#8F4A32] uppercase text-[10px] tracking-wider block mb-0.5">Initial Discovery Cadence</strong>
                                    Patient history review, baseline facial mapping discussion, and conservative expectation setting.
                                </div>
                            </div>
                        </div>

                        <p class="text-[11px] text-[#345242] border-t border-[#D6CEC0] pt-3">
                            Editorial UX demonstration only — does not evaluate individuals or provide medical advice.
                        </p>
                    </div>
                </div>
            </div>

            <!-- 5. 3-Column Unboxed Care Index -->
            <div id="aurora-directory" class="relative z-10 px-5 sm:px-10 py-9 sm:py-11 bg-[#F2EBE0] border-t border-[#D6CEC0]">
                <div class="mb-6">
                    <span class="text-[10px] uppercase tracking-[0.18em] text-[#8F4A32] font-semibold block mb-1">03 · Sample Care Index · Unboxed Information Architecture</span>
                    <h3 class="font-serif text-2xl sm:text-3xl font-normal text-[#16261D]">Three Pillars of Transparent Clinic Navigation</h3>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#D6CEC0] border-y border-[#D6CEC0]">
                    <div class="py-5 md:py-6 md:pr-6 min-w-0">
                        <span class="font-serif italic text-base text-[#8F4A32] block mb-1">I. Facial Harmony</span>
                        <h4 class="font-serif text-xl text-[#16261D] font-medium mb-2">Structural Proportion</h4>
                        <p class="text-xs sm:text-sm text-[#345242] leading-relaxed mb-3">
                            Explains soft-tissue volume balance and resting expression dynamics in calm, patient-friendly language.
                        </p>
                        <span class="text-[11px] font-mono text-[#345242]">· Anatomical landmark overviews</span>
                    </div>
                    <div class="py-5 md:py-6 md:px-6 min-w-0">
                        <span class="font-serif italic text-base text-[#8F4A32] block mb-1">II. Skin Health</span>
                        <h4 class="font-serif text-xl text-[#16261D] font-medium mb-2">Barrier Conditioning</h4>
                        <p class="text-xs sm:text-sm text-[#345242] leading-relaxed mb-3">
                            Structures epidermal resilience, photoprotection guidance, and recovery intervals clearly without jargon.
                        </p>
                        <span class="text-[11px] font-mono text-[#345242]">· Evidence-informed care notes</span>
                    </div>
                    <div class="py-5 md:py-6 md:pl-6 min-w-0">
                        <span class="font-serif italic text-base text-[#8F4A32] block mb-1">III. Longitudinal Care</span>
                        <h4 class="font-serif text-xl text-[#16261D] font-medium mb-2">Seasonal Continuity</h4>
                        <p class="text-xs sm:text-sm text-[#345242] leading-relaxed mb-3">
                            Outlines phased follow-up cadences and home-care routines so patients understand long-term stewardship.
                        </p>
                        <span class="text-[11px] font-mono text-[#345242]">· Transparent review milestones</span>
                    </div>
                </div>
            </div>

            <!-- 6. Light Alabaster Practice Colophon & Invitation (No Dark Banner) -->
            <div id="aurora-practice-colophon" class="relative z-10 px-5 sm:px-10 py-8 bg-[#FAF6EE] border-t border-[#D6CEC0]">
                <div class="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#D6CEC0]">
                    <div class="min-w-0 max-w-xl">
                        <span class="text-[10px] uppercase tracking-[0.18em] text-[#8F4A32] font-semibold block mb-1">Velora Healthcare Digital Atelier</span>
                        <h3 class="font-serif text-2xl sm:text-3xl font-normal text-[#16261D] mb-2">Commission a Calm Healthcare Web Platform</h3>
                        <p class="text-xs sm:text-sm text-[#345242] leading-relaxed">
                            Aurora Clinic is a Velora Digital Signature Design Concept crafted for medical and aesthetic practices seeking editorial authority.
                        </p>
                    </div>
                    <div class="flex flex-wrap items-center gap-3 shrink-0">
                        <a href="mailto:${CONFIG.email}?subject=Velora%20Digital%20Healthcare%20Web%20Design%20Enquiry&body=Hello%20Velora%20Digital%2C%20I%20would%20like%20to%20discuss%20a%20healthcare%20or%20clinic%20website%20project." class="tactile-control px-6 py-3 min-h-[44px] inline-flex items-center justify-center rounded-full bg-[#1F4735] text-[#FAF6EE] text-xs font-semibold hover:bg-[#16261D] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4735]">
                            Email Studio Inquiry →
                        </a>
                        <a href="tel:${CONFIG.phone.replace(/\s/g, '')}" class="tactile-control px-4 py-3 min-h-[44px] inline-flex items-center justify-center rounded-full border border-[#345242] text-[#16261D] text-xs font-medium hover:bg-[#F2EBE0] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4735]">
                            ${CONFIG.phone}
                        </a>
                    </div>
                </div>
                <div class="pt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#345242]">
                    <span>Aurora Clinic · Signature Design Concept by Velora Digital</span>
                    <span class="font-serif italic text-sm text-[#8F4A32]">Folio 01 · End of Journal</span>
                </div>
            </div>

        </div>
    </article>`;
}

/**
 * WORLD 2: AARAV PROPERTIES — "The Monumental Spatial Monolith"
 * Visual Grammar: Zero-Radius Dark Architectural Drafting Studio, Drawing Title Block,
 * 3-Plate Architectural Triptych, Synchronized Solar Azimuth & Section Cut Study, 1px Hairline Ledger.
 */
function renderAaravWorld() {
    return `
    <article id="world-aarav" class="website-world hidden w-full" data-world="aarav" aria-label="Aarav Properties Signature Design Concept">
        <div class="aarav-monolith-shell relative bg-[#080E17] text-[#F4F1EA] rounded-none border-2 border-[#1F334D] shadow-2xl overflow-hidden">

            <!-- Subtle Technical Drafting Grid -->
            <div class="absolute inset-0 opacity-20 pointer-events-none" aria-hidden="true">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="aarav-grid-v10" width="44" height="44" patternUnits="userSpaceOnUse">
                            <path d="M 44 0 L 0 0 0 44" fill="none" stroke="#E5A93C" stroke-width="0.6" stroke-opacity="0.3"/>
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#aarav-grid-v10)"/>
                </svg>
            </div>

            <!-- 1. Technical Drawing Title-Block Header Bar (Non-Sticky) -->
            <div class="relative z-10 border-b border-[#1F334D] bg-[#080E17] font-mono text-[11px]">
                <div class="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-[#1F334D]">
                    <div class="md:col-span-5 px-4 sm:px-6 py-3 flex items-center gap-2.5 min-w-0">
                        <span class="text-[#E5A93C] font-bold" aria-hidden="true">+</span>
                        <span class="font-display font-bold text-sm sm:text-base tracking-wider text-[#F4F1EA]">AARAV PROPERTIES</span>
                        <span class="text-[#9FB4C8] hidden sm:inline truncate">// RESIDENTIAL ADVISORY</span>
                    </div>
                    <div class="md:col-span-4 px-4 sm:px-6 py-2.5 flex items-center justify-between gap-2 text-[#9FB4C8]">
                        <span>DWG NO. VEL-02</span>
                        <span class="text-[#E5A93C] font-semibold">CONCEPTUAL MASSING</span>
                    </div>
                    <div class="md:col-span-3 px-4 sm:px-6 py-1.5 flex items-center justify-between md:justify-end gap-3">
                        <a href="#aarav-triptych" class="min-h-[44px] inline-flex items-center text-[#9FB4C8] hover:text-[#F4F1EA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C] px-1 transition-colors">[01] Plates</a>
                        <a href="#aarav-sunpath-study" class="min-h-[44px] inline-flex items-center text-[#E5A93C] hover:text-[#F4F1EA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C] px-1 transition-colors">[02] Sun-Path</a>
                    </div>
                </div>
            </div>

            <!-- 2. Full-Width Monumental Hero -->
            <div class="relative z-10 px-5 sm:px-10 pt-6 sm:pt-12 lg:pt-14 pb-7 sm:pb-8 border-b border-[#1F334D]">
                <!-- Curatorial Design Lens Overlay (Inside hero, clear of title-block header) -->
                <div class="design-lens-layer absolute inset-0 z-30 pointer-events-none opacity-0 transition-opacity duration-200">
                    <div class="hidden sm:flex absolute top-3 right-4 sm:top-4 sm:right-8 flex-col items-end gap-1.5 max-w-[230px] sm:max-w-xs text-right">
                        <div class="bg-[#E5A93C] text-[#080E17] text-[10px] font-mono px-2.5 py-1 font-bold shadow-sm">
                            LENS: ZERO-RADIUS DRAFTING MONOLITH
                        </div>
                        <div class="border border-dashed border-[#E5A93C] p-2 bg-[#080E17]/95 text-[10px] text-[#E5A93C] font-mono">
                            Space Grotesk + Tabular Mono + 1px Hairline Triptych
                        </div>
                    </div>
                    <div class="sm:hidden absolute bottom-2 right-4 bg-[#E5A93C] text-[#080E17] text-[10px] font-mono px-2 py-0.5 font-bold shadow-sm">
                        LENS: ZERO-RADIUS MONOLITH
                    </div>
                </div>
                <div class="max-w-4xl">
                    <div class="inline-flex items-center gap-2 px-3 py-1 bg-[#101A2B] border-l-2 border-[#E5A93C] text-[#E5A93C] text-[10px] font-mono uppercase tracking-[0.18em] mb-3.5 sm:mb-4">
                        <span>Signature Website Concept · Architectural Spatial Study</span>
                    </div>

                    <div class="aarav-fold-wrap">
                        <h2 class="aarav-fold-line font-display text-[1.75rem] sm:text-5xl lg:text-[3.4rem] font-bold uppercase tracking-tight text-[#F4F1EA] leading-[1.04] mb-3 sm:mb-4">
                            Monumental Residences. Architectural Rigor.
                        </h2>
                    </div>

                    <p class="text-xs sm:text-sm text-[#9FB4C8] font-mono leading-relaxed max-w-2xl mb-5 sm:mb-6">
                        A Velora signature website concept demonstrating how prime residential advisories communicate masonry proportion, solar orientation, and acoustic privacy without generic developer clichés.
                    </p>

                    <div class="flex flex-wrap items-center gap-3">
                        <a href="#aarav-sunpath-study" id="aarav-primary-cta" class="tactile-control px-5 sm:px-6 py-3 min-h-[44px] rounded-none bg-[#E5A93C] text-[#080E17] text-xs font-bold font-mono uppercase tracking-wider hover:bg-[#F4F1EA] transition-colors inline-flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C]">
                            <span>Launch Sun-Path Study</span>
                            <span aria-hidden="true">↓</span>
                        </a>
                        <a href="https://wa.me/${CONFIG.whatsapp}?text=Hello%20Velora%20Digital%2C%20I%20would%20like%20to%20discuss%20a%20real%20estate%20web%20platform%20concept." target="_blank" rel="noopener noreferrer" class="tactile-control px-5 py-3 min-h-[44px] rounded-none bg-[#101A2B] border border-[#1F334D] text-[#F4F1EA] text-xs font-bold font-mono uppercase tracking-wider hover:bg-[#192840] transition-colors inline-flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C]">
                            <span>Discuss Real Estate Platform</span>
                            <span aria-hidden="true">→</span>
                        </a>
                    </div>
                </div>
            </div>

            <!-- 3. Full-Width 3-Plate Architectural Triptych (SpotlightCard Border Highlight on Hover + Mechanical Draw-On) -->
            <div id="aarav-triptych" class="relative z-10 bg-[#101A2B] border-b border-[#1F334D]">
                <div class="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#1F334D]">

                    <!-- Plate 01 -->
                    <div class="aarav-draft-plate aarav-plate-reveal p-5 sm:p-6 min-w-0">
                        <div class="flex items-center justify-between text-[10px] font-mono text-[#9FB4C8] mb-3 pb-2 border-b border-[#1F334D]">
                            <span class="text-[#E5A93C] font-bold">PLATE 01 // SITE MASSING</span>
                            <span>AXONOMETRIC</span>
                        </div>
                        <div class="h-36 flex items-center justify-center bg-[#080E17] border border-[#1F334D] mb-4 p-3">
                            <svg viewBox="0 0 220 130" class="w-full h-full" aria-hidden="true">
                                <g transform="translate(110, 68)">
                                    <polygon pathLength="1" class="aarav-plate-draw" points="0,-42 52,-14 0,14 -52,-14" fill="#101A2B" stroke="#E5A93C" stroke-width="1.4"/>
                                    <polygon pathLength="1" class="aarav-plate-draw" points="-52,-14 0,14 0,46 -52,18" fill="#080E17" stroke="#9FB4C8" stroke-width="1"/>
                                    <polygon pathLength="1" class="aarav-plate-draw" points="0,14 52,-14 52,18 0,46" fill="#162338" stroke="#9FB4C8" stroke-width="1"/>
                                    <line x1="-52" y1="2" x2="0" y2="30" stroke="#E5A93C" stroke-width="0.7" stroke-dasharray="3 3"/>
                                </g>
                            </svg>
                        </div>
                        <h3 class="font-display text-base font-bold uppercase text-[#F4F1EA] mb-1.5">Monolith Masonry Envelope</h3>
                        <p class="text-xs text-[#9FB4C8] leading-relaxed">
                            Deep stone reveals and recessed thermal glazing calibrate interior daylighting against summer solar load.
                        </p>
                    </div>

                    <!-- Plate 02 -->
                    <div class="aarav-draft-plate aarav-plate-reveal p-5 sm:p-6 min-w-0">
                        <div class="flex items-center justify-between text-[10px] font-mono text-[#9FB4C8] mb-3 pb-2 border-b border-[#1F334D]">
                            <span class="text-[#E5A93C] font-bold">PLATE 02 // SECTION VOID</span>
                            <span>ELEVATION</span>
                        </div>
                        <div class="h-36 flex items-center justify-center bg-[#080E17] border border-[#1F334D] mb-4 p-3">
                            <svg viewBox="0 0 220 130" class="w-full h-full" aria-hidden="true">
                                <rect pathLength="1" class="aarav-plate-draw" x="28" y="20" width="164" height="90" fill="none" stroke="#1F334D" stroke-width="1.2"/>
                                <rect pathLength="1" class="aarav-plate-draw" x="78" y="20" width="64" height="90" fill="#101A2B" stroke="#E5A93C" stroke-width="1.2"/>
                                <line pathLength="1" class="aarav-plate-draw" x1="28" y1="50" x2="78" y2="50" stroke="#9FB4C8" stroke-width="1"/>
                                <line pathLength="1" class="aarav-plate-draw" x1="142" y1="50" x2="192" y2="50" stroke="#9FB4C8" stroke-width="1"/>
                                <line pathLength="1" class="aarav-plate-draw" x1="28" y1="80" x2="78" y2="80" stroke="#9FB4C8" stroke-width="1"/>
                                <line pathLength="1" class="aarav-plate-draw" x1="142" y1="80" x2="192" y2="80" stroke="#9FB4C8" stroke-width="1"/>
                                <line x1="110" y1="12" x2="110" y2="118" stroke="#E5A93C" stroke-width="0.7" stroke-dasharray="3 3"/>
                            </svg>
                        </div>
                        <h3 class="font-display text-base font-bold uppercase text-[#F4F1EA] mb-1.5">Triple-Height Light Atrium</h3>
                        <p class="text-xs text-[#9FB4C8] leading-relaxed">
                            Central vertical air courts pull morning zenith light into living cores while encouraging natural stack convection.
                        </p>
                    </div>

                    <!-- Plate 03 -->
                    <div class="aarav-draft-plate aarav-plate-reveal p-5 sm:p-6 min-w-0">
                        <div class="flex items-center justify-between text-[10px] font-mono text-[#9FB4C8] mb-3 pb-2 border-b border-[#1F334D]">
                            <span class="text-[#E5A93C] font-bold">PLATE 03 // ACOUSTIC BERM</span>
                            <span>SITE PLAN</span>
                        </div>
                        <div class="h-36 flex items-center justify-center bg-[#080E17] border border-[#1F334D] mb-4 p-3">
                            <svg viewBox="0 0 220 130" class="w-full h-full" aria-hidden="true">
                                <line pathLength="1" class="aarav-plate-draw" x1="20" y1="95" x2="200" y2="95" stroke="#9FB4C8" stroke-width="1"/>
                                <path pathLength="1" class="aarav-plate-draw" d="M 24,95 Q 54,62 84,95" fill="#101A2B" stroke="#E5A93C" stroke-width="1.3"/>
                                <rect pathLength="1" class="aarav-plate-draw" x="104" y="42" width="76" height="53" fill="#101A2B" stroke="#9FB4C8" stroke-width="1.2"/>
                                <line x1="34" y1="45" x2="96" y2="45" stroke="#E5A93C" stroke-width="0.9" stroke-dasharray="4 3"/>
                            </svg>
                        </div>
                        <h3 class="font-display text-base font-bold uppercase text-[#F4F1EA] mb-1.5">Perimeter Privacy Buffer</h3>
                        <p class="text-xs text-[#9FB4C8] leading-relaxed">
                            Landscaped earth berms and decoupled subterranean ingress separate resident courts from street acoustics.
                        </p>
                    </div>
                </div>
            </div>

            <!-- 4. SIGNATURE INTERACTION: Spatial Section & Sun-Path Study -->
            <div id="aarav-sunpath-study" class="relative z-10 px-5 sm:px-10 py-9 sm:py-12 bg-[#080E17] border-b border-[#1F334D]">
                <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7 pb-4 border-b border-[#1F334D]">
                    <div>
                        <span class="text-[10px] font-mono uppercase tracking-[0.18em] text-[#E5A93C] block mb-1">02 · Conceptual Solar Orientation &amp; Section Study</span>
                        <h3 class="font-display text-2xl sm:text-3xl font-bold uppercase text-[#F4F1EA]">Spatial Section &amp; Sun-Path Workbench</h3>
                    </div>
                    <span id="aarav-azimuth-readout" class="text-xs font-mono text-[#E5A93C] bg-[#101A2B] border border-[#1F334D] px-3 py-1.5 self-start sm:self-auto shrink-0 whitespace-nowrap">
                        AZIMUTH: 065° · ALTITUDE: 28°
                    </span>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

                    <!-- Left: Synchronized Solar Azimuth & Section Cut Controls -->
                    <div class="lg:col-span-5 min-w-0 space-y-6">
                        <div class="bg-[#101A2B] border border-[#1F334D] p-4 sm:p-5">
                            <span id="aarav-sun-label" class="text-[10px] font-mono uppercase tracking-wider text-[#E5A93C] font-bold block mb-3">
                                1. Solar Azimuth Angle
                            </span>
                            <div class="grid grid-cols-3 gap-1.5 mb-4" role="tablist" aria-labelledby="aarav-sun-label">
                                <button type="button" id="aarav-sun-east" role="tab" aria-selected="true" aria-controls="aarav-section-panel" class="aarav-sun-tab active tactile-control min-h-[44px] px-2 py-2 bg-[#E5A93C] border border-[#E5A93C] text-[#080E17] text-[11px] font-mono font-bold uppercase text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C] transition-colors" data-sun="0">
                                    East 065°
                                </button>
                                <button type="button" id="aarav-sun-zenith" role="tab" aria-selected="false" aria-controls="aarav-section-panel" class="aarav-sun-tab tactile-control min-h-[44px] px-2 py-2 bg-[#080E17] border border-[#1F334D] text-[#9FB4C8] text-[11px] font-mono font-bold uppercase text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C] transition-colors" data-sun="1">
                                    Zenith 180°
                                </button>
                                <button type="button" id="aarav-sun-west" role="tab" aria-selected="false" aria-controls="aarav-section-panel" class="aarav-sun-tab tactile-control min-h-[44px] px-2 py-2 bg-[#080E17] border border-[#1F334D] text-[#9FB4C8] text-[11px] font-mono font-bold uppercase text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C] transition-colors" data-sun="2">
                                    West 285°
                                </button>
                            </div>
                            <label for="aarav-azimuth-slider" class="text-[10px] font-mono text-[#9FB4C8] block mb-1.5">
                                Scrub Diurnal Trajectory (Morning → Midday → Dusk)
                            </label>
                            <input id="aarav-azimuth-slider" type="range" min="0" max="2" step="1" value="0" class="w-full min-h-[44px] accent-[#E5A93C] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C]" aria-label="Solar Azimuth Stop">
                        </div>

                        <div class="bg-[#101A2B] border border-[#1F334D] p-4 sm:p-5">
                            <span id="aarav-cut-label" class="text-[10px] font-mono uppercase tracking-wider text-[#E5A93C] font-bold block mb-3">
                                2. Architectural Section Cut
                            </span>
                            <div class="flex flex-col gap-2" role="tablist" aria-labelledby="aarav-cut-label">
                                <button type="button" id="aarav-cut-atrium" role="tab" aria-selected="true" aria-controls="aarav-section-panel" class="aarav-cut-tab active tactile-control w-full min-h-[44px] px-4 py-2.5 bg-[#E5A93C] border border-[#E5A93C] text-[#080E17] text-xs font-mono font-bold uppercase text-left flex items-center justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C] transition-colors" data-cut="atrium">
                                    <span>Cut A · Atrium Void</span>
                                    <span aria-hidden="true">→</span>
                                </button>
                                <button type="button" id="aarav-cut-loggia" role="tab" aria-selected="false" aria-controls="aarav-section-panel" class="aarav-cut-tab tactile-control w-full min-h-[44px] px-4 py-2.5 bg-[#080E17] border border-[#1F334D] text-[#F4F1EA] text-xs font-mono font-bold uppercase text-left flex items-center justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C] transition-colors" data-cut="loggia">
                                    <span>Cut B · Sheltered Loggia</span>
                                    <span aria-hidden="true">→</span>
                                </button>
                                <button type="button" id="aarav-cut-berm" role="tab" aria-selected="false" aria-controls="aarav-section-panel" class="aarav-cut-tab tactile-control w-full min-h-[44px] px-4 py-2.5 bg-[#080E17] border border-[#1F334D] text-[#F4F1EA] text-xs font-mono font-bold uppercase text-left flex items-center justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C] transition-colors" data-cut="berm">
                                    <span>Cut C · Perimeter Berm</span>
                                    <span aria-hidden="true">→</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Right: Animated Section SVG Stage & Specification Readout -->
                    <div id="aarav-section-panel" role="tabpanel" class="lg:col-span-7 min-w-0 bg-[#101A2B] border border-[#1F334D] p-4 sm:p-6">
                        <div class="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#1F334D] text-[10px] font-mono">
                            <span id="aarav-section-code" class="text-[#E5A93C] font-bold">SECTION A-A // ATRIUM VOID</span>
                            <span class="text-[#9FB4C8]">CONCEPTUAL SECTION STUDY</span>
                        </div>

                        <div class="bg-[#080E17] border border-[#1F334D] p-3 sm:p-4 mb-4">
                            <svg viewBox="0 0 560 260" class="w-full h-auto" aria-hidden="true">
                                <!-- Solar Arc Track -->
                                <path d="M 70,195 A 210,165 0 0 1 490,195" fill="none" stroke="#1F334D" stroke-width="1.2" stroke-dasharray="4 4"/>
                                <!-- Ground Datum Line -->
                                <line x1="30" y1="215" x2="530" y2="215" stroke="#9FB4C8" stroke-width="1.2"/>

                                <!-- Rotating Solar Vector Group -->
                                <g id="aarav-solar-arc" class="aarav-svg-origin" style="transform: rotate(-42deg);">
                                    <circle cx="280" cy="40" r="10" fill="#E5A93C"/>
                                    <line x1="280" y1="54" x2="280" y2="128" stroke="#E5A93C" stroke-width="1.4" stroke-dasharray="4 3"/>
                                </g>

                                <!-- Dynamic Shadow Envelope Group -->
                                <g id="aarav-shadow-plane" class="aarav-svg-origin" style="transform: translateX(26px) scaleX(1.1); opacity: 0.55;">
                                    <polygon points="190,125 370,125 390,215 170,215" fill="#E5A93C" fill-opacity="0.16"/>
                                </g>

                                <!-- Architectural Section Massing Shell -->
                                <rect x="135" y="122" width="290" height="93" fill="none" stroke="#F4F1EA" stroke-width="1.6"/>
                                <line x1="230" y1="122" x2="230" y2="215" stroke="#1F334D" stroke-width="1.2"/>
                                <line x1="330" y1="122" x2="330" y2="215" stroke="#1F334D" stroke-width="1.2"/>

                                <!-- Draw-On Sightline Cut Paths -->
                                <g id="aarav-section-lines">
                                    <path id="aarav-cut-path-atrium" pathLength="1" d="M 230,122 L 280,175 L 330,122 M 230,215 L 330,215" fill="none" stroke="#E5A93C" stroke-width="1.8" class="aarav-cut-path is-active"/>
                                    <path id="aarav-cut-path-loggia" pathLength="1" d="M 110,122 L 175,122 L 175,215 M 385,122 L 450,122 L 450,215" fill="none" stroke="#E5A93C" stroke-width="1.8" class="aarav-cut-path"/>
                                    <path id="aarav-cut-path-berm" pathLength="1" d="M 45,215 Q 85,172 125,215 M 435,215 Q 475,172 515,215" fill="none" stroke="#E5A93C" stroke-width="1.8" class="aarav-cut-path"/>
                                </g>
                            </svg>
                        </div>

                        <div aria-live="polite">
                            <h4 id="aarav-section-title" class="font-display text-lg font-bold uppercase text-[#F4F1EA] mb-2">
                                Morning Low-Angle Illumination · Central Atrium Core
                            </h4>
                            <p id="aarav-section-desc" class="text-xs sm:text-sm text-[#9FB4C8] leading-relaxed mb-4">
                                East-facing clerestory apertures capture cool 065° morning light across the central atrium void while overhanging masonry slabs shield west rooms from glare.
                            </p>
                            <div id="aarav-section-specs" class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11px] font-mono">
                                <div class="p-2.5 bg-[#080E17] border border-[#1F334D]">
                                    <span class="text-[#E5A93C] block font-bold">SHADING FACTOR</span>
                                    <span class="text-[#F4F1EA]">Deep 1.4m Overhang</span>
                                </div>
                                <div class="p-2.5 bg-[#080E17] border border-[#1F334D]">
                                    <span class="text-[#E5A93C] block font-bold">AIRFLOW PATH</span>
                                    <span class="text-[#F4F1EA]">Stack Convection Void</span>
                                </div>
                                <div class="p-2.5 bg-[#080E17] border border-[#1F334D]">
                                    <span class="text-[#E5A93C] block font-bold">GLAZING SPEC</span>
                                    <span class="text-[#F4F1EA]">Triple Low-E Envelope</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 5. 4-Column 1px-Hairline Drafting Ledger -->
            <div id="aarav-framework" class="relative z-10 px-5 sm:px-10 py-9 sm:py-11 bg-[#101A2B] border-b border-[#1F334D] font-mono">
                <div class="flex flex-wrap items-center justify-between gap-2 mb-6 pb-3 border-b border-[#1F334D]">
                    <span class="text-[10px] uppercase tracking-[0.18em] text-[#E5A93C] font-bold">03 · Conceptual Advisory Framework</span>
                    <span class="text-[10px] text-[#9FB4C8]">Four-Stage Spatial Discovery</span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#1F334D] border border-[#1F334D] bg-[#080E17]">
                    <div class="p-5 min-w-0">
                        <span class="text-[10px] text-[#E5A93C] block font-bold mb-1.5">STAGE 01</span>
                        <h4 class="font-display text-sm font-bold text-[#F4F1EA] uppercase mb-2">Programmatic Brief</h4>
                        <p class="text-xs text-[#9FB4C8] font-sans leading-relaxed">Mapping spatial circulation requirements, natural light preferences, and privacy hierarchy.</p>
                    </div>
                    <div class="p-5 min-w-0">
                        <span class="text-[10px] text-[#E5A93C] block font-bold mb-1.5">STAGE 02</span>
                        <h4 class="font-display text-sm font-bold text-[#F4F1EA] uppercase mb-2">Site &amp; Solar Audit</h4>
                        <p class="text-xs text-[#9FB4C8] font-sans leading-relaxed">Validating view corridors, diurnal sun paths, and perimeter acoustic attenuation.</p>
                    </div>
                    <div class="p-5 min-w-0">
                        <span class="text-[10px] text-[#E5A93C] block font-bold mb-1.5">STAGE 03</span>
                        <h4 class="font-display text-sm font-bold text-[#F4F1EA] uppercase mb-2">Envelope Review</h4>
                        <p class="text-xs text-[#9FB4C8] font-sans leading-relaxed">Evaluating stone massing durability, thermal glazing ratios, and structural clear spans.</p>
                    </div>
                    <div class="p-5 min-w-0">
                        <span class="text-[10px] text-[#E5A93C] block font-bold mb-1.5">STAGE 04</span>
                        <h4 class="font-display text-sm font-bold text-[#F4F1EA] uppercase mb-2">Digital Dossier</h4>
                        <p class="text-xs text-[#9FB4C8] font-sans leading-relaxed">Presenting architectural narratives and private advisory routing without template clutter.</p>
                    </div>
                </div>
            </div>

            <!-- 6. Architect's Title-Block Stamp & Direct Ledger Colophon -->
            <div id="aarav-commission-section" class="relative z-10 bg-[#080E17] font-mono">
                <div class="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#1F334D]">
                    <div class="lg:col-span-7 p-5 sm:p-8 min-w-0">
                        <span class="text-[10px] uppercase tracking-[0.18em] text-[#E5A93C] block mb-1.5">[END OF STUDY // VELORA DIGITAL]</span>
                        <h3 class="font-display text-xl sm:text-2xl font-bold uppercase text-[#F4F1EA] mb-2">Commission a Real Estate Web Platform</h3>
                        <p class="text-xs text-[#9FB4C8] leading-relaxed max-w-xl">
                            Aarav Properties is a Velora Digital Signature Design Concept crafted for residential advisories and architectural developers.
                        </p>
                    </div>
                    <div class="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#1F334D] bg-[#101A2B]">
                        <a href="https://wa.me/${CONFIG.whatsapp}?text=Hello%20Velora%20Digital%2C%20I%20would%20like%20to%20discuss%20a%20real%20estate%20web%20platform%20concept." target="_blank" rel="noopener noreferrer" class="tactile-control p-5 min-h-[44px] flex flex-col justify-center hover:bg-[#192840] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C]">
                            <span class="text-[10px] text-[#9FB4C8] uppercase block mb-1">Direct Advisory</span>
                            <span class="text-xs font-bold text-[#E5A93C]">WHATSAPP STUDIO →</span>
                        </a>
                        <a href="tel:${CONFIG.phone.replace(/\s/g, '')}" class="tactile-control p-5 min-h-[44px] flex flex-col justify-center hover:bg-[#192840] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C]">
                            <span class="text-[10px] text-[#9FB4C8] uppercase block mb-1">Studio Line</span>
                            <span class="text-xs font-bold text-[#F4F1EA]">${CONFIG.phone}</span>
                        </a>
                    </div>
                </div>
                <div class="px-5 sm:px-8 py-3 border-t border-[#1F334D] flex flex-wrap items-center justify-between gap-2 text-[10px] text-[#9FB4C8]">
                    <span>Aarav Properties · Signature Design Concept by Velora Digital</span>
                    <span class="text-[#E5A93C] font-bold">SHEET VEL-02 // NTS</span>
                </div>
            </div>

        </div>
    </article>`;
}

/**
 * WORLD 3: THE SPICE ROOM — "The Nocturnal Hearth"
 * Visual Grammar: Deep Burgundy Chiaroscuro, Centered Proscenium Arch & Crest above H2,
 * 2-Col Drop-Cap Preface, 4-Movement Interactive Sensory Tasting Progression, Asymmetric Salon Diptych,
 * Centered Wax-Seal Correspondence Card.
 */
function renderSpiceWorld() {
    return `
    <article id="world-spice" class="website-world hidden w-full" data-world="spice" aria-label="The Spice Room Signature Design Concept">
        <div class="spice-hearth-shell relative bg-[#160409] text-[#FAF0E6] rounded-2xl sm:rounded-t-[4rem] sm:rounded-b-2xl border border-[#5A1A29] shadow-2xl overflow-hidden">

            <!-- Static Nocturnal Film Grain -->
            <div class="spice-film-grain absolute inset-0 pointer-events-none" aria-hidden="true"></div>

            <!-- 1. Quiet Centered Hospitality Header (Non-Sticky) -->
            <div class="relative z-10 px-4 sm:px-10 pt-4 sm:pt-6 pb-3 sm:pb-5 border-b border-[#5A1A29] text-center">
                <div class="flex items-center justify-center gap-4 mb-2 sm:mb-3">
                    <span class="hidden sm:block h-px w-16 bg-[#5A1A29]" aria-hidden="true"></span>
                    <span class="font-serif italic text-xl sm:text-3xl text-[#FAF0E6] tracking-wide">The Spice Room</span>
                    <span class="hidden sm:block h-px w-16 bg-[#5A1A29]" aria-hidden="true"></span>
                </div>
                <div class="flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 sm:gap-7 text-xs text-[#E2C3B8]">
                    <a href="#spice-preface" class="min-h-[44px] inline-flex items-center hover:text-[#F0AC4B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F0AC4B] px-1 transition-colors">Culinary Preface</a>
                    <a href="#spice-tasting-progression" class="min-h-[44px] inline-flex items-center hover:text-[#F0AC4B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F0AC4B] px-1 transition-colors">Tasting Progression</a>
                    <a href="#spice-spaces" class="min-h-[44px] inline-flex items-center hover:text-[#F0AC4B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F0AC4B] px-1 transition-colors">Dining Salons</a>
                    <span class="text-[10px] uppercase tracking-[0.18em] text-[#F0AC4B] font-semibold">Signature Concept</span>
                </div>
            </div>

            <!-- 2. Centered Proscenium Arch Hero -->
            <div class="relative z-10 px-4 sm:px-10 pt-5 sm:pt-12 pb-8 sm:pb-10">
                <!-- Curatorial Design Lens Overlay (Inside hero, clear of centered header & arch heading) -->
                <div class="design-lens-layer absolute inset-0 z-30 pointer-events-none opacity-0 transition-opacity duration-200">
                    <div class="hidden sm:flex absolute top-2.5 right-4 sm:top-3 sm:right-8 flex-col items-end gap-1.5 max-w-[230px] sm:max-w-xs text-right">
                        <div class="bg-[#A8341A] text-[#FAF0E6] text-[10px] font-mono px-2.5 py-1 rounded shadow-sm">
                            LENS: NOCTURNAL PROSCENIUM CHIAROSCURO
                        </div>
                        <div class="border border-dashed border-[#F0AC4B] p-2 rounded bg-[#160409]/95 text-[10px] text-[#FAF0E6] font-mono">
                            Centered Proscenium Arch + Drop-Cap Monograph + Scoped Thermal Auras
                        </div>
                    </div>
                    <div class="sm:hidden absolute bottom-2 right-5 bg-[#A8341A] text-[#FAF0E6] text-[10px] font-mono px-2 py-0.5 rounded shadow-sm">
                        LENS: NOCTURNAL HEARTH
                    </div>
                </div>
                <div class="max-w-3xl mx-auto text-center border-t border-x border-[#5A1A29] rounded-t-[4.5rem] sm:rounded-t-[14rem] px-4 sm:px-10 pt-5 sm:pt-10 pb-5 sm:pb-6 bg-[#22070E]/70">

                    <!-- Centered Star-Anise & Ember SVG Crest Above Headline -->
                    <div class="w-16 h-16 sm:w-28 sm:h-28 mx-auto mb-3 sm:mb-5 flex items-center justify-center">
                        <svg viewBox="0 0 140 140" class="w-full h-full" aria-hidden="true">
                            <defs>
                                <radialGradient id="spice-crest-glow" cx="50%" cy="50%" r="50%">
                                    <stop offset="0%" stop-color="#F0AC4B" stop-opacity="0.35"/>
                                    <stop offset="100%" stop-color="#160409" stop-opacity="0"/>
                                </radialGradient>
                            </defs>
                            <circle cx="70" cy="70" r="64" fill="url(#spice-crest-glow)"/>
                            <g id="spice-crest-glyph" class="spice-crest-origin">
                                <circle cx="70" cy="70" r="52" fill="none" stroke="#F0AC4B" stroke-width="0.9" stroke-dasharray="3 5" stroke-opacity="0.7"/>
                                <circle cx="70" cy="70" r="36" fill="none" stroke="#A8341A" stroke-width="1.2"/>
                                <path d="M 70,38 Q 76,56 70,70 Q 64,56 70,38 Z" fill="#FAF0E6" fill-opacity="0.85"/>
                                <path d="M 70,102 Q 76,84 70,70 Q 64,84 70,102 Z" fill="#FAF0E6" fill-opacity="0.85"/>
                                <path d="M 38,70 Q 56,76 70,70 Q 56,64 38,70 Z" fill="#FAF0E6" fill-opacity="0.85"/>
                                <path d="M 102,70 Q 84,76 70,70 Q 84,64 102,70 Z" fill="#FAF0E6" fill-opacity="0.85"/>
                                <circle cx="70" cy="70" r="5" fill="#F0AC4B"/>
                            </g>
                        </svg>
                    </div>

                    <span class="text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#F0AC4B] font-semibold block mb-2 sm:mb-3">
                        Hospitality Digital Atelier · Concept Monograph
                    </span>

                    <h2 class="font-serif text-[1.85rem] sm:text-5xl font-normal text-[#FAF0E6] leading-[1.1] mb-3 sm:mb-4">
                        An Unhurried Feast of Fire, Slow Embers &amp; Heritage Spices.
                    </h2>

                    <p class="text-xs sm:text-sm text-[#E2C3B8] leading-relaxed max-w-xl mx-auto mb-5 sm:mb-7">
                        A Velora signature website concept showing how fine dining destinations replace clunky PDF menus with atmospheric storytelling and tactile sensory pacing.
                    </p>

                    <div class="flex flex-wrap items-center justify-center gap-3">
                        <a href="#spice-tasting-progression" id="spice-primary-cta" class="tactile-control px-5 sm:px-6 py-3 min-h-[44px] rounded-full bg-[#A8341A] text-[#FAF0E6] text-xs font-semibold tracking-wider hover:bg-[#8E2A14] transition-colors inline-flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F0AC4B]">
                            <span>Enter Tasting Progression</span>
                            <span aria-hidden="true">↓</span>
                        </a>
                        <a href="https://wa.me/${CONFIG.whatsapp}?text=Hello%20Velora%20Digital%2C%20I%20would%20like%20to%20discuss%20a%20hospitality%20website%20concept." target="_blank" rel="noopener noreferrer" class="tactile-control px-5 py-3 min-h-[44px] rounded-full border border-[#5A1A29] bg-[#2C0A13] text-[#F0AC4B] text-xs font-semibold tracking-wider hover:bg-[#3B0F1B] transition-colors inline-flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F0AC4B]">
                            <span>Discuss Hospitality Design</span>
                            <span aria-hidden="true">→</span>
                        </a>
                    </div>
                </div>
            </div>

            <!-- 3. Two-Column Drop-Cap Monograph Preface -->
            <div id="spice-preface" class="relative z-10 px-5 sm:px-10 py-9 sm:py-11 bg-[#22070E]/90 border-t border-[#5A1A29]">
                <div class="max-w-4xl mx-auto">
                    <span class="text-[10px] uppercase tracking-[0.18em] text-[#F0AC4B] font-semibold block mb-2">01 · Culinary Monograph Preface</span>
                    <h3 class="font-serif text-2xl sm:text-3xl font-normal text-[#FAF0E6] mb-6">
                        Evoking Smoke, Copper &amp; Evening Cadence in Editorial Print.
                    </h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[#E2C3B8] leading-relaxed">
                        <p class="spice-stanza">
                            <span class="font-serif text-4xl text-[#F0AC4B] float-left mr-2.5 leading-[0.85] pt-1">C</span>entered around an open wood-fired hearth and seasoned ironware, a memorable dining room communicates warmth long before the first course arrives. Digital typography should carry that same unhurried poise.
                        </p>
                        <p class="spice-stanza">
                            By pairing nocturnal burgundy chiaroscuro with responsive HTML tasting notes and clear allergen typography, Velora eliminates pinch-to-zoom PDF friction while preserving intimate evening atmosphere on every screen.
                        </p>
                    </div>
                </div>
            </div>

            <!-- 4. SIGNATURE INTERACTION: Interactive Sensory Tasting Progression -->
            <div id="spice-tasting-progression" class="relative overflow-hidden z-10 px-5 sm:px-10 py-9 sm:py-12 border-t border-[#5A1A29]">
                <!-- Scoped Chiaroscuro Thermal Aura Layers (Cross-faded directly behind the tasting stage) -->
                <div id="spice-aura-0" class="spice-aura-layer active absolute inset-0 pointer-events-none" aria-hidden="true"></div>
                <div id="spice-aura-1" class="spice-aura-layer absolute inset-0 pointer-events-none" aria-hidden="true"></div>
                <div id="spice-aura-2" class="spice-aura-layer absolute inset-0 pointer-events-none" aria-hidden="true"></div>
                <div id="spice-aura-3" class="spice-aura-layer absolute inset-0 pointer-events-none" aria-hidden="true"></div>
                <div class="relative z-10 max-w-4xl mx-auto">
                    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6 pb-4 border-b border-[#5A1A29]">
                        <div>
                            <span class="text-[10px] uppercase tracking-[0.18em] text-[#F0AC4B] font-semibold block mb-1">02 · Conceptual Tasting Monograph · Sample Progression</span>
                            <h3 class="font-serif text-2xl sm:text-3xl font-normal text-[#FAF0E6]">Four-Movement Thermal &amp; Aromatic Study</h3>
                        </div>
                        <span class="text-[11px] font-mono text-[#E2C3B8]">HTML Course Plate · Zero PDF Downloads</span>
                    </div>

                    <!-- 4 Movement Tabs -->
                    <div id="spice-movement-tablist" class="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mb-6" role="tablist" aria-label="Sensory Tasting Movements">
                        <button type="button" id="spice-move-0" role="tab" aria-selected="true" aria-controls="spice-course-plate" class="spice-movement-tab active tactile-control min-h-[48px] px-3 py-3 rounded-xl border border-[#A8341A] bg-[#A8341A] text-[#FAF0E6] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F0AC4B] transition-colors" data-movement="0">
                            <span class="spice-move-kicker text-[10px] font-mono block">Movement I</span>
                            <span class="spice-move-title font-serif text-base font-medium block">Cold Botanicals</span>
                        </button>
                        <button type="button" id="spice-move-1" role="tab" aria-selected="false" aria-controls="spice-course-plate" class="spice-movement-tab tactile-control min-h-[48px] px-3 py-3 rounded-xl border border-[#5A1A29] bg-[#2C0A13] text-[#E2C3B8] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F0AC4B] transition-colors" data-movement="1">
                            <span class="spice-move-kicker text-[10px] font-mono block">Movement II</span>
                            <span class="spice-move-title font-serif text-base font-medium block">Ember Sear</span>
                        </button>
                        <button type="button" id="spice-move-2" role="tab" aria-selected="false" aria-controls="spice-course-plate" class="spice-movement-tab tactile-control min-h-[48px] px-3 py-3 rounded-xl border border-[#5A1A29] bg-[#2C0A13] text-[#E2C3B8] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F0AC4B] transition-colors" data-movement="2">
                            <span class="spice-move-kicker text-[10px] font-mono block">Movement III</span>
                            <span class="spice-move-title font-serif text-base font-medium block">Copper Braise</span>
                        </button>
                        <button type="button" id="spice-move-3" role="tab" aria-selected="false" aria-controls="spice-course-plate" class="spice-movement-tab tactile-control min-h-[48px] px-3 py-3 rounded-xl border border-[#5A1A29] bg-[#2C0A13] text-[#E2C3B8] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F0AC4B] transition-colors" data-movement="3">
                            <span class="spice-move-kicker text-[10px] font-mono block">Movement IV</span>
                            <span class="spice-move-title font-serif text-base font-medium block">Chilled Cardamom</span>
                        </button>
                    </div>

                    <!-- Active Course Tasting Plate -->
                    <div id="spice-course-plate" role="tabpanel" class="spice-course-plate bg-[#22070E]/95 border border-[#5A1A29] rounded-2xl p-5 sm:p-8" aria-live="polite">
                        <div class="flex flex-wrap items-baseline justify-between gap-2 pb-4 mb-5 border-b border-[#5A1A29]">
                            <span id="spice-course-num" class="text-xs font-mono text-[#F0AC4B] font-bold">MOVEMENT I // OPENING PALATE</span>
                            <span id="spice-course-thermal" class="text-xs font-serif italic text-[#E2C3B8]">Cold-Pressed Tempering</span>
                        </div>

                        <h4 id="spice-course-title" class="font-serif text-2xl sm:text-3xl text-[#FAF0E6] font-normal mb-3">
                            Wild Botanical Infusion &amp; Crisp Market Greens
                        </h4>

                        <p id="spice-course-desc" class="text-sm text-[#E2C3B8] leading-relaxed mb-6">
                            Opens the evening palate with crushed curry leaf oil, charred citrus peel, and seasonal bitter greens dressed tableside.
                        </p>

                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#5A1A29] text-xs">
                            <div>
                                <span class="text-[10px] font-mono uppercase tracking-wider text-[#F0AC4B] block mb-1">Aromatic Profile</span>
                                <span id="spice-course-aroma" class="text-[#FAF0E6]">Green cardamom, toasted mustard seed, wild sorrel</span>
                            </div>
                            <div>
                                <span class="text-[10px] font-mono uppercase tracking-wider text-[#F0AC4B] block mb-1">Thermal Technique</span>
                                <span id="spice-course-technique" class="text-[#FAF0E6]">Stone-mortar cold infusion</span>
                            </div>
                            <div>
                                <span class="text-[10px] font-mono uppercase tracking-wider text-[#F0AC4B] block mb-1">Dietary Notation</span>
                                <span id="spice-course-dietary" class="text-[#FAF0E6]">Plant-based · Gluten-free sample note</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 5. Asymmetric Salon Diptych & Seating Atmosphere Toggle -->
            <div id="spice-spaces" class="relative z-10 px-5 sm:px-10 py-9 sm:py-11 bg-[#22070E]/90 border-t border-[#5A1A29]">
                <div class="max-w-4xl mx-auto">
                    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
                        <div>
                            <span class="text-[10px] uppercase tracking-[0.18em] text-[#F0AC4B] font-semibold block mb-1">03 · Hospitality Spaces · Conceptual Layout</span>
                            <h3 class="font-serif text-2xl sm:text-3xl font-normal text-[#FAF0E6]">Dining Salons &amp; Acoustic Atmosphere</h3>
                        </div>
                        <div class="inline-flex rounded-full p-1 bg-[#160409] border border-[#5A1A29]" role="radiogroup" aria-label="Salon Atmosphere Focus">
                            <button type="button" id="spice-salon-main-btn" class="spice-salon-toggle active tactile-control min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold bg-[#A8341A] text-[#FAF0E6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F0AC4B] transition-colors" role="radio" aria-checked="true" data-salon="main">
                                Main Hearth Room
                            </button>
                            <button type="button" id="spice-salon-fireside-btn" class="spice-salon-toggle tactile-control min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold text-[#E2C3B8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F0AC4B] transition-colors" role="radio" aria-checked="false" data-salon="fireside">
                                Fireside Salon
                            </button>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                        <div class="md:col-span-7 spice-salon-plate p-6 rounded-2xl bg-[#2C0A13] border border-[#5A1A29] min-w-0" aria-live="polite">
                            <span id="spice-salon-tag" class="text-[10px] font-mono text-[#F0AC4B] block mb-1.5">[SALON 01 // MAIN HEARTH ROOM]</span>
                            <h4 id="spice-salon-heading" class="font-serif text-xl text-[#FAF0E6] mb-2">Open Kitchen Sightlines &amp; Timber Acoustic Baffles</h4>
                            <p id="spice-salon-copy" class="text-xs sm:text-sm text-[#E2C3B8] leading-relaxed">
                                Designed to convey room acoustics, open hearth visibility, and communal table pacing without resorting to generic stock imagery.
                            </p>
                        </div>
                        <div class="md:col-span-5 spice-salon-plate p-6 rounded-2xl bg-[#160409] border border-[#5A1A29] min-w-0 flex flex-col justify-between">
                            <div>
                                <span class="text-[10px] font-mono text-[#F0AC4B] block mb-1.5">[HOSPITALITY UX PRINCIPLE]</span>
                                <h4 class="font-serif text-lg text-[#FAF0E6] mb-2">Direct Guest Inquiries</h4>
                                <p class="text-xs text-[#E2C3B8] leading-relaxed">
                                    Clear private dining notes help hosts capture bespoke buyout and dietary briefs directly without third-party commission lock-in.
                                </p>
                            </div>
                            <span class="text-[10px] font-mono text-[#F0AC4B] pt-3 mt-3 border-t border-[#5A1A29]">Concept UX · No Live Reservations</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 6. Centered Nocturnal Wax-Seal Correspondence Card -->
            <div id="spice-commission-section" class="relative z-10 px-5 sm:px-10 py-10 bg-[#160409] border-t border-[#5A1A29] text-center">
                <div class="max-w-xl mx-auto">
                    <div class="w-14 h-14 mx-auto mb-4 rounded-full bg-[#A8341A] border-2 border-[#F0AC4B]/60 flex items-center justify-center font-serif italic text-xl text-[#FAF0E6]" aria-hidden="true">
                        SR
                    </div>
                    <div class="h-px w-24 mx-auto bg-[#F0AC4B]/50 mb-4" aria-hidden="true"></div>
                    <span class="text-[10px] uppercase tracking-[0.2em] text-[#F0AC4B] font-semibold block mb-2">Velora Hospitality Digital Atelier</span>
                    <h3 class="font-serif text-2xl sm:text-3xl font-normal text-[#FAF0E6] mb-2">Elevate Your Restaurant&#39;s Digital Presence</h3>
                    <p class="text-xs sm:text-sm text-[#E2C3B8] leading-relaxed mb-6">
                        The Spice Room is a Velora Digital Signature Design Concept crafted for fine dining and boutique culinary venues.
                    </p>
                    <div class="flex flex-wrap items-center justify-center gap-3 mb-7">
                        <a href="https://wa.me/${CONFIG.whatsapp}?text=Hello%20Velora%20Digital%2C%20I%20would%20like%20to%20discuss%20a%20hospitality%20website%20concept." target="_blank" rel="noopener noreferrer" class="tactile-control px-6 py-3 min-h-[44px] rounded-full bg-[#A8341A] text-[#FAF0E6] text-xs font-semibold hover:bg-[#8E2A14] transition-colors inline-flex items-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F0AC4B]">
                            <span>Discuss Hospitality Web Design</span>
                            <span aria-hidden="true">→</span>
                        </a>
                        <a href="tel:${CONFIG.phone.replace(/\s/g, '')}" class="tactile-control px-5 py-3 min-h-[44px] inline-flex items-center justify-center rounded-full border border-[#5A1A29] bg-[#22070E] text-[#FAF0E6] text-xs font-medium hover:bg-[#2C0A13] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F0AC4B]">
                            ${CONFIG.phone}
                        </a>
                    </div>
                    <div class="pt-4 border-t border-[#5A1A29] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#E2C3B8]">
                        <span>The Spice Room · Signature Design Concept by Velora Digital</span>
                        <span class="text-[#F0AC4B] font-semibold">Nocturnal Hearth Monograph</span>
                    </div>
                </div>
            </div>

        </div>
    </article>`;
}

function renderSpatialExhibition() {
    return `
    <section id="exhibition-stage" class="spatial-exhibition-stage relative w-full pt-2 sm:pt-4 pb-12 lg:pb-16 overflow-x-clip" aria-label="Velora Digital Website Worlds Exhibition">

        <!-- Spatial Ambient Backdrop Canvas (Dynamically shifts subtle tone per world) -->
        <div id="ambient-color-field" class="absolute inset-0 pointer-events-none transition-colors duration-700 -z-10 bg-[#FAF6EE]" aria-hidden="true"></div>

        <div class="w-full px-3 sm:px-6 lg:px-10 max-w-[1600px] mx-auto">

            <!-- MOBILE ART-DIRECTED TOP RAIL (< lg screens) -->
            <div class="lg:hidden flex flex-col gap-2.5 mb-3 pt-1">
                <div class="flex items-center justify-between gap-2">
                    <span class="text-[10px] font-bold uppercase tracking-widest text-slate-600">EXHIBITION · 3 WORLDS</span>
                    <button type="button" id="mobile-design-lens-toggle" class="tactile-control text-[10px] font-mono px-3 py-2 min-h-[44px] inline-flex items-center justify-center rounded-lg bg-white border border-slate-300 text-slate-800 font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-colors" aria-pressed="false">
                        Lens: OFF
                    </button>
                </div>
                <!-- Horizontal Fast-Switch Rail -->
                <div class="grid grid-cols-3 gap-1.5 p-1 bg-white/90 backdrop-blur-md rounded-xl border border-slate-200/90 shadow-sm" role="tablist" aria-label="Mobile World Switcher">
                    <button type="button" id="mobile-btn-world-aurora" class="tactile-control mobile-tab-btn active py-2.5 px-1 min-h-[44px] flex items-center justify-center rounded-lg text-center text-[11px] font-bold transition-colors duration-150 bg-slate-900 text-white shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600" role="tab" aria-selected="true" aria-controls="world-aurora">
                        01 Aurora
                    </button>
                    <button type="button" id="mobile-btn-world-aarav" class="tactile-control mobile-tab-btn py-2.5 px-1 min-h-[44px] flex items-center justify-center rounded-lg text-center text-[11px] font-bold transition-colors duration-150 text-slate-800 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600" role="tab" aria-selected="false" aria-controls="world-aarav">
                        02 Aarav
                    </button>
                    <button type="button" id="mobile-btn-world-spice" class="tactile-control mobile-tab-btn py-2.5 px-1 min-h-[44px] flex items-center justify-center rounded-lg text-center text-[11px] font-bold transition-colors duration-150 text-slate-800 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600" role="tab" aria-selected="false" aria-controls="world-spice">
                        03 Spice
                    </button>
                </div>
            </div>

            <!-- DESKTOP SPATIAL COMPOSITION (Side-by-side Placard + Monumental Artwork) -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start">

                <!-- Shared Single H1 + Desktop Curatorial Controls -->
                <div class="flex lg:col-span-4 flex-col justify-between pt-1 lg:pt-4 min-w-0">
                    <div>
                        <div class="hidden lg:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 text-white text-[11px] font-bold tracking-widest uppercase mb-4 shadow-sm">
                            <span class="w-2 h-2 rounded-full bg-blue-400" aria-hidden="true"></span>
                            <span>LIVING EXHIBITION · 3 WORLDS</span>
                        </div>

                        <h1 class="text-2xl sm:text-3xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.1] mb-2 lg:mb-4">
                            Websites As Spatial Architecture.
                        </h1>

                        <p class="hidden lg:block text-sm sm:text-base text-slate-700 font-normal leading-relaxed mb-6">
                            Three distinct client environments engineered by Velora Digital. Experience how bespoke typography, responsive rhythm, and visual geometry establish market authority.
                        </p>

                        <!-- World Selector Controls: Immediate, Tactile, High-Contrast -->
                        <div class="hidden lg:flex bg-white/90 backdrop-blur-md p-2 rounded-2xl border border-slate-200 shadow-sm flex-col gap-1.5 mb-6" role="tablist" aria-label="Select Website World">

                            <button type="button" id="btn-world-aurora" class="tactile-control world-tab-btn active w-full min-h-[48px] flex items-center justify-between p-3 rounded-xl text-left transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 bg-slate-900 text-white shadow-sm" role="tab" aria-selected="true" aria-controls="world-aurora">
                                <div class="flex items-center gap-3">
                                    <span class="w-2.5 h-2.5 rounded-full bg-[#1F4735] border border-white/50" aria-hidden="true"></span>
                                    <div>
                                        <div class="text-xs font-bold tracking-wide">01 / AURORA CLINIC</div>
                                        <div class="text-[11px] text-slate-300">Restorative Journal · Aesthetic Care</div>
                                    </div>
                                </div>
                                <span class="text-xs font-mono text-blue-300">View ↗</span>
                            </button>

                            <button type="button" id="btn-world-aarav" class="tactile-control world-tab-btn w-full min-h-[48px] flex items-center justify-between p-3 rounded-xl text-left transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 hover:bg-slate-100 text-slate-900" role="tab" aria-selected="false" aria-controls="world-aarav">
                                <div class="flex items-center gap-3">
                                    <span class="w-2.5 h-2.5 rounded-full bg-[#E5A93C] border border-slate-500" aria-hidden="true"></span>
                                    <div>
                                        <div class="text-xs font-bold tracking-wide">02 / AARAV PROPERTIES</div>
                                        <div class="text-[11px] text-slate-600">Spatial Monolith · Residential Advisory</div>
                                    </div>
                                </div>
                                <span class="text-xs font-mono text-slate-600">View ↗</span>
                            </button>

                            <button type="button" id="btn-world-spice" class="tactile-control world-tab-btn w-full min-h-[48px] flex items-center justify-between p-3 rounded-xl text-left transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 hover:bg-slate-100 text-slate-900" role="tab" aria-selected="false" aria-controls="world-spice">
                                <div class="flex items-center gap-3">
                                    <span class="w-2.5 h-2.5 rounded-full bg-[#A8341A] border border-slate-500" aria-hidden="true"></span>
                                    <div>
                                        <div class="text-xs font-bold tracking-wide">03 / THE SPICE ROOM</div>
                                        <div class="text-[11px] text-slate-600">Nocturnal Hearth · Culinary Atelier</div>
                                    </div>
                                </div>
                                <span class="text-xs font-mono text-slate-600">View ↗</span>
                            </button>

                        </div>

                        <!-- Analytical Design Lens Toggle -->
                        <div class="hidden lg:flex items-center justify-between p-3 rounded-xl bg-white border border-slate-200/90 shadow-sm mb-6">
                            <div class="flex flex-col">
                                <span class="text-xs font-bold text-slate-900">Curatorial Design Lens</span>
                                <span class="text-[11px] text-slate-600">Inspect typography, spacing &amp; hierarchy</span>
                            </div>
                            <button type="button" id="design-lens-toggle" class="tactile-control px-3 py-2 min-h-[44px] inline-flex items-center justify-center rounded-lg text-xs font-bold tracking-wider uppercase border border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-colors" aria-pressed="false">
                                <span>Lens: OFF</span>
                            </button>
                        </div>
                    </div>

                    <div class="hidden lg:block pt-4 border-t border-slate-200 text-[11px] text-slate-600 leading-normal">
                        <span class="font-bold text-slate-800 block mb-0.5">EXHIBITION PRINCIPLE</span>
                        Specimens are live responsive compositions designed by Velora. No templates, no generic framework bloat.
                    </div>
                </div>

                <!-- Main Exhibition Artwork Stage (>65% on Desktop, Dominant on First Viewport) -->
                <div class="lg:col-span-8 relative min-h-[460px] sm:min-h-[540px] flex items-start justify-center min-w-0">
                    <div id="artwork-stage-container" class="w-full relative min-w-0">
                        ${renderAuroraWorld()}
                        ${renderAaravWorld()}
                        ${renderSpiceWorld()}
                    </div>
                </div>

            </div>

            <!-- Mobile Sub-Specimen Philosophy Strip -->
            <div class="lg:hidden mt-8 p-5 rounded-2xl bg-white border border-slate-200 text-xs text-slate-700 leading-relaxed shadow-sm">
                <span class="font-black text-slate-900 uppercase tracking-wider block mb-1">Curatorial Exhibition Note</span>
                Velora Digital engineers bespoke digital environments for clinics, real estate advisories, and culinary destinations. Each website world features independent geometry, tailored typography, and friction-free inquiry vectors.
            </div>

        </div>
    </section>`;
}

/**
 * Zone 2: Typographic Pricing Exhibition (Spatial Tariff)
 * Pure spatial typography and architectural gridlines from canonical CONFIG.pricing.
 */
function renderTypographicPricing() {
    const essentialPrice = `₹${CONFIG.pricing.essential.toLocaleString('en-IN')}`;
    const professionalPrice = `₹${CONFIG.pricing.professional.toLocaleString('en-IN')}`;
    const customPrice = `₹${CONFIG.pricing.customBase.toLocaleString('en-IN')}+`;
    const perPagePrice = `₹${CONFIG.pricing.perPage.toLocaleString('en-IN')}`;
    const seoPrice = `₹${CONFIG.pricing.seoAddon.toLocaleString('en-IN')}`;
    const maintPrice = `₹${CONFIG.pricing.maintenanceAddon.toLocaleString('en-IN')}`;

    return `
    <section id="spatial-pricing" class="spatial-pricing-zone relative w-full py-16 sm:py-24 bg-slate-900 text-white overflow-hidden" aria-label="Velora Studio Pricing Tariff">

        <!-- Architectural Gridlines (Perimeter & Vertical Column Axes Only — Clear of Numerals) -->
        <div class="hidden md:block absolute inset-0 opacity-10 pointer-events-none" aria-hidden="true">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <line x1="33.33%" y1="0" x2="33.33%" y2="100%" stroke="white" stroke-width="1"/>
                <line x1="66.66%" y1="0" x2="66.66%" y2="100%" stroke="white" stroke-width="1"/>
            </svg>
        </div>

        <div class="w-full px-4 sm:px-6 lg:px-10 max-w-[1600px] mx-auto relative z-10">

            <!-- Section Header: Monumental Typographic Tag -->
            <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 pb-6 border-b border-slate-800">
                <div>
                    <span class="text-xs font-mono uppercase tracking-widest text-blue-400 block mb-2">[02] STUDIO TARIFF &amp; SCOPES</span>
                    <h2 class="text-3xl sm:text-5xl font-black tracking-tight text-white">Transparent Commercial Investment.</h2>
                </div>
                <div class="mt-4 md:mt-0 text-xs font-mono text-slate-300 max-w-sm">
                    Guaranteed fixed investments. Full IP ownership upon final sign-off. Strict ₹0 monthly licensing lock-ins.
                </div>
            </div>

            <!-- Spatial Typographic Grid -->
            <div class="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-slate-800 border-y border-slate-800 mb-16">

                <!-- Tier 1: Essential -->
                <div class="spatial-reveal-item pricing-tier-card py-8 lg:py-10 lg:pr-8 flex flex-col justify-between rounded-xl px-4 lg:px-6 min-w-0">
                    <div>
                        <div class="flex items-center justify-between text-xs font-mono text-slate-300 mb-6">
                            <span>TIER // 01</span>
                            <span>ESSENTIAL</span>
                        </div>
                        <div class="mb-6">
                            <span class="font-sans text-5xl sm:text-6xl font-black text-white tracking-tight tabular-nums">${essentialPrice}</span>
                            <span class="text-xs text-slate-300 block mt-1 font-mono">One-time studio investment</span>
                        </div>
                        <p class="text-sm text-slate-300 font-normal leading-relaxed mb-6">
                            For emerging clinics, boutique practices, and single-location businesses requiring immediate digital authority.
                        </p>
                        <ul class="flex flex-col gap-2.5 text-xs text-slate-300 font-medium mb-8">
                            <li class="flex items-center gap-2">
                                <span class="text-blue-400 font-bold" aria-hidden="true">✓</span>
                                <span>3 to 5 Bespoke Responsive Pages</span>
                            </li>
                            <li class="flex items-center gap-2">
                                <span class="text-blue-400 font-bold" aria-hidden="true">✓</span>
                                <span>Direct Tap-to-Call &amp; WhatsApp Integration</span>
                            </li>
                            <li class="flex items-center gap-2">
                                <span class="text-blue-400 font-bold" aria-hidden="true">✓</span>
                                <span>Google Maps &amp; Schema.org Foundation</span>
                            </li>
                            <li class="flex items-center gap-2">
                                <span class="text-blue-400 font-bold" aria-hidden="true">✓</span>
                                <span>Sub-second 4G/5G Performance Baseline</span>
                            </li>
                        </ul>
                    </div>
                    <a href="#spatial-intake" class="tactile-control w-full min-h-[44px] flex items-center justify-center py-3.5 rounded-xl bg-slate-800 text-white text-xs font-bold text-center uppercase tracking-wider hover:bg-white hover:text-slate-950 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 border border-slate-700">
                        Commission Essential →
                    </a>
                </div>

                <!-- Tier 2: Professional -->
                <div class="spatial-reveal-item pricing-tier-card py-8 lg:py-10 lg:px-8 flex flex-col justify-between rounded-xl px-4 lg:px-6 min-w-0">
                    <div>
                        <div class="flex items-center justify-between text-xs font-mono text-blue-300 mb-6">
                            <span>TIER // 02</span>
                            <span class="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-bold">POPULAR CHOICE</span>
                        </div>
                        <div class="mb-6">
                            <span class="font-sans text-5xl sm:text-6xl font-black text-white tracking-tight tabular-nums">${professionalPrice}</span>
                            <span class="text-xs text-slate-300 block mt-1 font-mono">One-time studio investment</span>
                        </div>
                        <p class="text-sm text-slate-300 font-normal leading-relaxed mb-6">
                            For established commercial operators commanding regional market authority and continuous client inquiries.
                        </p>
                        <ul class="flex flex-col gap-2.5 text-xs text-slate-300 font-medium mb-8">
                            <li class="flex items-center gap-2">
                                <span class="text-blue-400 font-bold" aria-hidden="true">✓</span>
                                <span>Up to 10 Custom Structured Templates</span>
                            </li>
                            <li class="flex items-center gap-2">
                                <span class="text-blue-400 font-bold" aria-hidden="true">✓</span>
                                <span>Complete Local SEO Foundation &amp; Schema</span>
                            </li>
                            <li class="flex items-center gap-2">
                                <span class="text-blue-400 font-bold" aria-hidden="true">✓</span>
                                <span>Interactive Case Study &amp; Gallery Architecture</span>
                            </li>
                            <li class="flex items-center gap-2">
                                <span class="text-blue-400 font-bold" aria-hidden="true">✓</span>
                                <span>Frictionless Inquiry Booking Forms</span>
                            </li>
                        </ul>
                    </div>
                    <a href="#spatial-intake" class="tactile-control w-full min-h-[44px] flex items-center justify-center py-3.5 rounded-xl bg-blue-600 text-white text-xs font-bold text-center uppercase tracking-wider hover:bg-blue-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400">
                        Commission Professional →
                    </a>
                </div>

                <!-- Tier 3: Custom Architecture -->
                <div class="spatial-reveal-item pricing-tier-card py-8 lg:py-10 lg:pl-8 flex flex-col justify-between rounded-xl px-4 lg:px-6 min-w-0">
                    <div>
                        <div class="flex items-center justify-between text-xs font-mono text-slate-300 mb-6">
                            <span>TIER // 03</span>
                            <span>CUSTOM ARCHITECTURE</span>
                        </div>
                        <div class="mb-6">
                            <span class="font-sans text-5xl sm:text-6xl font-black text-white tracking-tight tabular-nums">${customPrice}</span>
                            <span class="text-xs text-slate-300 block mt-1 font-mono">Bespoke flagship scope</span>
                        </div>
                        <p class="text-sm text-slate-300 font-normal leading-relaxed mb-6">
                            Full digital flagships for multi-partner practices, real estate brokers, and bespoke hospitality portfolios.
                        </p>
                        <ul class="flex flex-col gap-2.5 text-xs text-slate-300 font-medium mb-8">
                            <li class="flex items-center gap-2">
                                <span class="text-blue-400 font-bold" aria-hidden="true">✓</span>
                                <span>Unconstrained Architectural Design Scope</span>
                            </li>
                            <li class="flex items-center gap-2">
                                <span class="text-blue-400 font-bold" aria-hidden="true">✓</span>
                                <span>Complex Multi-Location Directory Structures</span>
                            </li>
                            <li class="flex items-center gap-2">
                                <span class="text-blue-400 font-bold" aria-hidden="true">✓</span>
                                <span>Advanced Conversion Logic &amp; Routing</span>
                            </li>
                            <li class="flex items-center gap-2">
                                <span class="text-blue-400 font-bold" aria-hidden="true">✓</span>
                                <span>Dedicated Principal Design Direction</span>
                            </li>
                        </ul>
                    </div>
                    <a href="#spatial-intake" class="tactile-control w-full min-h-[44px] flex items-center justify-center py-3.5 rounded-xl bg-slate-800 text-white text-xs font-bold text-center uppercase tracking-wider hover:bg-white hover:text-slate-950 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 border border-slate-700">
                        Commission Custom Flagship →
                    </a>
                </div>

            </div>

            <!-- Add-On Modular Extensions -->
            <div class="spatial-reveal-item pt-8 border-t border-slate-800">
                <span class="text-xs font-mono uppercase tracking-widest text-slate-300 block mb-6">MODULAR ADDITIONS &amp; CARE SERVICES</span>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
                    <div class="flex items-center justify-between pb-3 md:pb-0 border-b md:border-b-0 border-slate-800">
                        <span class="text-slate-300">Additional Custom Page</span>
                        <span class="text-white font-bold text-sm tabular-nums">${perPagePrice} / page</span>
                    </div>
                    <div class="flex items-center justify-between pb-3 md:pb-0 border-b md:border-b-0 border-slate-800">
                        <span class="text-slate-300">Local SEO Foundation</span>
                        <span class="text-white font-bold text-sm tabular-nums">${seoPrice}</span>
                    </div>
                    <div class="flex items-center justify-between">
                        <span class="text-slate-300">Annual Maintenance &amp; Care</span>
                        <span class="text-white font-bold text-sm tabular-nums">${maintPrice} / year</span>
                    </div>
                </div>
            </div>

        </div>
    </section>`;
}

/**
 * Zone 3: Architectural Project Intake (Contact / Handoff)
 * Functional SSR contact form linked to /api/contact, honeypot, WCAG AA labels
 */
function renderSpatialIntake() {
    return `
    <section id="spatial-intake" class="spatial-intake-zone relative w-full py-16 sm:py-24 bg-[#FAF9F5] border-t border-slate-200 overflow-hidden" aria-label="Commission Velora Studio">
        <div class="w-full px-4 sm:px-6 lg:px-10 max-w-[1600px] mx-auto">

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

                <!-- Left: Studio Manifesto & Direct Contacts -->
                <div class="spatial-reveal-item lg:col-span-5 min-w-0">
                    <span class="text-xs font-mono uppercase tracking-widest text-blue-700 block mb-2">[03] STUDIO COMMISSION INTAKE</span>
                    <h2 class="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 leading-tight mb-6">
                        Commission an Architectural Digital Flagship.
                    </h2>

                    <p class="text-sm sm:text-base text-slate-700 font-normal leading-relaxed mb-8">
                        Every project at Velora Digital is designed and authored directly by principal practitioners. No junior handoffs, no template recycling.
                    </p>

                    <div class="flex flex-col gap-3 font-mono text-xs text-slate-700 mb-8">
                        <div class="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-between gap-2">
                            <span class="text-slate-600 font-semibold">TELEPHONE</span>
                            <a href="tel:${CONFIG.phone.replace(/\s/g, '')}" class="inline-flex items-center min-h-[44px] px-1 font-bold text-slate-900 hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">${CONFIG.phone}</a>
                        </div>
                        <div class="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-between gap-2">
                            <span class="text-slate-600 font-semibold">WHATSAPP</span>
                            <a href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center min-h-[44px] px-1 font-bold text-slate-900 hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">${CONFIG.phone}</a>
                        </div>
                    </div>

                    <div class="p-4 rounded-xl bg-blue-50/80 border border-blue-200 text-xs text-blue-950 leading-relaxed">
                        <span class="font-bold block mb-1">PROPOSAL CONSULTATION</span>
                        Proposal timeline and structural roadmap discussed directly after initial brief review.
                    </div>
                </div>

                <!-- Right: High-Contrast Architectural Commission Form -->
                <div class="spatial-reveal-item lg:col-span-7 bg-white p-6 sm:p-10 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-sm min-w-0">
                    <form id="modern-commission-form" method="POST" action="/api/contact" class="flex flex-col gap-5" novalidate>

                        <!-- Honeypot anti-spam -->
                        <div class="hidden" aria-hidden="true">
                            <label for="modern-website_url">Website URL</label>
                            <input type="text" id="modern-website_url" name="_gotcha" tabindex="-1" autocomplete="off">
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                                <label for="modern-name" class="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-2">
                                    Your Full Name <span class="text-rose-600">*</span>
                                </label>
                                <input type="text" id="modern-name" name="name" required class="w-full min-h-[44px] px-4 py-3 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-colors placeholder:text-slate-500" placeholder="e.g. Practitioner Name">
                            </div>
                            <div>
                                <label for="modern-business" class="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-2">
                                    Practice / Enterprise <span class="text-rose-600">*</span>
                                </label>
                                <input type="text" id="modern-business" name="business" required class="w-full min-h-[44px] px-4 py-3 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-colors placeholder:text-slate-500" placeholder="e.g. Clinic or Business Name">
                            </div>
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                                <label for="modern-email" class="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-2">
                                    Direct Email <span class="text-rose-600">*</span>
                                </label>
                                <input type="email" id="modern-email" name="email" required class="w-full min-h-[44px] px-4 py-3 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-colors placeholder:text-slate-500" placeholder="name@example.com">
                            </div>
                            <div>
                                <label for="modern-phone" class="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-2">
                                    Phone / WhatsApp <span class="text-rose-600">*</span>
                                </label>
                                <input type="tel" id="modern-phone" name="phone" required class="w-full min-h-[44px] px-4 py-3 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-colors placeholder:text-slate-500" placeholder="+91 98765 43210">
                            </div>
                        </div>

                        <div>
                            <label for="modern-scope" class="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-2">
                                Intended Scope Tier
                            </label>
                            <select id="modern-scope" name="budget" class="w-full min-h-[44px] px-4 py-3 rounded-xl border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-colors">
                                <option value="professional">Professional — ₹34,999 (Recommended)</option>
                                <option value="essential">Essential — ₹14,999</option>
                                <option value="custom">Custom Architecture — ₹69,999+</option>
                            </select>
                        </div>

                        <div>
                            <label for="modern-message" class="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-2">
                                Architectural Requirements &amp; Goals
                            </label>
                            <textarea id="modern-message" name="message" rows="4" class="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-colors placeholder:text-slate-500" placeholder="Describe your current conversion challenges, target clientele, or specific launch timeline..."></textarea>
                        </div>

                        <!-- Feedback area -->
                        <div id="modern-form-feedback" class="hidden p-4 rounded-xl text-xs font-semibold" role="alert"></div>

                        <button type="submit" id="modern-submit-btn" class="tactile-control w-full py-4 min-h-[44px] rounded-xl bg-slate-900 text-white text-xs font-bold uppercase tracking-widest hover:bg-blue-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 shadow-md">
                            <span>Send Commission Brief →</span>
                        </button>

                        <div class="text-[11px] text-slate-600 text-center">
                            Protected by Velora Digital privacy guarantee. Zero spam, strictly confidential.
                        </div>
                    </form>
                </div>

            </div>

        </div>
    </section>`;
}

/**
 * Modern Studio Colophon & Footer
 */
function renderModernFooter() {
    return `
    <footer class="modern-footer bg-[#FAF9F5] border-t border-slate-200 pt-10 pb-24 md:py-12 px-4 sm:px-6 lg:px-10 text-xs text-slate-600" role="contentinfo">
        <div class="max-w-[1600px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div class="flex items-center gap-3">
                <span class="font-black text-slate-900">VELORA DIGITAL</span>
                <span>· Modern Spatial Exhibition</span>
            </div>

            <div class="flex items-center gap-3 sm:gap-5 flex-wrap justify-center">
                <a href="#exhibition-stage" class="inline-flex items-center min-h-[44px] px-2 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded transition-colors">Exhibition</a>
                <a href="#spatial-pricing" class="inline-flex items-center min-h-[44px] px-2 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded transition-colors">Tariff</a>
                <a href="#spatial-intake" class="inline-flex items-center min-h-[44px] px-2 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded transition-colors">Commission</a>
                <a href="/privacy-policy" class="inline-flex items-center min-h-[44px] px-2 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded transition-colors">Privacy</a>
            </div>

            <div class="text-[11px] text-slate-600">
                © 2026 Velora Digital. All Rights Reserved.
            </div>
        </div>
    </footer>`;
}

/**
 * Main Modern V10 SSR Presentation Renderer
 */
function renderModernExperience(currentPath) {
    const meta = {
        title: escapeHTML('Velora Digital — Modern Spatial Website Exhibition'),
        description: escapeHTML('An interactive spatial exhibition of three website worlds engineered by Velora Digital: Aurora Clinic, Aarav Properties, and The Spice Room.')
    };

    const headerContent = ModernHeader(currentPath);

    const mainContent = `
        <div id="main-content" class="modern-v10-container w-full">
            ${renderSpatialExhibition()}
            ${renderTypographicPricing()}
            ${renderSpatialIntake()}
        </div>
    `;

    const footerContent = renderModernFooter();

    const styles = `
            html[data-experience="modern"] {
                --color-bg: #FAF9F5;
                --color-bg-rgb: 250 249 245;
                --color-surface: #FFFFFF;
                --color-surface-rgb: 255 255 255;
                --color-card: #FFFFFF;
                --color-card-rgb: 255 255 255;
                --color-card-hover: #F8FAFC;
                --color-border: rgba(15, 23, 42, 0.12);
                --color-border-strong: rgba(15, 23, 42, 0.25);
                --color-text-main: #0F172A;
                --color-text-main-rgb: 15 23 42;
                --color-text-muted: #475569;
                --color-text-muted-rgb: 71 85 105;
                --color-faint: rgba(15, 23, 42, 0.04);
                --color-faint-hover: rgba(15, 23, 42, 0.08);
                --color-btn-bg: #0F172A;
                --color-btn-bg-rgb: 15 23 42;
                --color-btn-text: #FFFFFF;
                --color-btn-text-rgb: 255 255 255;
                --color-btn-hover: #2563EB;
                --color-nav-glass: rgba(250, 249, 245, 0.90);
                --color-accent: #2563EB;
                --color-accent-rgb: 37 99 235;
                --color-accent-light: #3B82F6;
            }

            /* Bind Cormorant Garamond to .font-serif inside Modern V10 */
            html[data-experience="modern"] .font-serif,
            .modern-v10-container .font-serif {
                font-family: 'Cormorant Garamond', Georgia, serif;
            }

            /* Suppress global desktop floating CTA in Modern to avoid overlapping gallery/intake chrome */
            html[data-experience="modern"] #desktop-floating-cta {
                display: none !important;
            }

            /* Modern Mobile Drawer Transition & Isolation */
            .modern-mobile-drawer {
                opacity: 0;
                transform: translateY(-8px);
                visibility: hidden;
                pointer-events: none;
                transition:
                    opacity 220ms ease,
                    transform 220ms ease,
                    visibility 0s linear 220ms;
            }
            .modern-mobile-drawer.is-open {
                opacity: 1;
                transform: translateY(0);
                visibility: visible;
                pointer-events: auto;
                transition-delay: 0s;
            }

            /* Tactile Physical Controls (targeted properties only; hover lift gated to fine pointers) */
            .tactile-control {
                touch-action: manipulation;
                transition:
                    transform 160ms cubic-bezier(0.22, 1, 0.36, 1),
                    background-color 160ms ease,
                    border-color 160ms ease,
                    color 160ms ease;
            }
            @media (hover: hover) and (pointer: fine) {
                .tactile-control:hover {
                    transform: translateY(-1px);
                }
            }
            .tactile-control:active {
                transform: scale(0.98);
            }

            /* World Stage Transitions (Compositor-Only) */
            .website-world {
                display: none;
                opacity: 0;
                transform: translateY(14px);
                transition:
                    opacity 380ms cubic-bezier(0.22, 1, 0.36, 1),
                    transform 400ms cubic-bezier(0.22, 1, 0.36, 1);
            }
            .website-world.active {
                display: block !important;
                opacity: 1 !important;
                pointer-events: auto !important;
                transform: translateY(0) scale(1);
            }

            /* World-Specific Exit Transitions */
            .website-world.world-exiting-aurora {
                display: block !important;
                opacity: 0;
                transform: scale(0.985) translateY(-8px);
                transition: opacity 220ms ease-in, transform 240ms ease-in;
            }
            .website-world.world-exiting-aarav {
                display: block !important;
                opacity: 0;
                transform: translateX(-18px);
                transition: opacity 220ms ease-in, transform 240ms ease-in;
            }
            .website-world.world-exiting-spice {
                display: block !important;
                opacity: 0;
                transform: translateY(12px) scale(0.985);
                transition: opacity 220ms ease-in, transform 240ms ease-in;
            }

            /* World-Specific Arrival Orientations */
            .website-world.world-entering-aurora {
                display: block !important;
                opacity: 0;
                transform: scale(1.01) translateY(10px);
            }
            .website-world.world-entering-aarav {
                display: block !important;
                opacity: 0;
                transform: translateX(18px);
            }
            .website-world.world-entering-spice {
                display: block !important;
                opacity: 0;
                transform: translateY(-12px) scale(0.99);
            }

            /* Curatorial Design Lens Overlay (Non-blocking pointer-events) */
            .show-lens .design-lens-layer {
                opacity: 1 !important;
                pointer-events: none !important;
            }

            /* Tabular Numerics */
            .font-mono,
            .tabular-nums {
                font-variant-numeric: tabular-nums;
            }

            /* Static SVG Grain Overlays (Zero continuous animation loop) */
            .aurora-paper-grain {
                opacity: 0.03;
                background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
            }
            .spice-film-grain {
                opacity: 0.035;
                background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
            }

            /* SVG Transform Origin Rule (AGENTS.md Cross-Browser Consistency) */
            .aurora-svg-origin,
            .aarav-svg-origin,
            .spice-crest-origin {
                transform-box: fill-box;
                transform-origin: center;
            }

            /* WORLD 1: AURORA MOTION & ARCH REVEAL */
            .aurora-blur-headline {
                opacity: 0;
                transform: translateY(10px);
                transition:
                    opacity 420ms cubic-bezier(0.22, 1, 0.36, 1),
                    transform 420ms cubic-bezier(0.22, 1, 0.36, 1);
            }
            .aurora-blur-headline.revealed {
                opacity: 1;
                transform: translateY(0);
            }
            .aurora-arch-frame {
                clip-path: inset(5% 6% round 44px);
                transition: clip-path 480ms cubic-bezier(0.22, 1, 0.36, 1);
            }
            .aurora-arch-frame.revealed {
                clip-path: inset(0% 0% round 22px);
            }
            .aurora-plate-draw {
                stroke-dasharray: 1;
                stroke-dashoffset: 1;
                transition: stroke-dashoffset 680ms cubic-bezier(0.22, 1, 0.36, 1) 120ms;
            }
            .aurora-arch-frame.revealed .aurora-plate-draw {
                stroke-dashoffset: 0;
            }
            .aurora-reveal {
                opacity: 0;
                transform: translateY(12px);
                transition:
                    opacity 400ms cubic-bezier(0.22, 1, 0.36, 1),
                    transform 400ms cubic-bezier(0.22, 1, 0.36, 1);
            }
            .aurora-reveal.revealed {
                opacity: 1;
                transform: translateY(0);
            }
            .aurora-contour-path {
                stroke-dasharray: 1;
                stroke-dashoffset: 1;
                opacity: 0.28;
                transition:
                    stroke-dashoffset 520ms cubic-bezier(0.22, 1, 0.36, 1),
                    opacity 320ms ease;
            }
            .aurora-contour-path.is-active {
                stroke-dashoffset: 0;
                opacity: 1;
            }
            .aurora-zone-node {
                opacity: 0.35;
                transition: opacity 280ms ease, transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
                transform-box: fill-box;
                transform-origin: center;
            }
            .aurora-zone-node.is-active {
                opacity: 1;
                transform: scale(1.25);
            }

            /* Stateful Tab & Radio Hover Rules (Avoid hover:* utility specificity conflicts on active controls) */
            .aurora-zone-tab .aurora-zone-kicker { color: #8F4A32; }
            .aurora-zone-tab .aurora-zone-arrow { color: #345242; }
            .aurora-zone-tab.active .aurora-zone-kicker,
            .aurora-zone-tab.active .aurora-zone-arrow { color: #FAF6EE; }

            .spice-movement-tab .spice-move-kicker { color: #F0AC4B; }
            .spice-movement-tab .spice-move-title { color: #FAF0E6; }
            .spice-movement-tab.active .spice-move-kicker,
            .spice-movement-tab.active .spice-move-title { color: #FAF0E6; }

            @media (hover: hover) and (pointer: fine) {
                .aurora-zone-tab:not(.active):hover,
                .aurora-cadence-btn:not(.active):hover {
                    background-color: #E8DEC9;
                }
                .aarav-sun-tab:not(.active):hover {
                    color: #F4F1EA;
                    background-color: #192840;
                }
                .aarav-cut-tab:not(.active):hover {
                    background-color: #192840;
                }
                .spice-movement-tab:not(.active):hover {
                    background-color: #3A0E1A;
                }
                .spice-salon-toggle:not(.active):hover {
                    color: #FAF0E6;
                }
            }

            /* WORLD 2: AARAV MOTION, SUN-PATH & CARD SPOTLIGHT */
            .aarav-fold-wrap .aarav-fold-line {
                opacity: 0;
                clip-path: inset(0 0 100% 0);
                transform: translateY(14px);
                transition:
                    opacity 420ms cubic-bezier(0.22, 1, 0.36, 1),
                    clip-path 440ms cubic-bezier(0.22, 1, 0.36, 1),
                    transform 440ms cubic-bezier(0.22, 1, 0.36, 1);
            }
            .aarav-fold-wrap.revealed .aarav-fold-line {
                opacity: 1;
                clip-path: inset(0 0 0% 0);
                transform: translateY(0);
            }
            #aarav-solar-arc,
            #aarav-shadow-plane {
                transition:
                    transform 420ms cubic-bezier(0.22, 1, 0.36, 1),
                    opacity 360ms ease;
            }
            .aarav-cut-path {
                stroke-dasharray: 1;
                stroke-dashoffset: 1;
                opacity: 0.2;
                transition:
                    stroke-dashoffset 480ms cubic-bezier(0.22, 1, 0.36, 1),
                    opacity 280ms ease;
            }
            .aarav-cut-path.is-active {
                stroke-dashoffset: 0;
                opacity: 1;
            }
            .aarav-plate-draw {
                stroke-dasharray: 1;
                stroke-dashoffset: 1;
                transition: stroke-dashoffset 520ms cubic-bezier(0.16, 1, 0.3, 1);
            }
            .aarav-plate-reveal.revealed .aarav-plate-draw {
                stroke-dashoffset: 0;
            }

            /* SpotlightCard-Inspired 1px Masked Border Light (Hover-Capable Fine Pointers Only) */
            .aarav-draft-plate,
            .spice-salon-plate {
                position: relative;
            }
            @media (hover: hover) and (pointer: fine) {
                .aarav-draft-plate::after,
                .spice-salon-plate::after {
                    content: "";
                    position: absolute;
                    inset: 0;
                    padding: 1px;
                    pointer-events: none;
                    opacity: 0;
                    transition: opacity 180ms ease;
                    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                    mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                    -webkit-mask-composite: xor;
                    mask-composite: exclude;
                }
                .aarav-draft-plate::after {
                    background: radial-gradient(200px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(229, 169, 60, 0.7), transparent 70%);
                }
                .spice-salon-plate::after {
                    border-radius: 1rem;
                    background: radial-gradient(220px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(240, 172, 75, 0.65), transparent 70%);
                }
                .aarav-draft-plate:hover::after,
                .spice-salon-plate:hover::after {
                    opacity: 1;
                }
            }

            /* WORLD 3: SPICE SENSORY AURAS, CREST & STANZAS */
            .spice-aura-layer {
                opacity: 0;
                transition: opacity 420ms ease-out;
            }
            .spice-aura-layer.active {
                opacity: 1;
            }
            #spice-aura-0 {
                background: radial-gradient(circle at 50% 44%, rgba(56, 134, 96, 0.22), transparent 68%);
            }
            #spice-aura-1 {
                background: radial-gradient(circle at 50% 44%, rgba(168, 52, 26, 0.36), transparent 68%);
            }
            #spice-aura-2 {
                background: radial-gradient(circle at 50% 44%, rgba(240, 172, 75, 0.24), transparent 68%);
            }
            #spice-aura-3 {
                background: radial-gradient(circle at 50% 44%, rgba(226, 195, 184, 0.22), transparent 68%);
            }
            #spice-crest-glyph {
                transition: transform 420ms cubic-bezier(0.22, 1, 0.36, 1);
            }
            .spice-stanza {
                opacity: 0;
                transform: scale(0.988);
                transform-origin: center top;
                transition:
                    opacity 420ms ease-out,
                    transform 420ms ease-out;
            }
            .spice-stanza.revealed {
                opacity: 1;
                transform: scale(1);
            }
            .spice-course-plate {
                transition: opacity 280ms ease, transform 320ms cubic-bezier(0.22, 1, 0.36, 1);
            }
            .spice-course-plate.is-updating {
                opacity: 0.45;
                transform: translateY(6px);
            }

            /* Lower Sections Spatial Reveals */
            .spatial-reveal-item {
                opacity: 0;
                transform: translateY(16px);
                transition:
                    opacity 420ms cubic-bezier(0.22, 1, 0.36, 1),
                    transform 420ms cubic-bezier(0.22, 1, 0.36, 1);
            }
            .spatial-reveal-item.revealed {
                opacity: 1;
                transform: translateY(0);
            }

            .pricing-tier-card {
                transition: background-color 220ms ease, transform 220ms ease;
            }
            @media (hover: hover) and (pointer: fine) {
                .pricing-tier-card:hover {
                    background-color: rgba(255, 255, 255, 0.025);
                    transform: translateY(-2px);
                }
            }

            /* Reduced Motion Accessibility Guarantee (AGENTS.md §4) */
            @media (prefers-reduced-motion: reduce) {
                .website-world,
                .modern-mobile-drawer,
                .modern-mobile-drawer.is-open,
                .tactile-control,
                .pricing-tier-card,
                .aurora-blur-headline,
                .aurora-arch-frame,
                .aurora-plate-draw,
                .aurora-reveal,
                .aurora-contour-path,
                .aurora-zone-node,
                .aarav-fold-wrap .aarav-fold-line,
                .aarav-plate-draw,
                #aarav-solar-arc,
                #aarav-shadow-plane,
                .aarav-cut-path,
                .spice-aura-layer,
                #spice-crest-glyph,
                .spice-stanza,
                .spice-course-plate,
                .spatial-reveal-item,
                .design-lens-layer {
                    transition-duration: 0.01ms !important;
                    transition-delay: 0s !important;
                    animation-duration: 0.01ms !important;
                    animation-iteration-count: 1 !important;
                }

                .aurora-blur-headline,
                .aurora-reveal,
                .aarav-fold-wrap .aarav-fold-line,
                .spice-stanza,
                .spatial-reveal-item {
                    opacity: 1 !important;
                    transform: none !important;
                    clip-path: none !important;
                }

                .aurora-arch-frame {
                    clip-path: inset(0% 0% round 22px) !important;
                }

                .aurora-plate-draw,
                .aarav-plate-draw,
                .aurora-contour-path.is-active,
                .aarav-cut-path.is-active {
                    stroke-dashoffset: 0 !important;
                }

                .aarav-draft-plate::after,
                .spice-salon-plate::after {
                    display: none !important;
                }
            }
    `;

    const script = `
        (function() {
            window.__veloraModernCleanups = window.__veloraModernCleanups || [];
            window.__veloraWorldCleanups = window.__veloraWorldCleanups || { aurora: [], aarav: [], spice: [] };

            function addShellListener(target, event, handler, options) {
                if (!target) return;
                target.addEventListener(event, handler, options);
                window.__veloraModernCleanups.push(() => {
                    target.removeEventListener(event, handler, options);
                });
            }

            function addWorldCleanup(worldKey, fn) {
                if (!window.__veloraWorldCleanups[worldKey]) {
                    window.__veloraWorldCleanups[worldKey] = [];
                }
                window.__veloraWorldCleanups[worldKey].push(fn);
            }

            function teardownWorld(worldKey) {
                const list = window.__veloraWorldCleanups && window.__veloraWorldCleanups[worldKey];
                if (list && list.length) {
                    list.forEach(fn => {
                        try { fn(); } catch (e) {}
                    });
                    window.__veloraWorldCleanups[worldKey] = [];
                }
            }

            function bindTablistKeyboard(buttons, activateFn) {
                const list = Array.from(buttons || []).filter(Boolean);
                const cleanups = [];
                list.forEach((btn, idx) => {
                    const onKeyDown = (e) => {
                        let nextIdx = -1;
                        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                            nextIdx = (idx + 1) % list.length;
                        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                            nextIdx = (idx - 1 + list.length) % list.length;
                        } else if (e.key === 'Home') {
                            nextIdx = 0;
                        } else if (e.key === 'End') {
                            nextIdx = list.length - 1;
                        }
                        if (nextIdx >= 0) {
                            e.preventDefault();
                            list[nextIdx].focus();
                            activateFn(list[nextIdx]);
                        }
                    };
                    btn.addEventListener('keydown', onKeyDown);
                    cleanups.push(() => btn.removeEventListener('keydown', onKeyDown));
                });
                return () => cleanups.forEach(fn => fn());
            }

            window.cleanupModernInteractions = function() {
                teardownWorld('aurora');
                teardownWorld('aarav');
                teardownWorld('spice');
                if (window.__veloraModernCleanups) {
                    window.__veloraModernCleanups.forEach(fn => {
                        try { fn(); } catch (e) {}
                    });
                    window.__veloraModernCleanups = [];
                }
                document.body.style.overflow = '';
            };

            window.initModernInteractions = function() {
                // Ensure idempotent re-initialization
                window.cleanupModernInteractions();

                const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
                const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
                let prefersReducedMotion = reducedMotionQuery.matches;

                const onReducedMotionChange = (e) => {
                    prefersReducedMotion = e.matches;
                    if (prefersReducedMotion) {
                        document.querySelectorAll('.aurora-blur-headline, .aurora-arch-frame, .aurora-reveal, .aarav-fold-wrap, .aarav-plate-reveal, .spice-stanza, .spatial-reveal-item').forEach(el => {
                            el.classList.add('revealed');
                        });
                    }
                };
                if (reducedMotionQuery.addEventListener) {
                    addShellListener(reducedMotionQuery, 'change', onReducedMotionChange);
                }

                // ---------------------------------------------------------------- //
                // 1. World Elements & Ambient Backdrop                             //
                // ---------------------------------------------------------------- //
                const desktopTabs = {
                    aurora: document.getElementById('btn-world-aurora'),
                    aarav: document.getElementById('btn-world-aarav'),
                    spice: document.getElementById('btn-world-spice')
                };

                const mobileTabs = {
                    aurora: document.getElementById('mobile-btn-world-aurora'),
                    aarav: document.getElementById('mobile-btn-world-aarav'),
                    spice: document.getElementById('mobile-btn-world-spice')
                };

                const worlds = {
                    aurora: document.getElementById('world-aurora'),
                    aarav: document.getElementById('world-aarav'),
                    spice: document.getElementById('world-spice')
                };

                const ambientBg = document.getElementById('ambient-color-field');
                const ambientColors = {
                    aurora: '#FAF6EE',
                    aarav: '#EEF1F5',
                    spice: '#F6EFEA'
                };

                let activeWorldKey = 'aurora';
                let switchTimeout = null;
                let enterTimeout = null;

                addShellListener(window, 'beforeunload', () => {
                    if (switchTimeout) clearTimeout(switchTimeout);
                    if (enterTimeout) clearTimeout(enterTimeout);
                });
                window.__veloraModernCleanups.push(() => {
                    if (switchTimeout) { clearTimeout(switchTimeout); switchTimeout = null; }
                    if (enterTimeout) { clearTimeout(enterTimeout); enterTimeout = null; }
                });

                if (typeof window !== 'undefined' && window.location) {
                    const params = new URLSearchParams(window.location.search);
                    const requestedWorld = params.get('world');
                    if (requestedWorld && worlds[requestedWorld]) {
                        if (worlds.aurora) {
                            worlds.aurora.classList.remove('active');
                            worlds.aurora.classList.add('hidden');
                        }
                        worlds[requestedWorld].classList.remove('hidden');
                        worlds[requestedWorld].classList.add('active');
                        activeWorldKey = requestedWorld;
                    }
                }

                function updateTabStyles(targetKey) {
                    Object.keys(worlds).forEach(key => {
                        const dTab = desktopTabs[key];
                        const mTab = mobileTabs[key];
                        const isActive = (key === targetKey);

                        if (dTab) {
                            dTab.setAttribute('aria-selected', String(isActive));
                            const sub = dTab.querySelector('div > div:last-child');
                            const arrow = dTab.querySelector('.font-mono');
                            if (isActive) {
                                dTab.className = 'tactile-control world-tab-btn active w-full min-h-[48px] flex items-center justify-between p-3 rounded-xl text-left transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 bg-slate-900 text-white shadow-sm';
                                if (sub) sub.className = 'text-[11px] text-slate-300';
                                if (arrow) arrow.className = 'text-xs font-mono text-blue-300';
                            } else {
                                dTab.className = 'tactile-control world-tab-btn w-full min-h-[48px] flex items-center justify-between p-3 rounded-xl text-left transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 hover:bg-slate-100 text-slate-900';
                                if (sub) sub.className = 'text-[11px] text-slate-600';
                                if (arrow) arrow.className = 'text-xs font-mono text-slate-600';
                            }
                        }

                        if (mTab) {
                            mTab.setAttribute('aria-selected', String(isActive));
                            if (isActive) {
                                mTab.className = 'tactile-control mobile-tab-btn active py-2.5 px-1 min-h-[44px] flex items-center justify-center rounded-lg text-center text-[11px] font-bold transition-colors duration-150 bg-slate-900 text-white shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600';
                            } else {
                                mTab.className = 'tactile-control mobile-tab-btn py-2.5 px-1 min-h-[44px] flex items-center justify-center rounded-lg text-center text-[11px] font-bold transition-colors duration-150 text-slate-800 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600';
                            }
                        }
                    });
                }

                // ---------------------------------------------------------------- //
                // 2. Per-World Reveal Observers & Card Edge Spotlights             //
                // ---------------------------------------------------------------- //
                function attachSpotlightCards(worldKey, selector) {
                    if (prefersReducedMotion || !finePointerQuery.matches) return;
                    const worldEl = worlds[worldKey];
                    if (!worldEl) return;
                    const cards = worldEl.querySelectorAll(selector);
                    cards.forEach(card => {
                        let rafId = null;
                        const onMove = (e) => {
                            if (rafId) return;
                            const clientX = e.clientX;
                            const clientY = e.clientY;
                            rafId = requestAnimationFrame(() => {
                                rafId = null;
                                const rect = card.getBoundingClientRect();
                                card.style.setProperty('--spot-x', (clientX - rect.left).toFixed(1) + 'px');
                                card.style.setProperty('--spot-y', (clientY - rect.top).toFixed(1) + 'px');
                            });
                        };
                        const onLeave = () => {
                            if (rafId) {
                                cancelAnimationFrame(rafId);
                                rafId = null;
                            }
                        };
                        card.addEventListener('pointermove', onMove, { passive: true });
                        card.addEventListener('pointerleave', onLeave, { passive: true });
                        addWorldCleanup(worldKey, () => {
                            if (rafId) cancelAnimationFrame(rafId);
                            card.removeEventListener('pointermove', onMove);
                            card.removeEventListener('pointerleave', onLeave);
                        });
                    });
                }

                function mountWorld(worldKey) {
                    teardownWorld(worldKey);
                    const worldEl = worlds[worldKey];
                    if (!worldEl) return;

                    const revealSelector =
                        worldKey === 'aurora' ? '.aurora-blur-headline, .aurora-arch-frame, .aurora-reveal' :
                        worldKey === 'aarav' ? '.aarav-fold-wrap, .aarav-plate-reveal' :
                        '.spice-stanza';

                    const items = worldEl.querySelectorAll(revealSelector);
                    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
                        items.forEach(el => el.classList.add('revealed'));
                    } else if (items.length > 0) {
                        let initialRaf = null;
                        const io = new IntersectionObserver((entries) => {
                            entries.forEach(entry => {
                                if (entry.isIntersecting) {
                                    entry.target.classList.add('revealed');
                                    io.unobserve(entry.target);
                                }
                            });
                        }, { threshold: 0.1 });

                        items.forEach((el, idx) => {
                            el.style.transitionDelay = ((idx % 3) * 80) + 'ms';
                            io.observe(el);
                        });

                        // Ensure visible above-the-fold targets reveal reliably on load or world switch
                        initialRaf = requestAnimationFrame(() => {
                            initialRaf = null;
                            items.forEach(el => {
                                const rect = el.getBoundingClientRect();
                                if (rect.height > 0 && rect.top < window.innerHeight && rect.bottom > 0) {
                                    el.classList.add('revealed');
                                    io.unobserve(el);
                                }
                            });
                        });

                        addWorldCleanup(worldKey, () => {
                            if (initialRaf) cancelAnimationFrame(initialRaf);
                            io.disconnect();
                            items.forEach(el => {
                                el.style.transitionDelay = '';
                            });
                        });
                    }

                    if (worldKey === 'aarav') {
                        attachSpotlightCards('aarav', '.aarav-draft-plate');
                    } else if (worldKey === 'spice') {
                        attachSpotlightCards('spice', '.spice-salon-plate');
                    }
                }

                function switchWorld(targetKey) {
                    if (targetKey === activeWorldKey || !worlds[targetKey]) return;

                    if (switchTimeout) {
                        clearTimeout(switchTimeout);
                        switchTimeout = null;
                    }
                    if (enterTimeout) {
                        clearTimeout(enterTimeout);
                        enterTimeout = null;
                    }

                    const prevKey = activeWorldKey;
                    const currentWorldEl = worlds[prevKey];
                    const targetWorldEl = worlds[targetKey];
                    activeWorldKey = targetKey;

                    teardownWorld(prevKey);

                    // Normalize any world left mid-transition from rapid switching
                    Object.keys(worlds).forEach(key => {
                        const el = worlds[key];
                        if (!el || key === targetKey || key === prevKey) return;
                        el.classList.remove('active', 'world-exiting-' + key, 'world-entering-' + key);
                        el.classList.add('hidden');
                    });

                    updateTabStyles(targetKey);

                    if (currentWorldEl && !currentWorldEl.classList.contains('hidden')) {
                        currentWorldEl.classList.remove('active', 'world-entering-' + prevKey);
                        currentWorldEl.classList.add('world-exiting-' + prevKey);
                    }

                    if (ambientBg && ambientColors[targetKey]) {
                        ambientBg.style.backgroundColor = ambientColors[targetKey];
                    }

                    const exitDelay = prefersReducedMotion ? 0 : 220;

                    switchTimeout = setTimeout(() => {
                        switchTimeout = null;
                        if (currentWorldEl) {
                            currentWorldEl.classList.remove('world-exiting-' + prevKey, 'world-entering-' + prevKey, 'active');
                            currentWorldEl.classList.add('hidden');
                        }

                        if (targetWorldEl) {
                            targetWorldEl.classList.remove('hidden', 'world-exiting-' + targetKey);
                            if (prefersReducedMotion) {
                                targetWorldEl.classList.add('active');
                                mountWorld(targetKey);
                            } else {
                                targetWorldEl.classList.add('world-entering-' + targetKey);
                                enterTimeout = setTimeout(() => {
                                    enterTimeout = null;
                                    targetWorldEl.classList.add('active');
                                    targetWorldEl.classList.remove('world-entering-' + targetKey);
                                    mountWorld(targetKey);
                                }, 24);
                            }
                        }
                    }, exitDelay);
                }

                // Initialize active world state
                updateTabStyles(activeWorldKey);
                if (ambientBg && ambientColors[activeWorldKey]) {
                    ambientBg.style.backgroundColor = ambientColors[activeWorldKey];
                }
                mountWorld(activeWorldKey);

                // World Switcher Clicks & Keyboard Navigation
                Object.keys(desktopTabs).forEach(key => {
                    if (desktopTabs[key]) addShellListener(desktopTabs[key], 'click', () => switchWorld(key));
                });
                Object.keys(mobileTabs).forEach(key => {
                    if (mobileTabs[key]) addShellListener(mobileTabs[key], 'click', () => switchWorld(key));
                });
                window.__veloraModernCleanups.push(
                    bindTablistKeyboard(Object.values(desktopTabs), (btn) => {
                        const key = btn.id.replace('btn-world-', '');
                        switchWorld(key);
                    }),
                    bindTablistKeyboard(Object.values(mobileTabs), (btn) => {
                        const key = btn.id.replace('mobile-btn-world-', '');
                        switchWorld(key);
                    })
                );

                // ---------------------------------------------------------------- //
                // 3. WORLD 1 (AURORA): Visual Balance Study & Cadence Selector     //
                // ---------------------------------------------------------------- //
                const auroraZones = {
                    upper: {
                        badge: 'ZONE 01 // UPPER THIRD & BROW',
                        title: 'Upper Third & Periorbital Balance',
                        desc: 'Illustrates how aesthetic clinics present brow-to-temple proportion and natural expression dynamics without clinical over-promising.',
                        transform: 'translateY(3px) scale(1.01)'
                    },
                    mid: {
                        badge: 'ZONE 02 // MID-PROFILE VOLUME',
                        title: 'Mid-Profile Volume & Light Catch',
                        desc: 'Explains gentle cheek-to-infraorbital transition in calm, non-technical terms centered on preserving personal facial character.',
                        transform: 'translateY(0) scale(1.02)'
                    },
                    lower: {
                        badge: 'ZONE 03 // LOWER CONTOUR & JAWLINE',
                        title: 'Lower Contour & Chin Harmony',
                        desc: 'Articulates jawline continuity and profile balance with measured consultation intervals rather than dramatic promises.',
                        transform: 'translateY(-3px) scale(1.01)'
                    }
                };
                const auroraCadences = {
                    discovery: {
                        label: 'Initial Discovery Cadence',
                        text: 'Patient history review, baseline facial mapping discussion, and conservative expectation setting.'
                    },
                    staged: {
                        label: 'Staged Review Cadence',
                        text: 'Phased follow-up intervals allowing tissue settling and unhurried clinical reassessment between visits.'
                    },
                    continuity: {
                        label: 'Seasonal Continuity Cadence',
                        text: 'Longitudinal skin barrier conditioning and annual aesthetic stewardship tailored to seasonal shifts.'
                    }
                };

                let currentAuroraZone = 'upper';
                let currentAuroraCadence = 'discovery';
                const auroraZoneTabs = document.querySelectorAll('.aurora-zone-tab');
                const auroraCadenceBtns = document.querySelectorAll('.aurora-cadence-btn');
                const auroraContoursGroup = document.getElementById('aurora-balance-contours');
                const auroraStudyBadge = document.getElementById('aurora-study-badge');
                const auroraStudyTitle = document.getElementById('aurora-study-title');
                const auroraStudyDesc = document.getElementById('aurora-study-desc');
                const auroraCadenceNote = document.getElementById('aurora-cadence-note');

                function renderAuroraStudy() {
                    const z = auroraZones[currentAuroraZone] || auroraZones.upper;
                    const c = auroraCadences[currentAuroraCadence] || auroraCadences.discovery;
                    if (auroraStudyBadge) auroraStudyBadge.textContent = z.badge;
                    if (auroraStudyTitle) auroraStudyTitle.textContent = z.title;
                    if (auroraStudyDesc) auroraStudyDesc.textContent = z.desc;
                    if (auroraContoursGroup && !prefersReducedMotion) {
                        auroraContoursGroup.style.transform = z.transform;
                    }
                    ['upper', 'mid', 'lower'].forEach(k => {
                        const path = document.getElementById('aurora-path-' + k);
                        const node = document.getElementById('aurora-node-' + k);
                        const active = (k === currentAuroraZone);
                        if (path) path.classList.toggle('is-active', active);
                        if (node) node.classList.toggle('is-active', active);
                    });
                    if (auroraCadenceNote) {
                        auroraCadenceNote.innerHTML = '<strong class="text-[#8F4A32] uppercase text-[10px] tracking-wider block mb-0.5">' + c.label + '</strong>' + c.text;
                    }
                }

                function activateAuroraZone(tab) {
                    const zoneKey = tab.getAttribute('data-zone') || 'upper';
                    currentAuroraZone = zoneKey;
                    auroraZoneTabs.forEach(t => {
                        const isSel = (t === tab);
                        t.setAttribute('aria-selected', String(isSel));
                        t.classList.toggle('active', isSel);
                        if (isSel) {
                            t.classList.add('bg-[#1F4735]', 'text-[#FAF6EE]', 'border-[#1F4735]');
                            t.classList.remove('bg-[#F2EBE0]', 'text-[#16261D]', 'border-[#D6CEC0]');
                        } else {
                            t.classList.remove('bg-[#1F4735]', 'text-[#FAF6EE]', 'border-[#1F4735]');
                            t.classList.add('bg-[#F2EBE0]', 'text-[#16261D]', 'border-[#D6CEC0]');
                        }
                    });
                    renderAuroraStudy();
                }

                auroraZoneTabs.forEach(tab => {
                    addShellListener(tab, 'click', () => activateAuroraZone(tab));
                });
                window.__veloraModernCleanups.push(bindTablistKeyboard(auroraZoneTabs, activateAuroraZone));

                auroraCadenceBtns.forEach(btn => {
                    addShellListener(btn, 'click', () => {
                        currentAuroraCadence = btn.getAttribute('data-cadence') || 'discovery';
                        auroraCadenceBtns.forEach(b => {
                            const isSel = (b === btn);
                            b.setAttribute('aria-checked', String(isSel));
                            b.classList.toggle('active', isSel);
                            if (isSel) {
                                b.classList.add('bg-[#1F4735]', 'text-[#FAF6EE]', 'border-[#1F4735]');
                                b.classList.remove('bg-[#F2EBE0]', 'text-[#16261D]', 'border-[#D6CEC0]');
                            } else {
                                b.classList.remove('bg-[#1F4735]', 'text-[#FAF6EE]', 'border-[#1F4735]');
                                b.classList.add('bg-[#F2EBE0]', 'text-[#16261D]', 'border-[#D6CEC0]');
                            }
                        });
                        renderAuroraStudy();
                    });
                });

                // ---------------------------------------------------------------- //
                // 4. WORLD 2 (AARAV): Spatial Section & Sun-Path Workbench          //
                // ---------------------------------------------------------------- //
                const aaravSunStops = [
                    { readout: 'AZIMUTH: 065° · ALTITUDE: 28°', angle: '-42deg', shadow: 'translateX(26px) scaleX(1.1)', shadowOpacity: '0.55', label: 'Morning Low-Angle Illumination' },
                    { readout: 'AZIMUTH: 180° · ALTITUDE: 74°', angle: '0deg', shadow: 'translateX(0px) scaleX(0.85)', shadowOpacity: '0.35', label: 'Zenith Overhang Calibration' },
                    { readout: 'AZIMUTH: 285° · ALTITUDE: 24°', angle: '42deg', shadow: 'translateX(-26px) scaleX(1.12)', shadowOpacity: '0.62', label: 'Dusk Thermal Facade Shielding' }
                ];
                const aaravCutSpecs = {
                    atrium: {
                        code: 'SECTION A-A // ATRIUM VOID',
                        heading: 'Central Atrium Core',
                        desc: 'Clerestory apertures capture balanced daylight across the central atrium void while overhanging masonry slabs mitigate midday glare.',
                        specs: [
                            ['SHADING FACTOR', 'Deep 1.4m Overhang'],
                            ['AIRFLOW PATH', 'Stack Convection Void'],
                            ['GLAZING SPEC', 'Triple Low-E Envelope']
                        ]
                    },
                    loggia: {
                        code: 'SECTION B-B // SHELTERED LOGGIA',
                        heading: 'Dual-Aspect Sheltered Loggia',
                        desc: 'Recessed perimeter terraces create a shaded thermal air buffer before interior living expanses, reducing peak west solar gain.',
                        specs: [
                            ['LOGGIA DEPTH', '2.8m Recessed Reveal'],
                            ['SOLAR SCREEN', 'Perforated Bronze Louvers'],
                            ['SPAN CLEARANCE', 'Column-Free Framing']
                        ]
                    },
                    berm: {
                        code: 'SECTION C-C // PERIMETER BERM',
                        heading: 'Acoustic Landscape Berm',
                        desc: 'Contoured perimeter earth berms and decoupled subterranean access isolate residential courts from exterior street noise.',
                        specs: [
                            ['ACOUSTIC BUFFER', 'Planted Earth Contours'],
                            ['INGRESS ROUTING', 'Subterranean Arrival'],
                            ['PRIVACY RATIO', 'Screened Sightline Plane']
                        ]
                    }
                };

                let currentSunStop = 0;
                let currentCutKey = 'atrium';
                const aaravSunTabs = document.querySelectorAll('.aarav-sun-tab');
                const aaravCutTabs = document.querySelectorAll('.aarav-cut-tab');
                const aaravAzimuthSlider = document.getElementById('aarav-azimuth-slider');
                const aaravAzimuthReadout = document.getElementById('aarav-azimuth-readout');
                const aaravSolarArc = document.getElementById('aarav-solar-arc');
                const aaravShadowPlane = document.getElementById('aarav-shadow-plane');
                const aaravSectionCode = document.getElementById('aarav-section-code');
                const aaravSectionTitle = document.getElementById('aarav-section-title');
                const aaravSectionDesc = document.getElementById('aarav-section-desc');
                const aaravSectionSpecs = document.getElementById('aarav-section-specs');

                function renderAaravWorkbench() {
                    const sun = aaravSunStops[currentSunStop] || aaravSunStops[0];
                    const cut = aaravCutSpecs[currentCutKey] || aaravCutSpecs.atrium;

                    if (aaravAzimuthReadout) aaravAzimuthReadout.textContent = sun.readout;
                    if (aaravAzimuthSlider) aaravAzimuthSlider.value = String(currentSunStop);
                    if (aaravSolarArc) aaravSolarArc.style.transform = 'rotate(' + sun.angle + ')';
                    if (aaravShadowPlane) {
                        aaravShadowPlane.style.transform = sun.shadow;
                        aaravShadowPlane.style.opacity = sun.shadowOpacity;
                    }

                    ['atrium', 'loggia', 'berm'].forEach(k => {
                        const p = document.getElementById('aarav-cut-path-' + k);
                        if (p) p.classList.toggle('is-active', k === currentCutKey);
                    });

                    if (aaravSectionCode) aaravSectionCode.textContent = cut.code;
                    if (aaravSectionTitle) aaravSectionTitle.textContent = sun.label + ' · ' + cut.heading;
                    if (aaravSectionDesc) aaravSectionDesc.textContent = cut.desc;
                    if (aaravSectionSpecs) {
                        aaravSectionSpecs.innerHTML = cut.specs.map(pair =>
                            '<div class="p-2.5 bg-[#080E17] border border-[#1F334D]">' +
                            '<span class="text-[#E5A93C] block font-bold">' + pair[0] + '</span>' +
                            '<span class="text-[#F4F1EA]">' + pair[1] + '</span>' +
                            '</div>'
                        ).join('');
                    }
                }

                function setSunStop(idx) {
                    currentSunStop = Math.max(0, Math.min(2, Number(idx) || 0));
                    aaravSunTabs.forEach((t, i) => {
                        const isSel = (i === currentSunStop);
                        t.setAttribute('aria-selected', String(isSel));
                        t.classList.toggle('active', isSel);
                        if (isSel) {
                            t.classList.add('bg-[#E5A93C]', 'border-[#E5A93C]', 'text-[#080E17]');
                            t.classList.remove('bg-[#080E17]', 'border-[#1F334D]', 'text-[#9FB4C8]');
                        } else {
                            t.classList.remove('bg-[#E5A93C]', 'border-[#E5A93C]', 'text-[#080E17]');
                            t.classList.add('bg-[#080E17]', 'border-[#1F334D]', 'text-[#9FB4C8]');
                        }
                    });
                    renderAaravWorkbench();
                }

                function activateAaravCut(tab) {
                    currentCutKey = tab.getAttribute('data-cut') || 'atrium';
                    aaravCutTabs.forEach(t => {
                        const isSel = (t === tab);
                        t.setAttribute('aria-selected', String(isSel));
                        t.classList.toggle('active', isSel);
                        if (isSel) {
                            t.classList.add('bg-[#E5A93C]', 'border-[#E5A93C]', 'text-[#080E17]');
                            t.classList.remove('bg-[#080E17]', 'border-[#1F334D]', 'text-[#F4F1EA]');
                        } else {
                            t.classList.remove('bg-[#E5A93C]', 'border-[#E5A93C]', 'text-[#080E17]');
                            t.classList.add('bg-[#080E17]', 'border-[#1F334D]', 'text-[#F4F1EA]');
                        }
                    });
                    renderAaravWorkbench();
                }

                aaravSunTabs.forEach(tab => {
                    addShellListener(tab, 'click', () => setSunStop(tab.getAttribute('data-sun')));
                });
                if (aaravAzimuthSlider) {
                    addShellListener(aaravAzimuthSlider, 'input', (e) => setSunStop(e.target.value));
                }
                aaravCutTabs.forEach(tab => {
                    addShellListener(tab, 'click', () => activateAaravCut(tab));
                });
                window.__veloraModernCleanups.push(
                    bindTablistKeyboard(aaravSunTabs, (btn) => setSunStop(btn.getAttribute('data-sun'))),
                    bindTablistKeyboard(aaravCutTabs, activateAaravCut)
                );

                // ---------------------------------------------------------------- //
                // 5. WORLD 3 (SPICE): Sensory Tasting Progression & Salon Toggle   //
                // ---------------------------------------------------------------- //
                const spiceMovements = [
                    {
                        num: 'MOVEMENT I // OPENING PALATE',
                        thermal: 'Cold-Pressed Tempering',
                        title: 'Wild Botanical Infusion & Crisp Market Greens',
                        desc: 'Opens the evening palate with crushed curry leaf oil, charred citrus peel, and seasonal bitter greens dressed tableside.',
                        aroma: 'Green cardamom, toasted mustard seed, wild sorrel',
                        technique: 'Stone-mortar cold infusion',
                        dietary: 'Plant-based · Gluten-free sample note',
                        crestTransform: 'rotate(0deg) scale(1)'
                    },
                    {
                        num: 'MOVEMENT II // DIRECT FLAME',
                        thermal: 'Wood-Fired Hearth Sear',
                        title: 'Ember-Charred Flatbreads & Smoked Root Medley',
                        desc: 'Blistered sourdough hearth breads paired with ember-roasted heirloom roots, smoked bone-butter glaze, and crushed black pepper.',
                        aroma: 'Woodsmoke, toasted cumin, charred garlic',
                        technique: 'Direct hardwood ember sear',
                        dietary: 'Vegetarian & allergen notes clearly tagged',
                        crestTransform: 'rotate(45deg) scale(1.06)'
                    },
                    {
                        num: 'MOVEMENT III // SLOW COPPER BRAISE',
                        thermal: 'Low-Ember Copper Simmer',
                        title: 'Heritage Copper-Vessel Braise & Stone Spices',
                        desc: 'Hours of gentle copper-vessel reduction coax deep saffron, star anise, and marrow richness into slow-simmered regional aromatics.',
                        aroma: 'Saffron threads, star anise, roasted coriander',
                        technique: 'Heavy-gauge copper slow braise',
                        dietary: 'Customizable spice-heat & pairing guidance',
                        crestTransform: 'rotate(90deg) scale(1.1)'
                    },
                    {
                        num: 'MOVEMENT IV // COOLING FINALE',
                        thermal: 'Chilled Stone Well',
                        title: 'Hand-Churned Cardamom & Roasted Pistachio',
                        desc: 'Closes the tasting arc with cool stone-churned cream infused with green cardamom pods, wild blossom honey, and crushed nuts.',
                        aroma: 'Crushed green cardamom, rosewater, toasted pistachio',
                        technique: 'Slow hand-churned chill',
                        dietary: 'Tree-nut notation highlighted clearly',
                        crestTransform: 'rotate(135deg) scale(1)'
                    }
                ];

                const spiceMovementTabs = document.querySelectorAll('.spice-movement-tab');
                const spiceCoursePlate = document.getElementById('spice-course-plate');
                const spiceCrestGlyph = document.getElementById('spice-crest-glyph');
                const spiceCourseNum = document.getElementById('spice-course-num');
                const spiceCourseThermal = document.getElementById('spice-course-thermal');
                const spiceCourseTitle = document.getElementById('spice-course-title');
                const spiceCourseDesc = document.getElementById('spice-course-desc');
                const spiceCourseAroma = document.getElementById('spice-course-aroma');
                const spiceCourseTechnique = document.getElementById('spice-course-technique');
                const spiceCourseDietary = document.getElementById('spice-course-dietary');

                let plateSwapTimer = null;
                window.__veloraModernCleanups.push(() => {
                    if (plateSwapTimer) { clearTimeout(plateSwapTimer); plateSwapTimer = null; }
                });

                function activateSpiceMovement(tab) {
                    const idx = Math.max(0, Math.min(3, Number(tab.getAttribute('data-movement')) || 0));
                    const m = spiceMovements[idx];

                    spiceMovementTabs.forEach((t, i) => {
                        const isSel = (i === idx);
                        t.setAttribute('aria-selected', String(isSel));
                        t.classList.toggle('active', isSel);
                        if (isSel) {
                            t.classList.add('bg-[#A8341A]', 'border-[#A8341A]', 'text-[#FAF0E6]');
                            t.classList.remove('bg-[#2C0A13]', 'border-[#5A1A29]', 'text-[#E2C3B8]');
                        } else {
                            t.classList.remove('bg-[#A8341A]', 'border-[#A8341A]', 'text-[#FAF0E6]');
                            t.classList.add('bg-[#2C0A13]', 'border-[#5A1A29]', 'text-[#E2C3B8]');
                        }
                    });

                    for (let i = 0; i < 4; i++) {
                        const aura = document.getElementById('spice-aura-' + i);
                        if (aura) aura.classList.toggle('active', i === idx);
                    }

                    if (spiceCrestGlyph && !prefersReducedMotion) {
                        spiceCrestGlyph.style.transform = m.crestTransform;
                    }

                    const applyContent = () => {
                        if (spiceCourseNum) spiceCourseNum.textContent = m.num;
                        if (spiceCourseThermal) spiceCourseThermal.textContent = m.thermal;
                        if (spiceCourseTitle) spiceCourseTitle.textContent = m.title;
                        if (spiceCourseDesc) spiceCourseDesc.textContent = m.desc;
                        if (spiceCourseAroma) spiceCourseAroma.textContent = m.aroma;
                        if (spiceCourseTechnique) spiceCourseTechnique.textContent = m.technique;
                        if (spiceCourseDietary) spiceCourseDietary.textContent = m.dietary;
                    };

                    if (prefersReducedMotion || !spiceCoursePlate) {
                        applyContent();
                    } else {
                        if (plateSwapTimer) clearTimeout(plateSwapTimer);
                        spiceCoursePlate.classList.add('is-updating');
                        plateSwapTimer = setTimeout(() => {
                            plateSwapTimer = null;
                            applyContent();
                            spiceCoursePlate.classList.remove('is-updating');
                        }, 120);
                    }
                }

                spiceMovementTabs.forEach(tab => {
                    addShellListener(tab, 'click', () => activateSpiceMovement(tab));
                });
                window.__veloraModernCleanups.push(bindTablistKeyboard(spiceMovementTabs, activateSpiceMovement));

                // Salon Atmosphere Toggle
                const salonData = {
                    main: {
                        tag: '[SALON 01 // MAIN HEARTH ROOM]',
                        heading: 'Open Kitchen Sightlines & Timber Acoustic Baffles',
                        copy: 'Designed to convey room acoustics, open hearth visibility, and communal table pacing without resorting to generic stock imagery.'
                    },
                    fireside: {
                        tag: '[SALON 02 // PRIVATE FIRESIDE SALON]',
                        heading: 'Secluded Ember Table & Bespoke Tasting Flights',
                        copy: 'Intimate private dining presentation highlighting secluded guest entry, dedicated hearth service, and custom seasonal pacing.'
                    }
                };
                const salonButtons = document.querySelectorAll('.spice-salon-toggle');
                const salonTag = document.getElementById('spice-salon-tag');
                const salonHeading = document.getElementById('spice-salon-heading');
                const salonCopy = document.getElementById('spice-salon-copy');

                salonButtons.forEach(btn => {
                    addShellListener(btn, 'click', () => {
                        const key = btn.getAttribute('data-salon') || 'main';
                        const info = salonData[key] || salonData.main;
                        salonButtons.forEach(b => {
                            const isSel = (b === btn);
                            b.setAttribute('aria-checked', String(isSel));
                            b.classList.toggle('active', isSel);
                            if (isSel) {
                                b.classList.add('bg-[#A8341A]', 'text-[#FAF0E6]');
                                b.classList.remove('text-[#E2C3B8]');
                            } else {
                                b.classList.remove('bg-[#A8341A]', 'text-[#FAF0E6]');
                                b.classList.add('text-[#E2C3B8]');
                            }
                        });
                        if (salonTag) salonTag.textContent = info.tag;
                        if (salonHeading) salonHeading.textContent = info.heading;
                        if (salonCopy) salonCopy.textContent = info.copy;
                    });
                });

                // ---------------------------------------------------------------- //
                // 6. Curatorial Design Lens Toggle                                 //
                // ---------------------------------------------------------------- //
                const lensBtn = document.getElementById('design-lens-toggle');
                const mobileLensBtn = document.getElementById('mobile-design-lens-toggle');
                const stageContainer = document.getElementById('artwork-stage-container');

                if (stageContainer) {
                    let lensActive = false;
                    const toggleLens = () => {
                        lensActive = !lensActive;
                        if (lensBtn) lensBtn.setAttribute('aria-pressed', String(lensActive));
                        if (mobileLensBtn) mobileLensBtn.setAttribute('aria-pressed', String(lensActive));

                        if (lensActive) {
                            stageContainer.classList.add('show-lens');
                            if (lensBtn) {
                                lensBtn.innerHTML = '<span>Lens: ON</span>';
                                lensBtn.className = 'tactile-control px-3 py-2 min-h-[44px] inline-flex items-center justify-center rounded-lg text-xs font-bold tracking-wider uppercase border border-blue-600 bg-blue-600 text-white shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-colors';
                            }
                            if (mobileLensBtn) {
                                mobileLensBtn.textContent = 'Lens: ON';
                                mobileLensBtn.className = 'tactile-control text-[10px] font-mono px-3 py-2 min-h-[44px] inline-flex items-center justify-center rounded-lg bg-blue-600 text-white font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-colors';
                            }
                        } else {
                            stageContainer.classList.remove('show-lens');
                            if (lensBtn) {
                                lensBtn.innerHTML = '<span>Lens: OFF</span>';
                                lensBtn.className = 'tactile-control px-3 py-2 min-h-[44px] inline-flex items-center justify-center rounded-lg text-xs font-bold tracking-wider uppercase border border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-colors';
                            }
                            if (mobileLensBtn) {
                                mobileLensBtn.textContent = 'Lens: OFF';
                                mobileLensBtn.className = 'tactile-control text-[10px] font-mono px-3 py-2 min-h-[44px] inline-flex items-center justify-center rounded-lg bg-white border border-slate-300 text-slate-800 font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-colors';
                            }
                        }
                    };

                    if (lensBtn) addShellListener(lensBtn, 'click', toggleLens);
                    if (mobileLensBtn) addShellListener(mobileLensBtn, 'click', toggleLens);
                }

                // ---------------------------------------------------------------- //
                // 7. Lower Sections Staggered Spatial Reveals (One-Shot IO)        //
                // ---------------------------------------------------------------- //
                if (prefersReducedMotion || !('IntersectionObserver' in window)) {
                    document.querySelectorAll('.spatial-reveal-item').forEach(el => el.classList.add('revealed'));
                } else {
                    const revealItems = document.querySelectorAll('.spatial-reveal-item');
                    if (revealItems.length > 0) {
                        const observer = new IntersectionObserver((entries) => {
                            entries.forEach((entry) => {
                                if (entry.isIntersecting) {
                                    entry.target.classList.add('revealed');
                                    observer.unobserve(entry.target);
                                }
                            });
                        }, { threshold: 0.12 });

                        revealItems.forEach((el, index) => {
                            el.style.transitionDelay = ((index % 3) * 85) + 'ms';
                            observer.observe(el);
                        });

                        window.__veloraModernCleanups.push(() => observer.disconnect());
                    }
                }

                // ---------------------------------------------------------------- //
                // 8. Mobile Navigation Drawer                                      //
                // ---------------------------------------------------------------- //
                const mobileMenuBtn = document.getElementById('modern-mobile-menu-btn');
                const mobileCloseBtn = document.getElementById('modern-mobile-close-btn');
                const mobileDrawer = document.getElementById('modern-mobile-drawer');

                if (mobileMenuBtn && mobileDrawer) {
                    const toggleDrawer = (open, restoreFocus = false) => {
                        if (open) {
                            mobileDrawer.removeAttribute('inert');
                            mobileDrawer.removeAttribute('aria-hidden');
                            mobileDrawer.classList.add('is-open');
                            mobileMenuBtn.setAttribute('aria-expanded', 'true');
                            document.body.style.overflow = 'hidden';
                        } else {
                            mobileDrawer.classList.remove('is-open');
                            mobileDrawer.setAttribute('aria-hidden', 'true');
                            mobileDrawer.setAttribute('inert', '');
                            mobileMenuBtn.setAttribute('aria-expanded', 'false');
                            document.body.style.overflow = '';
                            if (restoreFocus) {
                                mobileMenuBtn.focus();
                            }
                        }
                    };

                    addShellListener(mobileMenuBtn, 'click', (e) => {
                        e.stopPropagation();
                        toggleDrawer(!mobileDrawer.classList.contains('is-open'));
                    });
                    if (mobileCloseBtn) addShellListener(mobileCloseBtn, 'click', () => toggleDrawer(false, true));

                    mobileDrawer.querySelectorAll('.modern-mobile-link').forEach(link => {
                        addShellListener(link, 'click', () => toggleDrawer(false));
                    });

                    addShellListener(document, 'click', (e) => {
                        if (mobileDrawer.classList.contains('is-open') && !mobileDrawer.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                            toggleDrawer(false);
                        }
                    });

                    addShellListener(document, 'keydown', (e) => {
                        if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
                            toggleDrawer(false, true);
                        }
                    });

                    addShellListener(window, 'resize', () => {
                        if (window.innerWidth >= 768 && mobileDrawer.classList.contains('is-open')) {
                            toggleDrawer(false);
                        }
                    });
                }

                // ---------------------------------------------------------------- //
                // 9. Commission Contact Form Async Submission                      //
                // ---------------------------------------------------------------- //
                const form = document.getElementById('modern-commission-form');
                const submitBtn = document.getElementById('modern-submit-btn');
                const feedback = document.getElementById('modern-form-feedback');

                if (form && submitBtn && feedback) {
                    addShellListener(form, 'submit', async (e) => {
                        e.preventDefault();

                        const nameInput = document.getElementById('modern-name');
                        const businessInput = document.getElementById('modern-business');
                        const emailInput = document.getElementById('modern-email');
                        const phoneInput = document.getElementById('modern-phone');
                        const scopeInput = document.getElementById('modern-scope');
                        const msgInput = document.getElementById('modern-message');
                        const honeypot = document.getElementById('modern-website_url');
                        const gotchaVal = honeypot ? honeypot.value.trim() : '';

                        if (!gotchaVal && (!nameInput.value.trim() || !businessInput.value.trim() || !emailInput.value.trim() || !phoneInput.value.trim())) {
                            feedback.className = 'p-4 rounded-xl text-xs font-semibold bg-rose-100 text-rose-900 border border-rose-200 block';
                            feedback.textContent = 'Please fill in all required fields (Name, Business, Email, and Phone).';
                            return;
                        }

                        submitBtn.disabled = true;
                        const originalText = submitBtn.innerHTML;
                        submitBtn.innerHTML = '<span>Sending Commission Brief...</span>';

                        try {
                            const res = await fetch('/api/contact', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({
                                    _gotcha: gotchaVal,
                                    name: nameInput.value.trim(),
                                    business: businessInput.value.trim(),
                                    email: emailInput.value.trim(),
                                    phone: phoneInput.value.trim(),
                                    budget: scopeInput ? scopeInput.value : 'professional',
                                    message: msgInput ? msgInput.value.trim() : ''
                                })
                            });

                            const data = await res.json();

                            if (res.ok && data.success) {
                                feedback.className = 'p-4 rounded-xl text-xs font-semibold bg-emerald-100 text-emerald-900 border border-emerald-200 block';
                                feedback.textContent = data.message || 'Brief received. We will review your project details and follow up directly.';
                                form.reset();
                            } else {
                                feedback.className = 'p-4 rounded-xl text-xs font-semibold bg-rose-100 text-rose-900 border border-rose-200 block';
                                feedback.textContent = data.message || data.error || 'Submission failed. Please call our direct studio line ${CONFIG.phone}.';
                            }
                        } catch (err) {
                            feedback.className = 'p-4 rounded-xl text-xs font-semibold bg-rose-100 text-rose-900 border border-rose-200 block';
                            feedback.textContent = 'Network communication error. Please message us via WhatsApp (${CONFIG.phone}).';
                        } finally {
                            submitBtn.disabled = false;
                            submitBtn.innerHTML = originalText;
                        }
                    });
                }
            };

            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', window.initModernInteractions);
            } else {
                window.initModernInteractions();
            }
        })();
    `;

    return {
        meta,
        headerContent,
        mainContent,
        footerContent,
        styles,
        script
    };
}

module.exports = {
    renderModernExperience
};
