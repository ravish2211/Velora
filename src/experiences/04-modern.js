// ============================================================================ //
// VELORA DIGITAL — 04 MODERN EXPERIENCE PRESENTATION RENDERER                  //
// Architecture V6: Interactive Spatial Website Exhibition                     //
// Zero-framework SSR · Strict ₹0 runtime libraries · WCAG 2.1 AA Compliant    //
// ============================================================================ //

const { CONFIG, SERVICES, INDUSTRIES, LOCATIONS, PORTFOLIO, FAQS } = require('../data');
const { escapeHTML, generateSchema } = require("../components");

/**
 * Modern Studio Minimalist Gallery Masthead
 */
function ModernHeader(currentPath) {
    const navLink = (hash, label, num) => {
        return `<a href="${hash}" class="modern-masthead-link px-3.5 py-1.5 min-h-[40px] flex items-center gap-1.5 text-xs font-semibold tracking-wider text-slate-700 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-colors">
            <span class="text-[10px] text-blue-600 font-bold">${num}</span>
            <span>${label}</span>
        </a>`;
    };

    const mobileLink = (hash, label, num) => {
        return `<a href="${hash}" class="modern-mobile-link flex items-center justify-between px-4 py-3 min-h-[44px] rounded-xl text-sm font-semibold tracking-wide text-slate-800 hover:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-colors">
            <span class="flex items-center gap-3">
                <span class="text-xs font-bold text-blue-600">${num}</span>
                <span>${label}</span>
            </span>
            <span class="text-xs text-slate-400">→</span>
        </a>`;
    };

    return `
    <header class="modern-header sticky top-0 z-50 w-full bg-[#FAF9F5]/90 backdrop-blur-md border-b border-slate-200/80 transition-colors duration-500" role="banner" aria-label="Velora Modern Gallery Navigation">
        <div class="w-full px-4 sm:px-6 lg:px-10">
            <div class="flex items-center justify-between h-14 sm:h-16">
                
                <!-- Studio Exhibition Mark -->
                <a href="/" class="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg p-1" aria-label="Velora Digital Home">
                    <div class="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-black text-xs shadow-sm transition-transform duration-200 group-hover:scale-105">
                        VD
                    </div>
                    <div class="flex flex-col">
                        <div class="flex items-center gap-1.5">
                            <span class="font-black text-sm tracking-tight text-slate-900 leading-none">VELORA</span>
                            <span class="px-1.5 py-0.5 rounded text-[9px] font-bold tracking-wider bg-blue-100 text-blue-800">MODERN V6</span>
                        </div>
                        <span class="text-[9px] font-bold uppercase tracking-widest text-slate-500">Spatial Exhibition</span>
                    </div>
                </a>

                <!-- Desktop Exhibition Beacons -->
                <nav class="hidden md:flex items-center gap-1 bg-white/90 border border-slate-200/90 rounded-full px-3 py-0.5 shadow-xs" aria-label="Exhibition Sections">
                    ${navLink('#exhibition-stage', 'Website Worlds', '01')}
                    ${navLink('#spatial-pricing', 'Typographic Tariff', '02')}
                    ${navLink('#spatial-intake', 'Studio Commission', '03')}
                </nav>

                <!-- Action CTA & Mobile Trigger -->
                <div class="flex items-center gap-2.5">
                    <a href="#spatial-intake" class="hidden sm:inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-full text-xs font-bold tracking-wider uppercase bg-slate-900 hover:bg-blue-600 text-white shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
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
        <div id="modern-mobile-drawer" class="hidden md:hidden fixed inset-x-4 top-16 z-50 p-5 rounded-2xl bg-white border border-slate-200 shadow-2xl transition-all" role="dialog" aria-modal="true" aria-label="Mobile Exhibition Index">
            <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-200">
                <span class="text-xs font-bold uppercase tracking-widest text-slate-500">Exhibition Index</span>
                <button type="button" id="modern-mobile-close-btn" class="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-slate-600 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600" aria-label="Close navigation menu">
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
                <span class="text-xs font-semibold text-slate-500">Velora Digital Studio</span>
                <a href="#spatial-intake" class="text-xs font-bold text-blue-600 hover:underline">Commission →</a>
            </div>
        </div>
    </header>`;
}

/**
 * Aurora Clinic Website World
 * Visual Grammar: Organic / Calm / Refined / Editorial / Flowing
 * Geometry: Fluid Asymmetric Curvature (rounded-[2.5rem]), Botanical SVG orbits, Parchment & Sage surfaces
 */
function renderAuroraWorld() {
    return `
    <div id="world-aurora" class="website-world active transition-all duration-700 w-full" data-world="aurora" aria-label="Aurora Clinic Signature Design Concept">
        <div class="relative bg-[#F8F5EE] text-[#1A2E23] rounded-2xl sm:rounded-[2.5rem] border border-[#D5DFD7] shadow-2xl overflow-hidden transition-all duration-500">

            <!-- 1. Aurora Clinic Masthead & Direct Appointment Trigger -->
            <div class="px-5 sm:px-10 py-4 sm:py-5 border-b border-[#D5DFD7] flex items-center justify-between bg-[#F8F5EE]/95 sticky top-0 z-20 backdrop-blur-md">
                <div class="flex items-center gap-2 sm:gap-3 shrink-0">
                    <span class="font-serif text-lg sm:text-2xl font-normal tracking-wide text-[#1A2E23]">AURORA</span>
                    <span class="text-[10px] uppercase tracking-widest text-[#2D5A46] font-semibold hidden sm:inline-block">· Clinic of Aesthetic Medicine</span>
                </div>
                <div class="flex items-center gap-2.5 sm:gap-4 lg:gap-6 text-xs text-[#456353] font-medium">
                    <a href="#aurora-philosophy-essay" class="hidden md:inline-block hover:text-[#1A2E23] transition-colors">Philosophy</a>
                    <a href="#aurora-directory" class="hidden sm:inline-block hover:text-[#1A2E23] transition-colors">Care Areas</a>
                    <a href="#aurora-consultation-ux" class="hidden lg:inline-block hover:text-[#1A2E23] transition-colors">Consultation Flow</a>
                    <a href="#aurora-intake-demo" id="aurora-nav-cta" class="tactile-control px-3.5 py-2 min-h-[44px] inline-flex items-center justify-center rounded-full text-xs font-semibold bg-[#2D5A46] text-[#F8F5EE] hover:bg-[#1B3B2B] transition-colors shadow-xs">
                        Sample Intake Flow
                    </a>
                    <span class="px-2.5 py-0.5 rounded-full text-[9px] uppercase tracking-wider font-semibold bg-[#2D5A46]/10 text-[#2D5A46] border border-[#2D5A46]/20">Concept</span>
                </div>
            </div>

            <!-- 2. Aurora Hero Stage: Organic Composition & Patient-Centered Statement -->
            <div id="aurora-philosophy" class="p-6 sm:p-10 lg:p-12 relative overflow-hidden">
                
                <!-- Curatorial Design Lens Overlay Layer -->
                <div class="design-lens-layer absolute inset-0 z-30 pointer-events-none opacity-0 transition-opacity duration-300">
                    <div class="absolute top-4 sm:top-6 right-4 sm:right-8 flex flex-col items-end gap-2 max-w-[280px] sm:max-w-xs text-right hidden sm:flex">
                        <div class="bg-[#1A2E23]/90 text-white text-[10px] sm:text-[11px] font-mono px-3 py-1.5 rounded-md backdrop-blur-sm shadow-md">
                            <span>LENS: BOTANICAL CLINICAL HARMONY</span>
                        </div>
                        <div class="border border-dashed border-[#2D5A46] p-1.5 sm:p-2 rounded-lg bg-[#F8F5EE]/95 backdrop-blur-sm text-[9px] sm:text-[10px] text-[#2D5A46] font-mono">
                            <span>[TYPOGRAPHIC HIERARCHY: High-Contrast Display Serif + Restrained Clinical Sans]</span>
                        </div>
                    </div>
                </div>

                <!-- Bespoke Facial Balance & Botanical Precision SVG Artwork -->
                <div id="aurora-botanical-art" class="aurora-hero-visual absolute top-0 right-0 w-full sm:w-7/12 h-full opacity-45 sm:opacity-75 pointer-events-none overflow-hidden transition-all duration-700 ease-out" aria-hidden="true">
                    <svg viewBox="0 0 600 600" class="w-full h-full object-cover">
                        <defs>
                            <linearGradient id="aurora-grad-v8" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stop-color="#2D5A46" stop-opacity="0.30"/>
                                <stop offset="50%" stop-color="#E4EDE6" stop-opacity="0.65"/>
                                <stop offset="100%" stop-color="#DCA896" stop-opacity="0.28"/>
                            </linearGradient>
                            <radialGradient id="aurora-node-glow" cx="50%" cy="50%" r="50%">
                                <stop offset="0%" stop-color="#C88A75" stop-opacity="0.6"/>
                                <stop offset="100%" stop-color="#C88A75" stop-opacity="0"/>
                            </radialGradient>
                        </defs>
                        <!-- Organic Symmetry & Balance Geometry -->
                        <g id="aurora-svg-group" class="transition-transform duration-700 ease-out">
                            <path d="M 360,70 C 490,100 550,220 520,360 C 490,490 340,540 220,500 C 100,460 70,320 110,190 C 150,70 250,40 360,70 Z" fill="url(#aurora-grad-v8)"/>
                            <path id="aurora-contour-line" d="M 400,140 Q 500,260 410,400 T 240,430" fill="none" stroke="#2D5A46" stroke-width="1.75" stroke-dasharray="5 5" class="transition-all duration-700"/>
                            <path d="M 330,110 Q 420,200 370,320 T 200,340" fill="none" stroke="#C88A75" stroke-width="1" stroke-opacity="0.5"/>
                            <!-- Facial Symmetry Reference Axis (Subtle, Clinical) -->
                            <line x1="300" y1="50" x2="300" y2="520" stroke="#2D5A46" stroke-width="0.75" stroke-dasharray="4 6" stroke-opacity="0.35"/>
                            <circle cx="410" cy="260" r="18" fill="url(#aurora-node-glow)"/>
                            <circle id="aurora-pulse-node" cx="410" cy="260" r="5" fill="#C88A75" class="transition-all duration-500"/>
                            <circle cx="240" cy="430" r="4.5" fill="#2D5A46"/>
                            <circle cx="360" cy="120" r="3.5" fill="#2D5A46" opacity="0.6"/>
                        </g>
                    </svg>
                </div>

                <!-- Hero Content Structure -->
                <div class="relative z-10 max-w-2xl">
                    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E4EDE6] text-[#2D5A46] text-[10px] font-semibold tracking-wider uppercase mb-4 sm:mb-5 border border-[#C8DACF]">
                        <span class="w-1.5 h-1.5 rounded-full bg-[#2D5A46] animate-pulse"></span>
                        <span>Signature Website Concept · Sample Care Content</span>
                    </div>

                    <h3 class="font-serif text-3xl sm:text-5xl font-light tracking-tight text-[#1A2E23] leading-[1.12] max-w-xl mb-4 sm:mb-6">
                        Calm, Considered Digital Experiences for Aesthetic &amp; Restorative Practices.
                    </h3>

                    <p class="text-xs sm:text-base text-[#456353] font-normal leading-relaxed max-w-lg mb-6 sm:mb-8">
                        A Velora signature website concept demonstrating how aesthetic practices build patient confidence through editorial clarity, anatomical restraint, and transparent treatment guidance.
                    </p>

                    <!-- Dual Action CTAs -->
                    <div class="flex flex-wrap items-center gap-3 sm:gap-4 mb-6">
                        <a href="#aurora-philosophy-essay" id="aurora-primary-cta" class="tactile-control px-6 py-3 rounded-full bg-[#2D5A46] text-[#F8F5EE] text-xs font-semibold tracking-wider hover:bg-[#1B3B2B] transition-colors shadow-sm flex items-center gap-2">
                            <span>Explore Care Philosophy</span>
                            <span>↓</span>
                        </a>
                        <a href="mailto:ravishnoob123@gmail.com?subject=Velora%20Digital%20Healthcare%20Web%20Design%20Enquiry&body=Hello%20Velora%20Digital%2C%20I%20would%20like%20to%20discuss%20a%20healthcare%20or%20clinic%20website%20project." class="tactile-control px-5 py-3 rounded-full bg-white border border-[#D5DFD7] text-[#2D5A46] text-xs font-semibold tracking-wider hover:bg-[#E4EDE6] transition-colors flex items-center gap-2">
                            <span>Discuss Clinic Web Design</span>
                            <span>→</span>
                        </a>
                    </div>

                    <!-- Trust Strip (Concept-Focused) -->
                    <div class="flex items-center gap-4 sm:gap-6 pt-2 border-t border-[#D5DFD7]/80 text-[10px] sm:text-[11px] text-[#456353]">
                        <div class="flex items-center gap-1.5">
                            <span class="text-[#2D5A46]">✓</span>
                            <span>Restrained Editorial Rhythm</span>
                        </div>
                        <div class="flex items-center gap-1.5">
                            <span class="text-[#2D5A46]">✓</span>
                            <span>Transparent Information Flow</span>
                        </div>
                        <div class="hidden sm:flex items-center gap-1.5">
                            <span class="text-[#2D5A46]">✓</span>
                            <span>Zero Cluttered Timers</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 3. Care Philosophy Editorial Essay & Central Pullquote -->
            <div id="aurora-philosophy-essay" class="aurora-editorial-philosophy px-6 sm:px-10 py-10 bg-[#F8F5EE] border-t border-[#D5DFD7]">
                <div class="max-w-4xl mx-auto">
                    <span class="text-[10px] font-bold uppercase tracking-widest text-[#2D5A46] block mb-2">Editorial Care Philosophy</span>
                    <h4 class="font-serif text-2xl sm:text-3xl font-light text-[#1A2E23] leading-tight mb-6">
                        The Philosophy of Restraint in Aesthetic Medicine.
                    </h4>

                    <!-- Pullquote -->
                    <blockquote class="my-6 p-6 rounded-2xl bg-white border-l-4 border-[#2D5A46] shadow-xs">
                        <p class="font-serif italic text-base sm:text-xl text-[#1A2E23] leading-relaxed">
                            &ldquo;Aesthetic medicine websites should be conservative, patient, and anatomically grounded. We believe in presenting natural character over dramatic claims.&rdquo;
                        </p>
                        <cite class="block text-[11px] font-mono text-[#2D5A46] mt-3 not-italic uppercase tracking-wider">
                            — Editorial Design Principle · Velora Digital
                        </cite>
                    </blockquote>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-[#456353] leading-relaxed pt-2">
                        <p>
                            Digital communication for healthcare and aesthetic practices requires an unhurried, evidence-informed tone. Rather than accelerating conversions through aggressive promotional timers or dramatic before-and-after promises, a high-trust digital presence honors patient autonomy and realistic expectations.
                        </p>
                        <p>
                            By structuring clinical services around clear anatomical principles, transparent treatment intervals, and thoughtful home-care guidance, medical practitioners foster genuine alignment before a prospective patient ever schedules their first consultation.
                        </p>
                    </div>
                </div>
            </div>

            <!-- 4. Interactive Care Directory (Expandable Accordion) -->
            <div id="aurora-directory" class="aurora-care-accordion px-6 sm:px-10 py-8 bg-[#E4EDE6]/50 border-t border-[#D5DFD7] relative z-10">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                    <div>
                        <span class="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-[#2D5A46] block">SAMPLE CARE CONTENT · CONCEPTUAL INFORMATION ARCHITECTURE</span>
                        <h4 class="font-serif text-lg sm:text-xl font-normal text-[#1A2E23]">How an Aesthetic Clinic Website Organizes Care Guidance</h4>
                    </div>
                    <span class="text-[10px] font-mono text-[#2D5A46] bg-[#2D5A46]/10 px-2.5 py-1 rounded-full border border-[#2D5A46]/20 self-start sm:self-auto">
                        [INTERACTIVE ACCORDION DIRECTORY]
                    </span>
                </div>

                <!-- Accordion Items -->
                <div class="space-y-3" role="region" aria-label="Conceptual Care Directory">

                    <!-- Accordion Item 1: Facial Care -->
                    <div class="aurora-accordion-item rounded-xl bg-white border border-[#D5DFD7] overflow-hidden transition-all duration-300 shadow-xs" data-category="facial">
                        <button type="button" class="aurora-accordion-btn tactile-control w-full p-4 sm:p-5 flex items-center justify-between text-left transition-colors hover:bg-[#F8F5EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A46]" aria-expanded="true" aria-controls="aurora-content-facial">
                            <div>
                                <span class="text-[9px] font-bold uppercase tracking-wider text-[#2D5A46] block mb-0.5">Category 01</span>
                                <span class="font-serif text-base sm:text-lg text-[#1A2E23] font-normal block">Facial Care</span>
                                <span class="text-[11px] text-[#456353] block mt-0.5">Facial Anatomy &amp; Structural Proportion Overviews</span>
                            </div>
                            <span class="aurora-chevron text-xs font-mono text-[#2D5A46] transition-transform duration-300 transform rotate-180">▲</span>
                        </button>
                        <div id="aurora-content-facial" class="aurora-accordion-content px-4 sm:px-5 pb-5 pt-1 border-t border-[#E4EDE6] text-xs text-[#456353] leading-relaxed">
                            <p class="mb-3">
                                <strong class="text-[#1A2E23]">Sample Information Architecture:</strong> This category illustrates how a healthcare platform educates prospective patients on facial balance, soft-tissue volume distribution, and natural expression dynamics.
                            </p>
                            <div class="p-3 rounded-lg bg-[#F8F5EE] border border-[#D5DFD7] text-[11px] text-[#2D5A46] flex flex-wrap items-center gap-3">
                                <span>· Anatomical landmark overviews</span>
                                <span>· Profile contour guidance</span>
                                <span>· Natural character preservation</span>
                            </div>
                        </div>
                    </div>

                    <!-- Accordion Item 2: Skin Health -->
                    <div class="aurora-accordion-item rounded-xl bg-white border border-[#D5DFD7] overflow-hidden transition-all duration-300 shadow-xs" data-category="skin">
                        <button type="button" class="aurora-accordion-btn tactile-control w-full p-4 sm:p-5 flex items-center justify-between text-left transition-colors hover:bg-[#F8F5EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A46]" aria-expanded="false" aria-controls="aurora-content-skin">
                            <div>
                                <span class="text-[9px] font-bold uppercase tracking-wider text-[#C88A75] block mb-0.5">Category 02</span>
                                <span class="font-serif text-base sm:text-lg text-[#1A2E23] font-normal block">Skin Health</span>
                                <span class="text-[11px] text-[#456353] block mt-0.5">Barrier Conditioning &amp; Environmental Defense</span>
                            </div>
                            <span class="aurora-chevron text-xs font-mono text-[#2D5A46] transition-transform duration-300">▼</span>
                        </button>
                        <div id="aurora-content-skin" class="aurora-accordion-content hidden px-4 sm:px-5 pb-5 pt-1 border-t border-[#E4EDE6] text-xs text-[#456353] leading-relaxed">
                            <p class="mb-3">
                                <strong class="text-[#1A2E23]">Sample Information Architecture:</strong> Demonstrates the digital presentation of epidermal health, skin barrier conditioning, and evidence-informed routines.
                            </p>
                            <div class="p-3 rounded-lg bg-[#F8F5EE] border border-[#D5DFD7] text-[11px] text-[#2D5A46] flex flex-wrap items-center gap-3">
                                <span>· Barrier resilience education</span>
                                <span>· Photoprotective defense principles</span>
                                <span>· Gentle formulation guidance</span>
                            </div>
                        </div>
                    </div>

                    <!-- Accordion Item 3: Long-Term Care -->
                    <div class="aurora-accordion-item rounded-xl bg-white border border-[#D5DFD7] overflow-hidden transition-all duration-300 shadow-xs" data-category="longterm">
                        <button type="button" class="aurora-accordion-btn tactile-control w-full p-4 sm:p-5 flex items-center justify-between text-left transition-colors hover:bg-[#F8F5EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A46]" aria-expanded="false" aria-controls="aurora-content-longterm">
                            <div>
                                <span class="text-[9px] font-bold uppercase tracking-wider text-[#2D5A46] block mb-0.5">Category 03</span>
                                <span class="font-serif text-base sm:text-lg text-[#1A2E23] font-normal block">Long-Term Care</span>
                                <span class="text-[11px] text-[#456353] block mt-0.5">Maintenance Cadences &amp; Home-Care Regimens</span>
                            </div>
                            <span class="aurora-chevron text-xs font-mono text-[#2D5A46] transition-transform duration-300">▼</span>
                        </button>
                        <div id="aurora-content-longterm" class="aurora-accordion-content hidden px-4 sm:px-5 pb-5 pt-1 border-t border-[#E4EDE6] text-xs text-[#456353] leading-relaxed">
                            <p class="mb-3">
                                <strong class="text-[#1A2E23]">Sample Information Architecture:</strong> Showcases how a clinic presents phased treatment intervals, seasonal regimen adaptations, and proactive maintenance cadences.
                            </p>
                            <div class="p-3 rounded-lg bg-[#F8F5EE] border border-[#D5DFD7] text-[11px] text-[#2D5A46] flex flex-wrap items-center gap-3">
                                <span>· Longitudinal review milestones</span>
                                <span>· Home-care regimen instructions</span>
                                <span>· Clear continuity guidelines</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            <!-- 5. Sample Consultation UX (Numbered Stepped Protocol) -->
            <div id="aurora-consultation-ux" class="aurora-consultation-ux px-6 sm:px-10 py-8 border-t border-[#D5DFD7] bg-[#F8F5EE]">
                <div class="flex items-center justify-between mb-6 pb-2 border-b border-[#D5DFD7]">
                    <span class="text-[10px] font-bold uppercase tracking-widest text-[#456353]">CONCEPT INTERACTION · PATIENT INFORMATION FLOW</span>
                    <span class="text-[11px] text-[#2D5A46] font-medium">3-Stage Information Architecture</span>
                </div>

                <div class="space-y-4 max-w-3xl">
                    <div class="p-4 sm:p-5 rounded-xl bg-white border border-[#D5DFD7] shadow-xs flex items-start gap-4">
                        <span class="text-xs font-mono font-bold text-[#2D5A46] bg-[#E4EDE6] px-2.5 py-1 rounded">01</span>
                        <div>
                            <h5 class="font-serif text-base font-normal text-[#1A2E23] mb-1">Initial Consultation Structure</h5>
                            <p class="text-xs text-[#456353] leading-relaxed">Explaining how clinics introduce health review expectations, personal history exploration, and patient objectives clearly on digital channels.</p>
                        </div>
                    </div>
                    <div class="p-4 sm:p-5 rounded-xl bg-white border border-[#D5DFD7] shadow-xs flex items-start gap-4">
                        <span class="text-xs font-mono font-bold text-[#C88A75] bg-[#C88A75]/10 px-2.5 py-1 rounded">02</span>
                        <div>
                            <h5 class="font-serif text-base font-normal text-[#1A2E23] mb-1">Treatment Planning Overview</h5>
                            <p class="text-xs text-[#456353] leading-relaxed">Demonstrating clear digital presentation of personalized treatment interval guidelines and transparent procedural parameters.</p>
                        </div>
                    </div>
                    <div class="p-4 sm:p-5 rounded-xl bg-white border border-[#D5DFD7] shadow-xs flex items-start gap-4">
                        <span class="text-xs font-mono font-bold text-[#2D5A46] bg-[#E4EDE6] px-2.5 py-1 rounded">03</span>
                        <div>
                            <h5 class="font-serif text-base font-normal text-[#1A2E23] mb-1">Care Continuity Guidance</h5>
                            <p class="text-xs text-[#456353] leading-relaxed">Demonstrating transparent post-care recommendations, seasonal skin reviews, and home routine instructions.</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 6. Consultation Intake UX Demo (Concept Interaction) -->
            <div id="aurora-intake-demo" class="aurora-intake-ux-demo px-6 sm:px-10 py-8 border-t border-[#D5DFD7] bg-[#E4EDE6]/40">
                <div class="max-w-2xl">
                    <span class="text-[9px] uppercase tracking-widest text-[#2D5A46] font-bold block mb-1">CONCEPT INTERACTION · NOT A CLINIC INTAKE</span>
                    <h5 class="font-serif text-xl sm:text-2xl font-light text-[#1A2E23] mb-2">Sample Consultation Intake UX</h5>
                    <p class="text-xs text-[#456353] mb-5">
                        Test this interactive prototype to explore how clean form controls and transparent field styling enhance patient intake clarity.
                    </p>

                    <div class="bg-white p-5 sm:p-6 rounded-2xl border border-[#D5DFD7] space-y-4 shadow-xs">
                        <div>
                            <label class="text-[11px] font-bold text-[#1A2E23] uppercase tracking-wider block mb-2">1. Select Focus Interest</label>
                            <div class="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Sample Focus Interest">
                                <button type="button" class="aurora-concern-btn active tactile-control p-2.5 min-h-[44px] flex items-center justify-center rounded-lg text-xs font-semibold text-center bg-[#2D5A46] text-white transition-colors" data-value="Facial Care">Facial Care</button>
                                <button type="button" class="aurora-concern-btn tactile-control p-2.5 min-h-[44px] flex items-center justify-center rounded-lg text-xs font-semibold text-center bg-[#F8F5EE] text-[#1A2E23] border border-[#D5DFD7] hover:bg-[#E4EDE6] transition-colors" data-value="Skin Health">Skin Health</button>
                                <button type="button" class="aurora-concern-btn tactile-control p-2.5 min-h-[44px] flex items-center justify-center rounded-lg text-xs font-semibold text-center bg-[#F8F5EE] text-[#1A2E23] border border-[#D5DFD7] hover:bg-[#E4EDE6] transition-colors" data-value="Long-Term Care">Long-Term Care</button>
                            </div>
                        </div>

                        <div>
                            <label class="text-[11px] font-bold text-[#1A2E23] uppercase tracking-wider block mb-2">2. Preferred Consultation Window</label>
                            <div class="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Sample Time Window">
                                <button type="button" class="aurora-window-btn active tactile-control p-2.5 min-h-[44px] flex items-center justify-center rounded-lg text-xs font-semibold text-center bg-[#2D5A46] text-white transition-colors" data-value="Morning">Morning</button>
                                <button type="button" class="aurora-window-btn tactile-control p-2.5 min-h-[44px] flex items-center justify-center rounded-lg text-xs font-semibold text-center bg-[#F8F5EE] text-[#1A2E23] border border-[#D5DFD7] hover:bg-[#E4EDE6] transition-colors" data-value="Afternoon">Afternoon</button>
                            </div>
                        </div>

                        <div class="pt-2 flex items-center justify-between border-t border-[#E4EDE6]">
                            <span id="aurora-demo-status" class="text-[11px] font-mono text-[#2D5A46]">
                                [SAMPLE SELECTION: Facial Care · Morning]
                            </span>
                            <button type="button" id="aurora-test-intake-btn" class="tactile-control px-4 py-2 rounded-full bg-[#1A2E23] text-white text-xs font-semibold hover:bg-[#2D5A46] transition-colors">
                                Test Sample Intake Flow
                            </button>
                        </div>

                        <div id="aurora-demo-feedback" class="hidden p-3 rounded-xl bg-[#E4EDE6] text-xs text-[#2D5A46] font-medium border border-[#C8DACF]">
                            In a live client deployment, this interface would connect to the clinic&#39;s configured enquiry or booking workflow.
                        </div>
                    </div>
                </div>
            </div>

            <!-- 7. Calming High-Trust Consultation Conversion Section -->
            <div id="aurora-commission-section" class="px-6 sm:px-10 py-8 bg-[#1A2E23] text-[#F8F5EE] flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                    <span class="text-[9px] uppercase tracking-widest text-[#A3C4B2] font-semibold block mb-1">Velora Signature Design Concept</span>
                    <h5 class="font-serif text-xl sm:text-2xl font-light text-white mb-1">Commission a Healthcare Web Platform</h5>
                    <p class="text-xs text-[#E4EDE6] opacity-80 max-w-lg">
                        Aurora Clinic is a Velora Digital Signature Design Concept created to demonstrate modern, high-trust digital presence for medical and aesthetic practices. To discuss a healthcare web platform for your clinic, contact our studio.
                    </p>
                    <div class="flex flex-wrap items-center gap-4 mt-3 text-[10px] text-[#A3C4B2]">
                        <span>✓ Bespoke Healthcare Design</span>
                        <span>✓ Patient Trust Architecture</span>
                        <span>✓ Direct Studio Consultation</span>
                    </div>
                </div>
                <div class="flex flex-col sm:flex-row items-center gap-3 shrink-0">
                    <a href="mailto:ravishnoob123@gmail.com?subject=Velora%20Digital%20Healthcare%20Web%20Design%20Enquiry&body=Hello%20Velora%20Digital%2C%20I%20would%20like%20to%20discuss%20a%20healthcare%20or%20clinic%20website%20project." class="tactile-control px-6 py-3 rounded-full bg-[#E4EDE6] text-[#1A2E23] text-xs font-semibold hover:bg-white transition-colors shadow-sm text-center">
                        Discuss Clinic Web Design →
                    </a>
                    <a href="tel:+917303733735" class="tactile-control px-4 py-3 rounded-full border border-[#456353] text-[#E4EDE6] text-xs font-medium hover:bg-[#2D5A46] transition-colors text-center" title="Velora Digital Studio Phone">
                        +91 73037 33735
                    </a>
                </div>
            </div>

            <!-- 8. Aurora Colophon Bar -->
            <div class="px-5 sm:px-10 py-3 bg-[#E4EDE6] border-t border-[#D5DFD7] flex items-center justify-between text-[10px] sm:text-[11px] text-[#456353]">
                <span>Aurora Clinic · Signature Design Concept by Velora Digital · Healthcare Digital Atelier</span>
                <span class="font-serif italic text-xs text-[#2D5A46]">Velora Digital Showcase</span>
            </div>
        </div>
    </div>`;
}

function renderAaravWorld() {
    return `
    <div id="world-aarav" class="website-world hidden transition-all duration-700 w-full" data-world="aarav" aria-label="Aarav Properties Signature Design Concept">
        <div class="relative bg-[#0A1320] text-[#ECE7DF] rounded-none border-2 border-[#1E3048] shadow-2xl overflow-hidden transition-all duration-500">

            <!-- Architectural Linework Background Grid (SVG) -->
            <div id="aarav-grid-bg" class="absolute inset-0 opacity-20 pointer-events-none transition-all duration-700 ease-out" aria-hidden="true">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="aarav-grid-v8" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#D4A853" stroke-width="0.75" stroke-opacity="0.35"/>
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#aarav-grid-v8)"/>
                </svg>
            </div>

            <!-- 1. Aarav Masthead: Monolith Axis & Datum Marker -->
            <div class="px-5 sm:px-10 py-4 sm:py-5 border-b border-[#1E3048] flex items-center justify-between bg-[#0A1320]/95 relative z-10 sticky top-0 backdrop-blur-md">
                <div class="flex items-center gap-2 sm:gap-3">
                    <span class="font-mono text-xs text-[#D4A853] font-bold tracking-widest">+</span>
                    <span class="font-sans font-black text-base sm:text-xl tracking-wider text-white">AARAV PROPERTIES</span>
                    <span class="text-[10px] font-mono uppercase tracking-widest text-[#8EADC4] hidden sm:inline-block">· RESIDENTIAL ADVISORY</span>
                </div>
                <div class="flex items-center gap-3 sm:gap-6 text-xs text-[#8EADC4] font-mono">
                    <a href="#aarav-typologies" class="hidden md:inline-block hover:text-white transition-colors cursor-pointer">[01] Typologies</a>
                    <a href="#aarav-framework" class="hidden sm:inline-block hover:text-white transition-colors cursor-pointer">[02] Advisory Framework</a>
                    <a href="#aarav-dossier-viewer" class="hidden lg:inline-block hover:text-white transition-colors cursor-pointer">[03] Spatial Dossier</a>
                    <span class="px-2 py-0.5 text-[9px] uppercase tracking-wider font-bold bg-[#D4A853]/20 text-[#D4A853] border border-[#D4A853]/40">
                        [DATUM: SPATIAL STUDY · CONCEPT]
                    </span>
                </div>
            </div>

            <!-- 2. Aarav Hero Stage: Monumental Statement & Axonometric Elevation -->
            <div class="p-6 sm:p-10 lg:p-12 relative z-10">
                
                <!-- Curatorial Design Lens Overlay Layer -->
                <div class="design-lens-layer absolute inset-0 z-30 pointer-events-none opacity-0 transition-opacity duration-300">
                    <div class="absolute top-4 sm:top-6 right-4 sm:right-8 flex flex-col items-end gap-2 max-w-[280px] sm:max-w-xs text-right hidden sm:flex">
                        <div class="bg-[#D4A853] text-slate-950 text-[10px] sm:text-[11px] font-mono px-3 py-1.5 font-bold shadow-md">
                            <span>LENS: MONUMENTAL ARCHITECTURAL GRID</span>
                        </div>
                        <div class="border border-dashed border-[#D4A853] p-1.5 sm:p-2 bg-[#0A1320]/95 text-[9px] sm:text-[10px] text-[#D4A853] font-mono">
                            <span>[STRUCTURAL RATIO: Strict Modular Axes with Monospaced Coordinates]</span>
                        </div>
                    </div>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    
                    <!-- Left: Monumental Typography & Overview -->
                    <div class="lg:col-span-7">
                        <div class="inline-flex items-center gap-2 px-3 py-1 bg-[#142236] text-[#D4A853] text-[9px] sm:text-[10px] font-mono tracking-widest uppercase mb-4 sm:mb-5 border-l-2 border-[#D4A853]">
                            <span>SIGNATURE WEBSITE CONCEPT · ARCHITECTURAL STUDY</span>
                        </div>

                        <h3 class="font-sans text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight mb-4 sm:mb-6">
                            MONUMENTAL RESIDENCES. ARCHITECTURAL RIGOR.
                        </h3>

                        <p class="text-xs sm:text-base text-[#8EADC4] font-normal leading-relaxed max-w-lg mb-6 sm:mb-8 font-mono">
                            A Velora signature website concept demonstrating high-value property marketing through spatial planning, volumetric elevations, and frictionless private broker lead routing.
                        </p>

                        <!-- Action Controls -->
                        <div class="flex flex-wrap items-center gap-3 sm:gap-4 mb-6">
                            <a href="#aarav-typologies" id="aarav-primary-cta" class="tactile-control px-6 py-3 rounded-none bg-[#D4A853] text-slate-950 text-xs font-bold font-mono tracking-wider hover:bg-white transition-colors inline-flex items-center gap-2 shadow-sm">
                                <span>EXPLORE RESIDENTIAL TYPOLOGIES</span>
                                <span>↓</span>
                            </a>
                            <a href="https://wa.me/917303733735?text=Hello%20Velora%20Digital%2C%20I%20would%20like%20to%20discuss%20a%20real%20estate%20web%20platform%20concept." target="_blank" rel="noopener noreferrer" class="tactile-control px-5 py-3 rounded-none bg-[#142236] border border-[#223854] text-[#ECE7DF] text-xs font-bold font-mono tracking-wider hover:bg-[#1E3048] transition-colors flex items-center gap-2">
                                <span>DISCUSS REAL ESTATE PLATFORM</span>
                                <span>→</span>
                            </a>
                        </div>

                        <!-- Trust Concept Strip -->
                        <div class="flex items-center gap-4 sm:gap-6 pt-2 border-t border-[#1E3048] text-[10px] sm:text-[11px] font-mono text-[#8EADC4]">
                            <span>[SPATIAL VOLUME ANALYSIS]</span>
                            <span>[SOLAR ORIENTATION STUDIES]</span>
                            <span class="hidden sm:inline">[DIRECT INQUIRY ROUTING]</span>
                        </div>
                    </div>

                    <!-- Right: Large Bespoke Axonometric Structural Massing Composition (SVG) -->
                    <div class="lg:col-span-5 bg-[#142236] p-4 sm:p-6 border border-[#223854] relative overflow-hidden">
                        <div class="flex items-center justify-between text-[10px] font-mono text-[#8EADC4] mb-3 pb-2 border-b border-[#223854]">
                            <span>AXONOMETRIC STRUCTURAL ELEVATION</span>
                            <span id="aarav-fig-label" class="text-[#D4A853] transition-colors duration-300 font-bold">[TYPOLOGY 01 // VOLUMETRIC MASSING]</span>
                        </div>
                        <div class="h-48 sm:h-60 flex items-center justify-center">
                            <svg viewBox="0 0 280 220" class="w-full h-full max-h-56">
                                <g transform="translate(140, 110)">
                                    <g id="aarav-elevation-poly" class="transition-transform duration-700 ease-out">
                                        <!-- Top Roof Plane -->
                                        <polygon points="0,-65 65,-26 0,12 -65,-26" fill="#1E3048" stroke="#D4A853" stroke-width="1.75"/>
                                        <circle cx="0" cy="-65" r="3.5" fill="#D4A853"/>
                                        <circle cx="65" cy="-26" r="3.5" fill="#ECE7DF"/>
                                        <circle cx="-65" cy="-26" r="3.5" fill="#ECE7DF"/>
                                        <circle cx="0" cy="12" r="3.5" fill="#D4A853"/>
                                    </g>
                                    <!-- Left Facade Mass -->
                                    <polygon points="-65,-26 0,12 0,65 -65,26" fill="#0A1320" stroke="#223854" stroke-width="1.25"/>
                                    <!-- Right Facade Mass -->
                                    <polygon points="0,12 65,-26 65,26 0,65" fill="#142236" stroke="#223854" stroke-width="1.25"/>
                                    <!-- Architectural Dimension Guides -->
                                    <line x1="-65" y1="-5" x2="0" y2="33" stroke="#D4A853" stroke-width="0.75" stroke-dasharray="3 3"/>
                                    <line x1="0" y1="33" x2="65" y2="-5" stroke="#D4A853" stroke-width="0.75" stroke-dasharray="3 3"/>
                                    <line x1="-65" y1="12" x2="0" y2="50" stroke="#D4A853" stroke-width="0.75"/>
                                    <line x1="0" y1="50" x2="65" y2="12" stroke="#D4A853" stroke-width="0.75"/>
                                    <!-- Coordinate Callout -->
                                    <text x="70" y="-20" fill="#8EADC4" font-size="7" font-family="monospace">PRIMARY DATUM</text>
                                    <text x="-120" y="30" fill="#D4A853" font-size="7" font-family="monospace">SPATIAL AXIS</text>
                                </g>
                            </svg>
                        </div>
                        <div class="flex items-center justify-between text-[9px] font-mono text-[#8EADC4] mt-2 pt-2 border-t border-[#223854]">
                            <span>SPATIAL STUDY: RESIDENTIAL MASSING</span>
                            <span class="text-[#D4A853]">MODULAR PERSPECTIVE VIEW</span>
                        </div>
                    </div>

                </div>
            </div>

            <!-- 3. Curated Typologies Showcase: Split Master-Detail -->
            <div id="aarav-typologies" class="aarav-typology-master-detail px-6 sm:px-10 py-8 border-t border-[#1E3048] bg-[#0E1A2C] font-mono relative z-10">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pb-2 border-b border-[#1E3048]">
                    <div>
                        <span class="text-[9px] uppercase tracking-widest text-[#D4A853] block">ILLUSTRATIVE RESIDENTIAL TYPOLOGY · ARCHITECTURAL STUDY</span>
                        <h4 class="font-sans text-base sm:text-lg font-bold text-white uppercase tracking-wider">Curated Spatial Typology Elevation</h4>
                    </div>
                    <span class="text-[10px] text-[#8EADC4] self-start sm:self-auto">[MASTER-DETAIL STUDY INTERACTION]</span>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

                    <!-- Left: Master Selector (3 Typologies) -->
                    <div class="lg:col-span-5 space-y-3" role="tablist" aria-label="Curated Residential Typologies">
                        <button type="button" id="aarav-type-btn-1" class="aarav-typology-tab active tactile-control w-full p-4 bg-[#142236] border-2 border-[#D4A853] text-left transition-all duration-300 shadow-xs" data-typology="enclave">
                            <span class="text-[9px] text-[#D4A853] block font-bold mb-0.5">TYPOLOGY 01</span>
                            <span class="font-sans text-sm font-bold text-white uppercase block">The Monolith Enclaves</span>
                            <p class="text-xs text-[#8EADC4] leading-relaxed font-sans mt-1">Masonry massing, central light courtyards, and monolithic exterior architectural geometry.</p>
                        </button>
                        <button type="button" id="aarav-type-btn-2" class="aarav-typology-tab tactile-control w-full p-4 bg-[#142236]/60 hover:bg-[#142236] border border-[#223854] text-left transition-all duration-300" data-typology="terrace">
                            <span class="text-[9px] text-[#8EADC4] block font-bold mb-0.5">TYPOLOGY 02</span>
                            <span class="font-sans text-sm font-bold text-white uppercase block">The Elevated Terraces</span>
                            <p class="text-xs text-[#8EADC4] leading-relaxed font-sans mt-1">Dual-aspect sheltered loggias, floor-to-ceiling thermal glazing, and expansive panoramic sightlines.</p>
                        </button>
                        <button type="button" id="aarav-type-btn-3" class="aarav-typology-tab tactile-control w-full p-4 bg-[#142236]/60 hover:bg-[#142236] border border-[#223854] text-left transition-all duration-300" data-typology="grounds">
                            <span class="text-[9px] text-[#8EADC4] block font-bold mb-0.5">TYPOLOGY 03</span>
                            <span class="font-sans text-sm font-bold text-white uppercase block">The Perimeter Grounds</span>
                            <p class="text-xs text-[#8EADC4] leading-relaxed font-sans mt-1">Landscaped privacy buffers, acoustic shielding, and dedicated private resident access.</p>
                        </button>
                    </div>

                    <!-- Right: Detail Specification & Study Card -->
                    <div id="aarav-typology-spec" class="lg:col-span-7 bg-[#142236] p-5 sm:p-6 border border-[#223854] font-mono">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 mb-3 border-b border-[#223854]">
                            <span class="text-xs text-[#D4A853] font-bold">TYPOLOGY SPECIFICATION: THE MONOLITH ENCLAVES</span>
                            <span class="text-[10px] text-[#8EADC4]">STUDY: ENVELOPE DENSITY</span>
                        </div>
                        <p class="text-xs text-[#ECE7DF] leading-relaxed font-sans mb-4">
                            The spatial composition balances substantial masonry massing with open internal light courts. Central atrium voids draw ambient morning illumination deep into primary entertainment salons while passive shading reduces diurnal heat build-up.
                        </p>
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-[#223854] text-[10px] text-[#8EADC4]">
                            <div class="p-2.5 bg-[#0A1320] border border-[#223854]">
                                <span class="text-[#D4A853] block font-bold mb-0.5">CORE LIGHTING</span>
                                <span>Triple-height central atrium</span>
                            </div>
                            <div class="p-2.5 bg-[#0A1320] border border-[#223854]">
                                <span class="text-[#D4A853] block font-bold mb-0.5">ACOUSTICS</span>
                                <span>Cavity acoustic attenuation</span>
                            </div>
                            <div class="p-2.5 bg-[#0A1320] border border-[#223854]">
                                <span class="text-[#D4A853] block font-bold mb-0.5">INGRESS</span>
                                <span>Subterranean private parking</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            <!-- 4. The Advisory Framework: 4-Phase Discovery Strip -->
            <div id="aarav-framework" class="aarav-advisory-framework px-6 sm:px-10 py-10 bg-[#0A1320] border-t border-[#1E3048] font-mono">
                <div class="flex items-center justify-between mb-6 pb-2 border-b border-[#1E3048]">
                    <span class="text-[10px] uppercase tracking-widest text-[#D4A853]">EXAMPLE ADVISORY FRAMEWORK · CONCEPTUAL METHODOLOGY</span>
                    <span class="text-[10px] text-[#8EADC4]">Four-Stage Discovery Process</span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div class="p-4 bg-[#142236] border border-[#223854]">
                        <span class="text-[10px] text-[#D4A853] block font-bold mb-1">PHASE 01</span>
                        <h6 class="text-xs font-bold text-white uppercase mb-2 font-sans">Spatial &amp; Programmatic Brief</h6>
                        <p class="text-[11px] text-[#8EADC4] leading-relaxed font-sans">Establishing spatial footprint requirements, light orientation preferences, and volumetric parameters.</p>
                    </div>
                    <div class="p-4 bg-[#142236] border border-[#223854]">
                        <span class="text-[10px] text-[#D4A853] block font-bold mb-1">PHASE 02</span>
                        <h6 class="text-xs font-bold text-white uppercase mb-2 font-sans">Architectural Site Evaluation</h6>
                        <p class="text-[11px] text-[#8EADC4] leading-relaxed font-sans">Terrain inspection, daylight validation, view corridor analysis, and perimeter noise assessment.</p>
                    </div>
                    <div class="p-4 bg-[#142236] border border-[#223854]">
                        <span class="text-[10px] text-[#D4A853] block font-bold mb-1">PHASE 03</span>
                        <h6 class="text-xs font-bold text-white uppercase mb-2 font-sans">Structural Specification Audit</h6>
                        <p class="text-[11px] text-[#8EADC4] leading-relaxed font-sans">Material durability review, thermal performance analysis, and mechanical engineering audit.</p>
                    </div>
                    <div class="p-4 bg-[#142236] border border-[#223854]">
                        <span class="text-[10px] text-[#D4A853] block font-bold mb-1">PHASE 04</span>
                        <h6 class="text-xs font-bold text-white uppercase mb-2 font-sans">Curated Portfolio Presentation</h6>
                        <p class="text-[11px] text-[#8EADC4] leading-relaxed font-sans">Developing bespoke digital presentation assets and interactive dossiers for high-value properties.</p>
                    </div>
                </div>
            </div>

            <!-- 5. Interactive Spatial Dossier Viewer: Multi-Sheet Blueprint Inspector -->
            <div id="aarav-dossier-viewer" class="aarav-dossier-viewer px-6 sm:px-10 py-8 bg-[#0E1A2C] border-t border-[#1E3048] font-mono">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                    <div>
                        <span class="text-[9px] uppercase tracking-widest text-[#D4A853] block">CONCEPTUAL PROPERTY PRESENTATION · SPATIAL DOSSIER</span>
                        <h4 class="font-sans text-base sm:text-lg font-bold text-white uppercase tracking-wider">Interactive Spatial Dossier Inspector</h4>
                    </div>
                    <span class="text-[10px] text-[#8EADC4] self-start sm:self-auto">[SELECT SHEET TO INSPECT RATIONALE]</span>
                </div>

                <!-- 3 Sheet Tabs -->
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-4" role="tablist" aria-label="Spatial Dossier Sheets">
                    <button type="button" id="aarav-sheet-btn-1" class="aarav-dossier-tab active tactile-control p-3 bg-[#142236] border-2 border-[#D4A853] text-left" data-sheet="envelope">
                        <span class="text-[9px] text-[#D4A853] block font-bold">SHEET 01</span>
                        <span class="text-xs font-bold text-white block mt-0.5">Envelope &amp; Massing</span>
                    </button>
                    <button type="button" id="aarav-sheet-btn-2" class="aarav-dossier-tab tactile-control p-3 bg-[#142236]/70 hover:bg-[#142236] border border-[#223854] text-left" data-sheet="solar">
                        <span class="text-[9px] text-[#8EADC4] block font-bold">SHEET 02</span>
                        <span class="text-xs font-bold text-white block mt-0.5">Solar Orientation</span>
                    </button>
                    <button type="button" id="aarav-sheet-btn-3" class="aarav-dossier-tab tactile-control p-3 bg-[#142236]/70 hover:bg-[#142236] border border-[#223854] text-left" data-sheet="acoustic">
                        <span class="text-[9px] text-[#8EADC4] block font-bold">SHEET 03</span>
                        <span class="text-xs font-bold text-white block mt-0.5">Acoustic Buffers</span>
                    </button>
                </div>

                <!-- Sheet Content Display Card -->
                <div id="aarav-dossier-content" class="p-5 bg-[#142236] border border-[#223854]">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 mb-2 border-b border-[#223854]">
                        <span class="text-xs text-[#D4A853] font-bold">ARCHITECTURAL RATIONALE: ENVELOPE DENSITY</span>
                        <span class="text-[10px] text-[#8EADC4]">SHEET 01 // VOLUMETRIC ANALYSIS</span>
                    </div>
                    <p class="text-xs text-[#ECE7DF] leading-relaxed font-sans mb-3">
                        Illustrating how high-value development platforms present architectural massing ratios and thermal insulation strategies. Clear diagrams convey volumetric balance and natural air convection without complex engineering jargon.
                    </p>
                    <div class="flex flex-wrap items-center gap-4 text-[10px] text-[#8EADC4]">
                        <span>· Triple-glazing thermal envelope</span>
                        <span>· Structural vertical clear spans</span>
                        <span>· High-efficiency facade shading fins</span>
                    </div>
                </div>
            </div>

            <!-- 6. Serious Acquisition Advisory Conversion Panel -->
            <div id="aarav-commission-section" class="px-6 sm:px-10 py-8 bg-[#142236] border-t border-[#1E3048] flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                    <span class="text-[9px] uppercase font-mono tracking-widest text-[#D4A853] block mb-1">VELORA SIGNATURE DESIGN CONCEPT</span>
                    <h5 class="font-sans text-lg sm:text-xl font-black text-white uppercase tracking-wider mb-1">Commission a High-Value Real Estate Web Platform</h5>
                    <p class="text-xs text-[#8EADC4] font-mono max-w-lg">
                        Aarav Properties is a signature website concept created by Velora Digital demonstrating bespoke digital platforms for prime developers and residential advisories.
                    </p>
                    <div class="flex items-center gap-4 mt-3 text-[10px] font-mono text-[#8EADC4]">
                        <span>[BESPOKE REAL ESTATE PLATFORMS]</span>
                        <span>[DIRECT STUDIO DIALOGUE]</span>
                    </div>
                </div>
                <div class="flex flex-col sm:flex-row items-center gap-3 shrink-0">
                    <a href="https://wa.me/917303733735?text=Hello%20Velora%20Digital%2C%20I%20would%20like%20to%20discuss%20a%20real%20estate%20web%20platform%20concept." target="_blank" rel="noopener noreferrer" class="tactile-control px-6 py-3 rounded-none bg-[#D4A853] text-[#0A1320] text-xs font-bold font-mono tracking-wider hover:bg-white transition-colors shadow-sm inline-flex items-center gap-2">
                        <span>DISCUSS REAL ESTATE PLATFORM</span>
                        <span>&rarr;</span>
                    </a>
                    <a href="tel:+917303733735" class="tactile-control px-4 py-3 rounded-none border border-[#223854] text-[#ECE7DF] text-xs font-bold font-mono hover:bg-[#1E3048] transition-colors" title="Velora Digital Studio Phone">
                        +91 73037 33735
                    </a>
                </div>
            </div>

            <!-- 7. Aarav Bottom Colophon -->
            <div class="px-5 sm:px-10 py-3 bg-[#070C14] border-t border-[#1E3048] flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-[#8EADC4]">
                <span>Aarav Properties · Signature Design Concept by Velora Digital · Real Estate Digital Advisory</span>
                <span class="text-[#D4A853] font-bold">VELORA DIGITAL SHOWCASE</span>
            </div>
        </div>
    </div>`;
}

function renderSpiceWorld() {
    return `
    <div id="world-spice" class="website-world hidden transition-all duration-700 w-full" data-world="spice" aria-label="The Spice Room Signature Design Concept">
        <div class="relative bg-[#22070E] text-[#FAF2EA] rounded-2xl sm:rounded-t-[3rem] sm:rounded-b-2xl border border-[#521624] shadow-2xl overflow-hidden transition-all duration-500">

            <!-- Warm Terracotta & Saffron Radial Ambient Halos (SVG) -->
            <div id="spice-halo-1" class="spice-ambient-halo absolute top-0 right-0 w-80 sm:w-96 h-80 sm:h-96 bg-[#C24628]/25 rounded-full blur-3xl pointer-events-none transition-all duration-700 ease-out" aria-hidden="true"></div>
            <div id="spice-halo-2" class="spice-ambient-halo absolute bottom-0 left-0 w-64 sm:w-80 h-64 sm:h-80 bg-[#E59124]/20 rounded-full blur-3xl pointer-events-none transition-all duration-700 ease-out" aria-hidden="true"></div>

            <!-- 1. Spice Room Masthead & Direct Reservation Anchor -->
            <div class="px-5 sm:px-10 py-4 sm:py-5 border-b border-[#521624] flex items-center justify-between bg-[#22070E]/95 relative z-10 sticky top-0 backdrop-blur-md">
                <div class="flex items-center gap-2 sm:gap-3">
                    <span class="font-serif italic text-lg sm:text-2xl text-[#FAF2EA] font-normal tracking-wide">The Spice Room</span>
                    <span class="text-[10px] uppercase tracking-widest text-[#E59124] font-semibold hidden sm:inline-block">· Sample Evening Menu &amp; Sensory Hospitality Experience</span>
                </div>
                <div class="flex items-center gap-3 sm:gap-6 text-xs text-[#DFBEB4] font-medium">
                    <a href="#spice-menu" class="hidden sm:inline-block hover:text-white transition-colors cursor-pointer">Printed Menu</a>
                    <a href="#spice-hearth" class="hidden md:inline-block hover:text-white transition-colors cursor-pointer">The Hearth</a>
                    <a href="#spice-spaces" class="hidden lg:inline-block hover:text-white transition-colors cursor-pointer">Dining Salons</a>
                    <a href="#spice-reservation-demo" id="spice-nav-cta" class="tactile-control px-4 py-2 min-h-[44px] rounded-full text-xs font-semibold bg-[#C24628] text-white hover:bg-[#D95332] transition-colors shadow-xs inline-flex items-center justify-center gap-1">
                        Sample Seating UX &rarr;
                    </a>
                    <span class="px-2.5 py-0.5 rounded-full text-[9px] uppercase tracking-wider font-semibold bg-[#C24628]/25 text-[#E59124] border border-[#C24628]/40">Concept</span>
                </div>
            </div>

            <!-- 2. Spice Hero Stage: Sensory Atmosphere & Radiating Ember Art -->
            <div class="p-6 sm:p-10 lg:p-12 relative z-10">
                
                <!-- Curatorial Design Lens Overlay Layer -->
                <div class="design-lens-layer absolute inset-0 z-30 pointer-events-none opacity-0 transition-opacity duration-300">
                    <div class="absolute top-4 sm:top-6 right-4 sm:right-8 flex flex-col items-end gap-2 max-w-[280px] sm:max-w-xs text-right hidden sm:flex">
                        <div class="bg-[#C24628] text-white text-[10px] sm:text-[11px] font-mono px-3 py-1.5 rounded-md shadow-md">
                            <span>LENS: SENSORY HOSPITALITY TYPOGRAPHY</span>
                        </div>
                        <div class="border border-dashed border-[#E59124] p-1.5 sm:p-2 rounded-lg bg-[#22070E]/95 text-[9px] sm:text-[10px] text-[#FAF2EA] font-mono">
                            <span>[SAMPLE EVENING MENU &amp; SENSORY HOSPITALITY EXPERIENCE]</span>
                        </div>
                    </div>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    
                    <!-- Left: Culinary Statement & Headline -->
                    <div class="lg:col-span-7">
                        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C24628]/25 text-[#E59124] text-[10px] font-semibold tracking-wider uppercase mb-4 sm:mb-5 border border-[#C24628]/40">
                            <span class="w-1.5 h-1.5 rounded-full bg-[#E59124] animate-ping"></span>
                            <span>SIGNATURE WEBSITE CONCEPT · HOSPITALITY DIGITAL ATELIER</span>
                        </div>

                        <h3 class="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-[#FAF2EA] leading-[1.12] max-w-xl mb-4 sm:mb-6">
                            An Unhurried Feast of Fire, Slow Embers &amp; Heritage Spices.
                        </h3>

                        <p class="text-xs sm:text-base text-[#DFBEB4] font-normal leading-relaxed max-w-lg mb-6 sm:mb-8">
                            A Velora signature website concept demonstrating how fine dining establishments replace clunky PDF menus, evoke sensory culinary warmth, and capture direct guest inquiries through unhurried typography.
                        </p>

                        <!-- Dual Action CTAs -->
                        <div class="flex flex-wrap items-center gap-3 sm:gap-4 mb-6">
                            <a href="#spice-menu" id="spice-primary-cta" class="tactile-control px-6 py-3 rounded-full bg-[#C24628] text-[#FAF2EA] text-xs font-semibold tracking-wider hover:bg-[#D95332] transition-colors shadow-sm inline-flex items-center gap-2">
                                <span>View Sample Menu Direction</span>
                                <span>&darr;</span>
                            </a>
                            <a href="https://wa.me/917303733735?text=Hello%20Velora%20Digital%2C%20I%20would%20like%20to%20discuss%20a%20hospitality%20website%20concept." target="_blank" rel="noopener noreferrer" class="tactile-control px-5 py-3 rounded-full bg-[#360C17] border border-[#521624] text-[#E59124] text-xs font-semibold tracking-wider hover:bg-[#521624] transition-colors inline-flex items-center gap-2">
                                <span>Discuss Hospitality Web Design</span>
                                <span>&rarr;</span>
                            </a>
                        </div>

                        <!-- Dining Details Strip -->
                        <div class="flex items-center gap-4 sm:gap-6 pt-2 border-t border-[#521624] text-[10px] sm:text-[11px] text-[#DFBEB4]">
                            <span>Sample Menu Exploration</span>
                            <span>Atmospheric Storytelling</span>
                            <span class="hidden sm:inline">Frictionless Mobile Reservations</span>
                        </div>
                    </div>

                    <!-- Right: Concentric Ember & Botanical Spice SVG Composition -->
                    <div class="lg:col-span-5 bg-[#360C17]/80 p-6 rounded-2xl border border-[#521624] relative overflow-hidden flex flex-col items-center justify-center">
                        <div class="w-full flex items-center justify-between text-[10px] font-mono text-[#DFBEB4] mb-3 pb-2 border-b border-[#521624]">
                            <span>HEARTH STUDY SPEC</span>
                            <span id="spice-fig-label" class="text-[#E59124] font-bold">[HEARTH STUDY // THERMAL EMBERS]</span>
                        </div>
                        <div class="w-48 sm:w-56 h-48 sm:h-56 relative flex items-center justify-center">
                            <svg viewBox="0 0 200 200" class="w-full h-full">
                                <defs>
                                    <linearGradient id="spice-ember-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stop-color="#E59124"/>
                                        <stop offset="60%" stop-color="#C24628"/>
                                        <stop offset="100%" stop-color="#360C17"/>
                                    </linearGradient>
                                </defs>
                                <g id="spice-rotating-ember" class="transition-transform duration-700 ease-out origin-center">
                                    <circle cx="100" cy="100" r="85" fill="none" stroke="#E59124" stroke-width="1" stroke-dasharray="4 6" opacity="0.6"/>
                                    <circle cx="100" cy="100" r="65" fill="none" stroke="#C24628" stroke-width="1.5" stroke-dasharray="8 4"/>
                                    <circle cx="100" cy="100" r="45" fill="url(#spice-ember-grad)" opacity="0.85"/>
                                    <!-- Star Anise Botanical Silhouette -->
                                    <path d="M 100,70 Q 105,85 100,100 Q 95,85 100,70 Z" fill="#FAF2EA" opacity="0.8"/>
                                    <path d="M 100,130 Q 105,115 100,100 Q 95,115 100,130 Z" fill="#FAF2EA" opacity="0.8"/>
                                    <path d="M 70,100 Q 85,105 100,100 Q 85,95 70,100 Z" fill="#FAF2EA" opacity="0.8"/>
                                    <path d="M 130,100 Q 115,105 100,100 Q 115,95 130,100 Z" fill="#FAF2EA" opacity="0.8"/>
                                </g>
                            </svg>
                        </div>
                        <span class="text-[10px] text-[#E59124] font-serif italic mt-3">Wood-Fired Hearth &amp; Slow Embers</span>
                    </div>

                </div>
            </div>

            <!-- 3. The Evening Tasting Menu (Printed Typography Layout with Course Filter) -->
            <div id="spice-menu" class="spice-printed-menu px-6 sm:px-10 py-10 bg-[#1C060C] border-t border-[#521624]">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pb-2 border-b border-[#521624]">
                    <div>
                        <span class="text-[9px] uppercase tracking-widest text-[#E59124] font-semibold block">SAMPLE MENU · CONCEPT ONLY</span>
                        <h4 class="font-serif text-xl sm:text-2xl font-normal text-white">Sample Evening Menu &amp; Sensory Hospitality Experience</h4>
                    </div>
                    <span class="text-[10px] font-mono text-[#DFBEB4]">[RESPONSIVE HTML MENU // ZERO PDF DOWNLOADS]</span>
                </div>

                <!-- Course Filter Bar -->
                <div class="flex flex-wrap items-center gap-2 mb-8" role="toolbar" aria-label="Course Filter">
                    <button type="button" class="spice-menu-filter-btn spice-filter-btn active tactile-control px-4 py-2 min-h-[44px] inline-flex items-center justify-center rounded-full text-xs font-semibold transition-all bg-[#C24628] text-[#FAF2EA] border border-[#C24628]" data-filter="all">
                        All Courses
                    </button>
                    <button type="button" class="spice-menu-filter-btn spice-filter-btn tactile-control px-4 py-2 min-h-[44px] inline-flex items-center justify-center rounded-full text-xs font-semibold transition-all bg-[#260810] text-[#DFBEB4] hover:text-white border border-[#521624]" data-filter="hearth">
                        Hearth Course
                    </button>
                    <button type="button" class="spice-menu-filter-btn spice-filter-btn tactile-control px-4 py-2 min-h-[44px] inline-flex items-center justify-center rounded-full text-xs font-semibold transition-all bg-[#260810] text-[#DFBEB4] hover:text-white border border-[#521624]" data-filter="slow-cook">
                        Regional Slow Cook
                    </button>
                    <button type="button" class="spice-menu-filter-btn spice-filter-btn tactile-control px-4 py-2 min-h-[44px] inline-flex items-center justify-center rounded-full text-xs font-semibold transition-all bg-[#260810] text-[#DFBEB4] hover:text-white border border-[#521624]" data-filter="botanical">
                        Botanical
                    </button>
                    <button type="button" class="spice-menu-filter-btn spice-filter-btn tactile-control px-4 py-2 min-h-[44px] inline-flex items-center justify-center rounded-full text-xs font-semibold transition-all bg-[#260810] text-[#DFBEB4] hover:text-white border border-[#521624]" data-filter="dessert">
                        Dessert
                    </button>
                </div>

                <!-- Menu Items List -->
                <div id="spice-menu-items" class="space-y-6 max-w-4xl">

                    <!-- Item 1: Hearth -->
                    <div class="spice-menu-item p-5 rounded-xl bg-[#260810] border border-[#521624] transition-all duration-300" data-course="hearth">
                        <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                            <h5 class="font-serif text-lg text-[#FAF2EA]">Fire-Roasted Small Plates</h5>
                            <span class="text-xs font-serif italic text-[#E59124]">Sample Course · Fire-Roasted Breads &amp; Hearth Roots</span>
                        </div>
                        <p class="text-xs text-[#DFBEB4] leading-relaxed mb-3">
                            Demonstrating menu typography for fire-roasted flatbreads and tempered seasonal vegetables touched by embers. Includes allergen and dietary notations with editorial clarity.
                        </p>
                        <div class="flex flex-wrap items-center gap-3 text-[10px] font-mono text-[#E59124]">
                            <span>[VEGETARIAN / GLUTEN-FREE NOTE]</span>
                            <span>[HEARTH ROASTED]</span>
                            <span>[STONE-TEMPERED SEEDS]</span>
                        </div>
                    </div>

                    <!-- Item 2: Slow Cook -->
                    <div class="spice-menu-item p-5 rounded-xl bg-[#260810] border border-[#521624] transition-all duration-300" data-course="slow-cook">
                        <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                            <h5 class="font-serif text-lg text-[#FAF2EA]">Low-Ember Braised Heritage</h5>
                            <span class="text-xs font-serif italic text-[#E59124]">Sample Course · Copper Vessel Simmer</span>
                        </div>
                        <p class="text-xs text-[#DFBEB4] leading-relaxed mb-3">
                            Demonstrating presentation of low-ember copper braises and stone-ground aromatic sauces. Shows how rich spice profiles and cooking durations are articulated elegantly.
                        </p>
                        <div class="flex flex-wrap items-center gap-3 text-[10px] font-mono text-[#E59124]">
                            <span>[STONE-GROUND SPICES]</span>
                            <span>[LOW-EMBER BRAISE]</span>
                            <span>[SEASONAL AROMATICS]</span>
                        </div>
                    </div>

                    <!-- Item 3: Botanical -->
                    <div class="spice-menu-item p-5 rounded-xl bg-[#260810] border border-[#521624] transition-all duration-300" data-course="botanical">
                        <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                            <h5 class="font-serif text-lg text-[#FAF2EA]">Wild Botanical Infusion &amp; Greens</h5>
                            <span class="text-xs font-serif italic text-[#E59124]">Sample Course · Cold-Pressed Tempering</span>
                        </div>
                        <p class="text-xs text-[#DFBEB4] leading-relaxed mb-3">
                            Demonstrating presentation of wild herb infusions, cool emulsified dressings, and fresh market greens. Focuses on seasonal harvest freshness.
                        </p>
                        <div class="flex flex-wrap items-center gap-3 text-[10px] font-mono text-[#E59124]">
                            <span>[SEASONAL HARVEST]</span>
                            <span>[COLD-PRESSED OILS]</span>
                            <span>[HERBAL EMULSION]</span>
                        </div>
                    </div>

                    <!-- Item 4: Slow Cook (Shared) -->
                    <div class="spice-menu-item p-5 rounded-xl bg-[#260810] border border-[#521624] transition-all duration-300" data-course="slow-cook">
                        <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                            <h5 class="font-serif text-lg text-[#FAF2EA]">Shared Hearth Table Platter</h5>
                            <span class="text-xs font-serif italic text-[#E59124]">Sample Course · Family-Style Service</span>
                        </div>
                        <p class="text-xs text-[#DFBEB4] leading-relaxed mb-3">
                            Demonstrating digital layout for family-style hearth centerpieces and stone-ground accompaniments. Highlights communal dining options.
                        </p>
                        <div class="flex flex-wrap items-center gap-3 text-[10px] font-mono text-[#E59124]">
                            <span>[COMMUNAL SERVICE]</span>
                            <span>[HEARTH GRILLED]</span>
                            <span>[STONE ACCOMPANIMENTS]</span>
                        </div>
                    </div>

                    <!-- Item 5: Dessert -->
                    <div class="spice-menu-item p-5 rounded-xl bg-[#260810] border border-[#521624] transition-all duration-300" data-course="dessert">
                        <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                            <h5 class="font-serif text-lg text-[#FAF2EA]">Cardamom Chilled Confection</h5>
                            <span class="text-xs font-serif italic text-[#E59124]">Sample Course · Chilled Stone Well</span>
                        </div>
                        <p class="text-xs text-[#DFBEB4] leading-relaxed mb-3">
                            Demonstrating presentation of chilled cardamom confections, roasted nuts, and delicate botanical infusions. Illustrates finish-course dessert styling.
                        </p>
                        <div class="flex flex-wrap items-center gap-3 text-[10px] font-mono text-[#E59124]">
                            <span>[BOTANICAL INFUSION]</span>
                            <span>[HAND-CHURNED]</span>
                            <span>[ROASTED PISTACHIO]</span>
                        </div>
                    </div>

                </div>

                <div class="mt-8 pt-4 border-t border-[#521624] text-[10px] font-mono text-[#DFBEB4] flex flex-wrap items-center justify-between gap-2">
                    <span>[HTML RESTAURANT TYPOGRAPHY // ZERO PDF FRICTION // RESPONSIVE TEXT]</span>
                    <span class="text-[#E59124]">VELORA HOSPITALITY SHOWCASE</span>
                </div>
            </div>

            <!-- 4. The Hearth Atmosphere & Storytelling Narrative -->
            <div id="spice-hearth" class="px-6 sm:px-10 py-10 bg-[#22070E] border-t border-[#521624]">
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div class="lg:col-span-6">
                        <span class="text-[10px] uppercase tracking-widest text-[#E59124] font-semibold block mb-2">CULINARY NARRATIVE · DIGITAL ATMOSPHERE</span>
                        <h4 class="font-serif text-2xl sm:text-3xl font-normal text-white leading-tight mb-4">
                            Evoking Taste, Smoke &amp; Fire Through Digital Typography.
                        </h4>
                        <p class="text-xs sm:text-sm text-[#DFBEB4] leading-relaxed mb-4">
                            Centred around an open wood-fired hearth and seasoned iron cookware, a restaurant website should transport guests before they ever step into the dining room.
                        </p>
                        <p class="text-xs sm:text-sm text-[#DFBEB4] leading-relaxed">
                            By pairing rich tactile warm palettes (terracotta, charred burgundy, saffron gold) with editorial culinary prose, Velora demonstrates how hospitality websites replace clinical SaaS card grids with authentic sensory warmth.
                        </p>
                    </div>
                    <div class="lg:col-span-6 bg-[#2D0913] p-6 sm:p-7 rounded-2xl border border-[#521624]">
                        <span class="text-[10px] uppercase font-mono tracking-widest text-[#E59124] block mb-3">CULINARY PILLARS</span>
                        <div class="space-y-4 text-xs text-[#DFBEB4]">
                            <div class="pb-3 border-b border-[#521624]/60">
                                <div class="font-semibold text-[#FAF2EA] mb-1">Direct Flame &amp; Cast Iron</div>
                                <p class="leading-relaxed">How high-temperature cooking is communicated with tactile imagery and editorial typography.</p>
                            </div>
                            <div class="pb-3 border-b border-[#521624]/60">
                                <div class="font-semibold text-[#FAF2EA] mb-1">Slow-Tempered Spices</div>
                                <p class="leading-relaxed">How the provenance of cumin, mustard, and stone-pounded aromatics builds guest anticipation.</p>
                            </div>
                            <div>
                                <div class="font-semibold text-[#FAF2EA] mb-1">Unhurried Table Cadence</div>
                                <p class="leading-relaxed">How pacing and dining salon atmosphere are translated into digital pacing.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 5. Hospitality Spaces & Private Salons Note -->
            <div id="spice-spaces" class="spice-hospitality-spaces px-6 sm:px-10 py-8 bg-[#1C060C] border-t border-[#521624]">
                <div class="max-w-4xl">
                    <span class="text-[9px] uppercase tracking-widest text-[#E59124] font-semibold block mb-1">HOSPITALITY SPACES · CONCEPTUAL PLANNING</span>
                    <h5 class="font-serif text-xl sm:text-2xl font-normal text-white mb-2">Designing for High-Cover Evenings &amp; Private Gathering Salons</h5>
                    <p class="text-xs text-[#DFBEB4] leading-relaxed mb-6">
                        Fine dining hospitality websites require dedicated presentation of private dining salons, buyouts, and sensory spatial layouts. Clear visual cues convey capacity expectations and acoustic intimacy without generic stock photography.
                    </p>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div class="p-5 rounded-xl bg-[#260810] border border-[#521624]">
                            <span class="text-[10px] font-mono text-[#E59124] block mb-1">[SPACE 01 // MAIN DINING]</span>
                            <h6 class="font-serif text-base text-[#FAF2EA] mb-1">Main Hearth Dining Room</h6>
                            <p class="text-xs text-[#DFBEB4] leading-relaxed">Acoustic baffles, open kitchen sightlines, and communal banquet seating.</p>
                        </div>
                        <div class="p-5 rounded-xl bg-[#260810] border border-[#521624]">
                            <span class="text-[10px] font-mono text-[#E59124] block mb-1">[SPACE 02 // INTIMATE SALON]</span>
                            <h6 class="font-serif text-base text-[#FAF2EA] mb-1">Private Fireside Salon</h6>
                            <p class="text-xs text-[#DFBEB4] leading-relaxed">Dedicated hearth service, bespoke seasonal tasting flights, and secluded entry.</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 6. Sample Reservation UX Demo (Concept Interaction) -->
            <div id="spice-reservation-demo" class="spice-reservation-demo px-6 sm:px-10 py-8 bg-[#22070E] border-t border-[#521624]">
                <div class="max-w-2xl">
                    <span class="text-[9px] uppercase tracking-widest text-[#E59124] font-bold block mb-1">CONCEPT INTERACTION · NOT A LIVE BOOKING</span>
                    <h5 class="font-serif text-xl sm:text-2xl font-normal text-white mb-2">Sample Table Inquiry &amp; Seating UX</h5>
                    <p class="text-xs text-[#DFBEB4] mb-5">
                        Experience how modern restaurants streamline party sizing and seating preferences without third-party portal lock-in.
                    </p>

                    <div class="bg-[#2D0913] p-5 sm:p-6 rounded-2xl border border-[#521624] space-y-4 shadow-xs">
                        <div>
                            <label class="text-[11px] font-bold text-[#FAF2EA] uppercase tracking-wider block mb-2">1. Select Party Size</label>
                            <div class="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Sample Party Size">
                                <button type="button" class="spice-party-btn active tactile-control p-2.5 min-h-[44px] flex items-center justify-center rounded-lg text-xs font-semibold text-center bg-[#C24628] text-white transition-colors" data-value="2 Guests">2 Guests</button>
                                <button type="button" class="spice-party-btn tactile-control p-2.5 min-h-[44px] flex items-center justify-center rounded-lg text-xs font-semibold text-center bg-[#1C060C] text-[#DFBEB4] border border-[#521624] hover:bg-[#360C17] transition-colors" data-value="4 Guests">4 Guests</button>
                                <button type="button" class="spice-party-btn tactile-control p-2.5 min-h-[44px] flex items-center justify-center rounded-lg text-xs font-semibold text-center bg-[#1C060C] text-[#DFBEB4] border border-[#521624] hover:bg-[#360C17] transition-colors" data-value="6 Guests">6 Guests</button>
                            </div>
                        </div>

                        <div>
                            <label class="text-[11px] font-bold text-[#FAF2EA] uppercase tracking-wider block mb-2">2. Preferred Seating Window</label>
                            <div class="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Sample Seating Window">
                                <button type="button" class="spice-slot-btn active tactile-control p-2.5 min-h-[44px] flex items-center justify-center rounded-lg text-xs font-semibold text-center bg-[#C24628] text-white transition-colors" data-value="Early Seating">Early Seating</button>
                                <button type="button" class="spice-slot-btn tactile-control p-2.5 min-h-[44px] flex items-center justify-center rounded-lg text-xs font-semibold text-center bg-[#1C060C] text-[#DFBEB4] border border-[#521624] hover:bg-[#360C17] transition-colors" data-value="Main Dinner">Main Dinner</button>
                                <button type="button" class="spice-slot-btn tactile-control p-2.5 min-h-[44px] flex items-center justify-center rounded-lg text-xs font-semibold text-center bg-[#1C060C] text-[#DFBEB4] border border-[#521624] hover:bg-[#360C17] transition-colors" data-value="Late Evening">Late Evening</button>
                            </div>
                        </div>

                        <div class="pt-2 flex items-center justify-between border-t border-[#521624]">
                            <span id="spice-demo-status" class="text-[11px] font-mono text-[#E59124]">
                                [SAMPLE SELECTION: 2 Guests · Early Seating]
                            </span>
                            <button type="button" id="spice-test-booking-btn" class="tactile-control px-4 py-2 rounded-full bg-[#C24628] text-white text-xs font-semibold hover:bg-[#D95332] transition-colors">
                                Test Reservation Flow
                            </button>
                        </div>

                        <div id="spice-demo-feedback" class="hidden p-3 rounded-xl bg-[#360C17] text-xs text-[#E59124] font-medium border border-[#521624]">
                            In a live client deployment, this interface would connect to the restaurant's configured reservation or guest enquiry workflow.
                        </div>
                    </div>
                </div>
            </div>

            <!-- 7. Table Reservation Conversion & Honest Concept Framing -->
            <div id="spice-commission-section" class="px-6 sm:px-10 py-8 bg-[#360C17] border-t border-[#521624] flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                    <span class="text-[9px] uppercase tracking-widest text-[#E59124] font-semibold block mb-1">VELORA SIGNATURE DESIGN CONCEPT</span>
                    <h5 class="font-serif text-xl sm:text-2xl font-normal text-white mb-1">Elevate Your Restaurant&#39;s Digital Experience</h5>
                    <p class="text-xs text-[#DFBEB4] max-w-lg">
                        The Spice Room is a culinary web concept crafted by Velora Digital demonstrating atmospheric, high-conversion digital experiences for fine dining and boutique restaurants.
                    </p>
                    <div class="flex items-center gap-4 mt-3 text-[10px] text-[#DFBEB4]">
                        <span>✓ Sensory Digital Architecture</span>
                        <span>✓ Frictionless Reservation Flows</span>
                        <span>✓ Direct Studio Consultation</span>
                    </div>
                </div>
                <div class="flex flex-col sm:flex-row items-center gap-3 shrink-0">
                    <a href="https://wa.me/917303733735?text=Hello%20Velora%20Digital%2C%20I%20would%20like%20to%20discuss%20a%20hospitality%20website%20concept." target="_blank" rel="noopener noreferrer" class="tactile-control px-6 py-3 rounded-full bg-[#C24628] text-[#FAF2EA] text-xs font-semibold hover:bg-[#D95332] transition-colors shadow-sm inline-flex items-center gap-1.5 text-center">
                        <span>Discuss Hospitality Web Design</span>
                        <span>&rarr;</span>
                    </a>
                    <a href="tel:+917303733735" class="tactile-control px-4 py-3 rounded-full border border-[#521624] text-[#FAF2EA] text-xs font-medium hover:bg-[#22070E] transition-colors text-center" title="Velora Digital Studio Phone">
                        +91 73037 33735
                    </a>
                </div>
            </div>

            <!-- 8. Spice Bottom Colophon -->
            <div class="px-5 sm:px-10 py-3 bg-[#1C060C] border-t border-[#521624] flex items-center justify-between text-[10px] sm:text-[11px] text-[#A67E75]">
                <span>The Spice Room · Signature Design Concept by Velora Digital · Hospitality Digital Atelier</span>
                <span class="text-[#E59124] font-bold">VELORA DIGITAL SHOWCASE</span>
            </div>
        </div>
    </div>`;
}

function renderSpatialExhibition() {
    return `
    <section id="exhibition-stage" class="spatial-exhibition-stage relative w-full pt-2 sm:pt-4 pb-16 lg:pb-24 overflow-hidden" aria-label="Velora Digital Website Worlds Exhibition">
        
        <!-- Spatial Ambient Backdrop Canvas (Dynamically shifts tone per world) -->
        <div id="ambient-color-field" class="absolute inset-0 pointer-events-none transition-colors duration-1000 -z-10 bg-[#FAF7F2]" aria-hidden="true"></div>

        <div class="w-full px-3 sm:px-6 lg:px-10 max-w-[1600px] mx-auto">
            
            <!-- MOBILE ART-DIRECTED TOP RAIL (< lg screens) -->
            <!-- Ensures Artwork Dominates 70%+ of the First Viewport on Mobile! -->
            <div class="lg:hidden flex flex-col gap-2.5 mb-3 pt-1">
                <div class="flex items-center justify-between">
                    <span class="text-[10px] font-bold uppercase tracking-widest text-slate-500">EXHIBITION · 3 WORLDS</span>
                    <button type="button" id="mobile-design-lens-toggle" class="tactile-control text-[10px] font-mono px-2.5 py-1 rounded bg-white border border-slate-200 text-slate-700 font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
                        Lens: OFF
                    </button>
                </div>
                <!-- Horizontal Fast-Switch Rail -->
                <div class="grid grid-cols-3 gap-1.5 p-1 bg-white/80 backdrop-blur-md rounded-xl border border-slate-200/90 shadow-2xs" role="tablist" aria-label="Mobile World Switcher">
                    <button type="button" id="mobile-btn-world-aurora" class="tactile-control mobile-tab-btn active py-2.5 px-1 min-h-[44px] flex items-center justify-center rounded-lg text-center text-[11px] font-bold transition-all bg-slate-900 text-white shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600" role="tab" aria-selected="true">
                        01 Aurora
                    </button>
                    <button type="button" id="mobile-btn-world-aarav" class="tactile-control mobile-tab-btn py-2.5 px-1 min-h-[44px] flex items-center justify-center rounded-lg text-center text-[11px] font-bold transition-all text-slate-700 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600" role="tab" aria-selected="false">
                        02 Aarav
                    </button>
                    <button type="button" id="mobile-btn-world-spice" class="tactile-control mobile-tab-btn py-2.5 px-1 min-h-[44px] flex items-center justify-center rounded-lg text-center text-[11px] font-bold transition-all text-slate-700 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600" role="tab" aria-selected="false">
                        03 Spice
                    </button>
                </div>
            </div>

            <!-- DESKTOP SPATIAL COMPOSITION (Side-by-side Placard + Monumental Artwork) -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                
                <!-- Desktop Placard / Curatorial Overview (Hidden on Mobile top, visible on lg) -->
                <div class="hidden lg:flex lg:col-span-4 flex-col justify-between pt-4">
                    <div>
                        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 text-white text-[11px] font-bold tracking-widest uppercase mb-4 shadow-xs">
                            <span class="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                            <span>LIVING EXHIBITION · 3 WORLDS</span>
                        </div>

                        <h1 class="text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.08] mb-4">
                            Websites As Spatial Architecture.
                        </h1>

                        <p class="text-sm sm:text-base text-slate-600 font-normal leading-relaxed mb-6">
                            Three distinct client environments engineered by Velora Digital. Experience how bespoke typography, responsive rhythm, and visual geometry establish market authority.
                        </p>

                        <!-- World Selector Controls: Immediate, Tactile, High-Contrast -->
                        <div class="bg-white/80 backdrop-blur-md p-2 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-1.5 mb-6" role="tablist" aria-label="Select Website World">
                            
                            <button type="button" id="btn-world-aurora" class="tactile-control world-tab-btn active w-full flex items-center justify-between p-3 rounded-xl text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 bg-slate-900 text-white shadow-sm" role="tab" aria-selected="true" aria-controls="world-aurora">
                                <div class="flex items-center gap-3">
                                    <span class="w-2.5 h-2.5 rounded-full bg-[#2D5A46] border border-white/40"></span>
                                    <div>
                                        <div class="text-xs font-bold tracking-wide">01 / AURORA CLINIC</div>
                                        <div class="text-[10px] opacity-75">Botanical · Aesthetic Medicine</div>
                                    </div>
                                </div>
                                <span class="text-xs font-mono text-blue-400">View ↗</span>
                            </button>

                            <button type="button" id="btn-world-aarav" class="tactile-control world-tab-btn w-full flex items-center justify-between p-3 rounded-xl text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 hover:bg-slate-100 text-slate-800" role="tab" aria-selected="false" aria-controls="world-aarav">
                                <div class="flex items-center gap-3">
                                    <span class="w-2.5 h-2.5 rounded-full bg-[#D4A853] border border-slate-400"></span>
                                    <div>
                                        <div class="text-xs font-bold tracking-wide">02 / AARAV PROPERTIES</div>
                                        <div class="text-[10px] text-slate-500">Monumental · Residential Advisory</div>
                                    </div>
                                </div>
                                <span class="text-xs font-mono text-slate-400">View ↗</span>
                            </button>

                            <button type="button" id="btn-world-spice" class="tactile-control world-tab-btn w-full flex items-center justify-between p-3 rounded-xl text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 hover:bg-slate-100 text-slate-800" role="tab" aria-selected="false" aria-controls="world-spice">
                                <div class="flex items-center gap-3">
                                    <span class="w-2.5 h-2.5 rounded-full bg-[#C24628] border border-slate-400"></span>
                                    <div>
                                        <div class="text-xs font-bold tracking-wide">03 / THE SPICE ROOM</div>
                                        <div class="text-[10px] text-slate-500">Sensory · Regional Culinary Atelier</div>
                                    </div>
                                </div>
                                <span class="text-xs font-mono text-slate-400">View ↗</span>
                            </button>

                        </div>

                        <!-- Analytical Design Lens Toggle -->
                        <div class="flex items-center justify-between p-3 rounded-xl bg-white border border-slate-200/90 shadow-2xs mb-6">
                            <div class="flex flex-col">
                                <span class="text-xs font-bold text-slate-900">Curatorial Design Lens</span>
                                <span class="text-[10px] text-slate-500">Inspect typography, spacing &amp; hierarchy</span>
                            </div>
                            <button type="button" id="design-lens-toggle" class="tactile-control px-3 py-1.5 rounded-lg text-xs font-bold tracking-wider uppercase border border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-colors" aria-pressed="false">
                                <span>Lens: OFF</span>
                            </button>
                        </div>
                    </div>

                    <div class="pt-4 border-t border-slate-200 text-[11px] text-slate-500 leading-normal">
                        <span class="font-bold text-slate-700 block mb-0.5">EXHIBITION PRINCIPLE</span>
                        Specimens are live responsive compositions designed by Velora. No templates, no generic framework bloat.
                    </div>
                </div>

                <!-- Main Exhibition Artwork Stage (>65% on Desktop, Dominant on First Viewport!) -->
                <div class="lg:col-span-8 relative min-h-[460px] sm:min-h-[540px] flex items-center justify-center">
                    <div id="artwork-stage-container" class="w-full relative transition-transform duration-500">
                        ${renderAuroraWorld()}
                        ${renderAaravWorld()}
                        ${renderSpiceWorld()}
                    </div>
                </div>

            </div>

            <!-- Mobile Sub-Specimen Philosophy Strip (Appears below the dominant mobile artwork) -->
            <div class="lg:hidden mt-8 p-5 rounded-2xl bg-white border border-slate-200 text-xs text-slate-600 leading-relaxed shadow-xs">
                <span class="font-black text-slate-900 uppercase tracking-wider block mb-1">Websites As Spatial Architecture</span>
                Velora Digital engineers bespoke digital environments for clinics, real estate advisories, and culinary destinations. Each website world features independent geometry, tailored typography, and friction-free inquiry vectors.
            </div>

        </div>
    </section>`;
}

/**
 * Zone 2: Typographic Pricing Exhibition (Spatial Tariff)
 * STRICT V6 RULE: NO SaaS cards, NO comparison tables, NO calculators!
 * Pure spatial typography and architectural gridlines.
 */
function renderTypographicPricing() {
    return `
    <section id="spatial-pricing" class="spatial-pricing-zone relative w-full py-16 sm:py-24 bg-slate-900 text-white overflow-hidden" aria-label="Velora Studio Pricing Tariff">
        
        <!-- Architectural Gridlines -->
        <div class="absolute inset-0 opacity-10 pointer-events-none" aria-hidden="true">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <line x1="0" y1="20%" x2="100%" y2="20%" stroke="white" stroke-width="1"/>
                <line x1="0" y1="80%" x2="100%" y2="80%" stroke="white" stroke-width="1"/>
                <line x1="33%" y1="0" x2="33%" y2="100%" stroke="white" stroke-width="1"/>
                <line x1="66%" y1="0" x2="66%" y2="100%" stroke="white" stroke-width="1"/>
            </svg>
        </div>

        <div class="w-full px-4 sm:px-6 lg:px-10 max-w-[1600px] mx-auto relative z-10">
            
            <!-- Section Header: Monumental Typographic Tag -->
            <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 pb-6 border-b border-slate-800">
                <div>
                    <span class="text-xs font-mono uppercase tracking-widest text-blue-400 block mb-2">[02] STUDIO TARIFF &amp; SCOPES</span>
                    <h2 class="text-3xl sm:text-5xl font-black tracking-tight text-white">Transparent Commercial Investment.</h2>
                </div>
                <div class="mt-4 md:mt-0 text-xs font-mono text-slate-400 max-w-sm">
                    Guaranteed fixed investments. Full IP ownership upon final sign-off. Strict ₹0 monthly licensing lock-ins.
                </div>
            </div>

            <!-- Spatial Typographic Grid (No Cards!) -->
            <div class="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-slate-800 border-y border-slate-800 mb-16">
                
                <!-- Tier 1: Essential -->
                <div class="spatial-reveal-item pricing-tier-card py-8 lg:py-10 lg:pr-8 flex flex-col justify-between rounded-xl px-4 lg:px-6">
                    <div>
                        <div class="flex items-center justify-between text-xs font-mono text-slate-400 mb-6">
                            <span>TIER // 01</span>
                            <span>ESSENTIAL</span>
                        </div>
                        <div class="mb-6">
                            <span class="font-sans text-5xl sm:text-6xl font-black text-white tracking-tight">₹14,999</span>
                            <span class="text-xs text-slate-400 block mt-1 font-mono">One-time studio investment</span>
                        </div>
                        <p class="text-sm text-slate-300 font-normal leading-relaxed mb-6">
                            For emerging clinics, boutique practices, and single-location businesses requiring immediate digital authority.
                        </p>
                        <ul class="flex flex-col gap-2.5 text-xs text-slate-300 font-medium mb-8">
                            <li class="flex items-center gap-2">
                                <span class="text-blue-400 font-bold">✓</span>
                                <span>3 to 5 Bespoke Responsive Pages</span>
                            </li>
                            <li class="flex items-center gap-2">
                                <span class="text-blue-400 font-bold">✓</span>
                                <span>Direct Tap-to-Call &amp; WhatsApp Integration</span>
                            </li>
                            <li class="flex items-center gap-2">
                                <span class="text-blue-400 font-bold">✓</span>
                                <span>Google Maps &amp; Schema.org Foundation</span>
                            </li>
                            <li class="flex items-center gap-2">
                                <span class="text-blue-400 font-bold">✓</span>
                                <span>Sub-second 4G/5G Performance Baseline</span>
                            </li>
                        </ul>
                    </div>
                    <a href="#spatial-intake" class="tactile-control w-full py-3.5 rounded-xl bg-slate-800 text-white text-xs font-bold text-center uppercase tracking-wider hover:bg-white hover:text-slate-950 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 border border-slate-700">
                        Commission Essential →
                    </a>
                </div>

                <!-- Tier 2: Professional (Elevated Center Column) -->
                <div class="spatial-reveal-item pricing-tier-card py-8 lg:py-10 lg:px-8 flex flex-col justify-between rounded-xl px-4 lg:px-6">
                    <div>
                        <div class="flex items-center justify-between text-xs font-mono text-blue-400 mb-6">
                            <span>TIER // 02</span>
                            <span class="px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 font-bold">POPULAR CHOICE</span>
                        </div>
                        <div class="mb-6">
                            <span class="font-sans text-5xl sm:text-6xl font-black text-white tracking-tight">₹34,999</span>
                            <span class="text-xs text-slate-400 block mt-1 font-mono">One-time studio investment</span>
                        </div>
                        <p class="text-sm text-slate-300 font-normal leading-relaxed mb-6">
                            For established commercial operators commanding regional market authority and continuous client inquiries.
                        </p>
                        <ul class="flex flex-col gap-2.5 text-xs text-slate-300 font-medium mb-8">
                            <li class="flex items-center gap-2">
                                <span class="text-blue-400 font-bold">✓</span>
                                <span>Up to 10 Custom Structured Templates</span>
                            </li>
                            <li class="flex items-center gap-2">
                                <span class="text-blue-400 font-bold">✓</span>
                                <span>Complete Local SEO Foundation &amp; Schema</span>
                            </li>
                            <li class="flex items-center gap-2">
                                <span class="text-blue-400 font-bold">✓</span>
                                <span>Interactive Case Study &amp; Gallery Architecture</span>
                            </li>
                            <li class="flex items-center gap-2">
                                <span class="text-blue-400 font-bold">✓</span>
                                <span>Frictionless Inquiry Booking Forms</span>
                            </li>
                        </ul>
                    </div>
                    <a href="#spatial-intake" class="tactile-control w-full py-3.5 rounded-xl bg-blue-600 text-white text-xs font-bold text-center uppercase tracking-wider hover:bg-blue-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400">
                        Commission Professional →
                    </a>
                </div>

                <!-- Tier 3: Custom Architecture -->
                <div class="spatial-reveal-item pricing-tier-card py-8 lg:py-10 lg:pl-8 flex flex-col justify-between rounded-xl px-4 lg:px-6">
                    <div>
                        <div class="flex items-center justify-between text-xs font-mono text-slate-400 mb-6">
                            <span>TIER // 03</span>
                            <span>CUSTOM ARCHITECTURE</span>
                        </div>
                        <div class="mb-6">
                            <span class="font-sans text-5xl sm:text-6xl font-black text-white tracking-tight">₹69,999+</span>
                            <span class="text-xs text-slate-400 block mt-1 font-mono">Bespoke flagship scope</span>
                        </div>
                        <p class="text-sm text-slate-300 font-normal leading-relaxed mb-6">
                            Full digital flagships for multi-partner practices, real estate brokers, and bespoke hospitality portfolios.
                        </p>
                        <ul class="flex flex-col gap-2.5 text-xs text-slate-300 font-medium mb-8">
                            <li class="flex items-center gap-2">
                                <span class="text-blue-400 font-bold">✓</span>
                                <span>Unconstrained Architectural Design Scope</span>
                            </li>
                            <li class="flex items-center gap-2">
                                <span class="text-blue-400 font-bold">✓</span>
                                <span>Complex Multi-Location Directory Structures</span>
                            </li>
                            <li class="flex items-center gap-2">
                                <span class="text-blue-400 font-bold">✓</span>
                                <span>Advanced Conversion Logic &amp; Routing</span>
                            </li>
                            <li class="flex items-center gap-2">
                                <span class="text-blue-400 font-bold">✓</span>
                                <span>Dedicated Principal Design Direction</span>
                            </li>
                        </ul>
                    </div>
                    <a href="#spatial-intake" class="tactile-control w-full py-3.5 rounded-xl bg-slate-800 text-white text-xs font-bold text-center uppercase tracking-wider hover:bg-white hover:text-slate-950 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 border border-slate-700">
                        Commission Custom Flagship →
                    </a>
                </div>

            </div>

            <!-- Add-On Modular Extensions (Strict Canonical Truth) -->
            <div class="spatial-reveal-item pt-8 border-t border-slate-800">
                <span class="text-xs font-mono uppercase tracking-widest text-slate-400 block mb-6">MODULAR ADDITIONS &amp; CARE SERVICES</span>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
                    <div class="flex items-center justify-between pb-3 md:pb-0 border-b md:border-b-0 border-slate-800">
                        <span class="text-slate-300">Additional Custom Page</span>
                        <span class="text-white font-bold text-sm">₹1,500 / page</span>
                    </div>
                    <div class="flex items-center justify-between pb-3 md:pb-0 border-b md:border-b-0 border-slate-800">
                        <span class="text-slate-300">Local SEO Foundation</span>
                        <span class="text-white font-bold text-sm">₹17,500</span>
                    </div>
                    <div class="flex items-center justify-between">
                        <span class="text-slate-300">Annual Maintenance &amp; Care</span>
                        <span class="text-white font-bold text-sm">₹15,000 / year</span>
                    </div>
                </div>
            </div>

        </div>
    </section>`;
}

/**
 * Zone 3: Architectural Project Intake (Contact / Handoff)
 * Functional SSR contact form linked to /api/contact, honeypot, accessible labels
 */
function renderSpatialIntake() {
    return `
    <section id="spatial-intake" class="spatial-intake-zone relative w-full py-16 sm:py-24 bg-[#FAF9F5] border-t border-slate-200 overflow-hidden" aria-label="Commission Velora Studio">
        <div class="w-full px-4 sm:px-6 lg:px-10 max-w-[1600px] mx-auto">
            
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                
                <!-- Left: Studio Manifesto & Direct Contacts -->
                <div class="spatial-reveal-item lg:col-span-5">
                    <span class="text-xs font-mono uppercase tracking-widest text-blue-600 block mb-2">[03] STUDIO COMMISSION INTAKE</span>
                    <h2 class="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 leading-tight mb-6">
                        Commission an Architectural Digital Flagship.
                    </h2>
                    
                    <p class="text-sm sm:text-base text-slate-600 font-normal leading-relaxed mb-8">
                        Every project at Velora Digital is designed and authored directly by principal practitioners. No junior handoffs, no template recycling.
                    </p>

                    <div class="flex flex-col gap-3 font-mono text-xs text-slate-700 mb-8">
                        <div class="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs flex items-center justify-between">
                            <span class="text-slate-400">TELEPHONE</span>
                            <a href="tel:+917303733735" class="font-bold text-slate-900 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">+91 73037 33735</a>
                        </div>
                        <div class="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs flex items-center justify-between">
                            <span class="text-slate-400">WHATSAPP</span>
                            <a href="https://wa.me/917303733735" target="_blank" rel="noopener noreferrer" class="font-bold text-slate-900 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">+91 73037 33735</a>
                        </div>
                    </div>

                    <div class="p-4 rounded-xl bg-blue-50/70 border border-blue-100 text-xs text-blue-900 leading-relaxed">
                        <span class="font-bold block mb-1">PROPOSAL CONSULTATION</span>
                        Proposal timeline and structural roadmap discussed directly after initial brief review.
                    </div>
                </div>

                <!-- Right: High-Contrast Architectural Commission Form (Seamless integration) -->
                <div class="spatial-reveal-item lg:col-span-7 bg-white p-6 sm:p-10 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-sm">
                    <form id="modern-commission-form" method="POST" action="/api/contact" class="flex flex-col gap-5" novalidate>
                        
                        <!-- Honeypot anti-spam -->
                        <div class="hidden" aria-hidden="true">
                            <label for="modern-website_url">Website URL</label>
                            <input type="text" id="modern-website_url" name="website_url" tabindex="-1" autocomplete="off">
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                                <label for="modern-name" class="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-2">
                                    Your Full Name <span class="text-rose-500">*</span>
                                </label>
                                <input type="text" id="modern-name" name="name" required class="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-all placeholder:text-slate-400" placeholder="e.g. Dr. Alistair Vance">
                            </div>
                            <div>
                                <label for="modern-business" class="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-2">
                                    Practice / Enterprise <span class="text-rose-500">*</span>
                                </label>
                                <input type="text" id="modern-business" name="business" required class="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-all placeholder:text-slate-400" placeholder="e.g. Vance Aesthetic Clinic">
                            </div>
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                                <label for="modern-email" class="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-2">
                                    Direct Email <span class="text-rose-500">*</span>
                                </label>
                                <input type="email" id="modern-email" name="email" required class="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-all placeholder:text-slate-400" placeholder="alistair@vanceclinic.in">
                            </div>
                            <div>
                                <label for="modern-phone" class="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-2">
                                    Phone / WhatsApp <span class="text-rose-500">*</span>
                                </label>
                                <input type="tel" id="modern-phone" name="phone" required class="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-all placeholder:text-slate-400" placeholder="+91 98765 43210">
                            </div>
                        </div>

                        <div>
                            <label for="modern-scope" class="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-2">
                                Intended Scope Tier
                            </label>
                            <select id="modern-scope" name="scope" class="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-all">
                                <option value="Professional — ₹34,999">Professional — ₹34,999 (Recommended)</option>
                                <option value="Essential — ₹14,999">Essential — ₹14,999</option>
                                <option value="Custom Architecture — ₹69,999+">Custom Architecture — ₹69,999+</option>
                            </select>
                        </div>

                        <div>
                            <label for="modern-message" class="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-2">
                                Architectural Requirements &amp; Goals
                            </label>
                            <textarea id="modern-message" name="message" rows="4" class="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-all placeholder:text-slate-400" placeholder="Describe your current conversion challenges, target clientele, or specific launch timeline..."></textarea>
                        </div>

                        <!-- Feedback area -->
                        <div id="modern-form-feedback" class="hidden p-4 rounded-xl text-xs font-semibold" role="alert"></div>

                        <button type="submit" id="modern-submit-btn" class="tactile-control w-full py-4 rounded-xl bg-slate-900 text-white text-xs font-bold uppercase tracking-widest hover:bg-blue-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 shadow-md">
                            <span>Transmitting Studio Commission Brief →</span>
                        </button>

                        <div class="text-[11px] text-slate-400 text-center">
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
    <footer class="modern-footer bg-[#FAF9F5] border-t border-slate-200 py-12 px-4 sm:px-6 lg:px-10 text-xs text-slate-500" role="contentinfo">
        <div class="max-w-[1600px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div class="flex items-center gap-3">
                <span class="font-black text-slate-900">VELORA DIGITAL</span>
                <span>· Modern V6 Spatial Exhibition</span>
            </div>
            
            <div class="flex items-center gap-6">
                <a href="#exhibition-stage" class="hover:text-slate-900 transition-colors">Exhibition</a>
                <a href="#spatial-pricing" class="hover:text-slate-900 transition-colors">Tariff</a>
                <a href="#spatial-intake" class="hover:text-slate-900 transition-colors">Commission</a>
                <a href="/privacy" class="hover:text-slate-900 transition-colors">Privacy</a>
            </div>

            <div class="text-[11px] text-slate-400">
                © 2026 Velora Digital. All Rights Reserved.
            </div>
        </div>
    </footer>`;
}

/**
 * Main Modern V6 SSR Presentation Renderer
 */
function renderModernExperience(currentPath) {
    const meta = {
        title: "Velora Digital — Modern Spatial Website Exhibition",
        description: "An interactive spatial exhibition of three website worlds engineered by Velora Digital: Aurora Clinic, Aarav Properties, and The Spice Room."
    };

    const headerContent = ModernHeader(currentPath);

    const mainContent = `
        <main id="main-content" class="modern-v6-container w-full" role="main">
            ${renderSpatialExhibition()}
            ${renderTypographicPricing()}
            ${renderSpatialIntake()}
        </main>
    `;

    const footerContent = renderModernFooter();

    const styles = `
            /* V7 Tactile Physical Controls */
            .tactile-control {
                transition: transform 0.18s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.18s, border-color 0.18s, box-shadow 0.18s;
            }
            .tactile-control:hover {
                transform: translateY(-1.5px);
            }
            .tactile-control:active {
                transform: scale(0.97) translateY(0);
            }

            /* V7 Spatial Canvas Transitions */
            .website-world {
                display: none;
                opacity: 0;
                transform: translateY(16px) scale(0.98);
                transition: opacity 0.4s ease, transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
            }
            .website-world.active {
                display: block !important;
                opacity: 1 !important;
                pointer-events: auto !important;
                transform: translateY(0) scale(1);
            }

            /* World-Specific Spatial Exit Transitions */
            .website-world.world-exiting-aurora {
                display: block !important;
                transform: scale(0.96) translateY(-10px);
                opacity: 0;
                transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.35s ease;
            }
            .website-world.world-exiting-aarav {
                display: block !important;
                transform: translateX(-24px) scale(0.97);
                opacity: 0;
                transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease;
            }
            .website-world.world-exiting-spice {
                display: block !important;
                transform: translateY(14px) scale(0.96);
                opacity: 0;
                transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.35s ease;
            }

            /* World-Specific Spatial Arrival Orientations */
            .website-world.world-entering-aurora {
                display: block !important;
                opacity: 0;
                transform: scale(1.02) translateY(16px);
            }
            .website-world.world-entering-aarav {
                display: block !important;
                opacity: 0;
                transform: translateX(24px) scale(0.98);
            }
            .website-world.world-entering-spice {
                display: block !important;
                opacity: 0;
                transform: translateY(-16px) scale(0.98);
            }

            /* Curatorial Design Lens Overlay Mode */
            .show-lens .design-lens-layer {
                opacity: 1 !important;
                pointer-events: auto !important;
            }
            @media (max-width: 639px) {
                .show-lens .mobile-lens-callout {
                    display: flex !important;
                }
            }

            /* High-legibility Tabular Numerics */
            .font-mono {
                font-variant-numeric: tabular-nums;
            }

            /* Lower Sections Spatial Reveals */
            .spatial-reveal-item {
                opacity: 0;
                transform: translateY(18px);
                transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
            }
            .spatial-reveal-item.revealed {
                opacity: 1;
                transform: translateY(0);
            }

            .pricing-tier-card {
                transition: background-color 0.25s ease, transform 0.25s ease;
            }
            .pricing-tier-card:hover {
                background-color: rgba(255, 255, 255, 0.025);
                transform: translateY(-2px);
            }

            /* Modern V9 Specimen Distinct Motion Systems */
            /* Aurora Organic Breathing */
            @keyframes auroraBreathe {
                0%, 100% { transform: scale(1) rotate(0deg); }
                50% { transform: scale(1.03) rotate(2deg); }
            }
            .aurora-hero-visual svg {
                animation: auroraBreathe 18s ease-in-out infinite;
                transform-origin: center center;
            }

            /* Aarav Blueprint Elevation Drawing */
            @keyframes aaravLineScan {
                0%, 100% { opacity: 0.18; }
                50% { opacity: 0.32; }
            }
            #aarav-grid-bg {
                animation: aaravLineScan 10s ease-in-out infinite;
            }

            /* Spice Sensory Ember Rotation */
            @keyframes spiceHaloRotate {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
            #spice-rotating-ember {
                animation: spiceHaloRotate 35s linear infinite;
                transform-origin: 100px 100px;
            }

            /* Aurora Care Content Accordion */
            .aurora-accordion-item.active {
                border-color: #2D5A46 !important;
                box-shadow: 0 4px 14px -2px rgba(45, 90, 70, 0.12);
            }
            .aurora-accordion-item.active .aurora-chevron {
                transform: rotate(180deg);
            }

            /* Aarav Typology & Dossier Tabs */
            .aarav-typology-tab.active {
                border-color: #D4A853 !important;
                background-color: #142236 !important;
                box-shadow: 0 4px 12px -2px rgba(212, 168, 83, 0.2);
            }
            .aarav-dossier-tab.active {
                border-color: #D4A853 !important;
                background-color: #142236 !important;
                box-shadow: 0 4px 12px -2px rgba(212, 168, 83, 0.2);
            }

            /* Spice Printed Menu Filter & Reservations */
            .spice-menu-filter-btn.active {
                background-color: #C24628 !important;
                color: #FAF2EA !important;
                border-color: #C24628 !important;
            }
            .spice-menu-item.hidden-filter {
                display: none !important;
            }

            /* Auxiliary Mobile Interactive Hit Areas (44px touch ergonomics) */
            .mobile-tab-btn {
                min-height: 44px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .spice-menu-filter-btn,
            .spice-filter-btn {
                min-height: 44px;
                display: inline-flex;
                align-items: center;
                justify-content: center;
            }
            .aurora-window-btn,
            .aurora-concern-btn,
            .spice-party-btn,
            .spice-slot-btn {
                min-height: 44px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            #spice-nav-cta,
            #aurora-nav-cta {
                min-height: 44px;
                display: inline-flex;
                align-items: center;
                justify-content: center;
            }

            /* Reduced Motion Accessibility Respect */
            @media (prefers-reduced-motion: reduce) {
                .aurora-hero-visual svg,
                #aarav-grid-bg,
                #spice-rotating-ember,
                #aurora-svg-group,
                #aarav-elevation-poly {
                    animation: none !important;
                    transition: none !important;
                    transform: none !important;
                }

                .website-world,
                .transition-all,
                .transition-colors,
                .transition-opacity,
                .tactile-control,
                .spatial-reveal-item,
                .pricing-tier-card,
                .aurora-accordion-item,
                .spice-menu-item {
                    transition-duration: 0.01ms !important;
                    animation-duration: 0.01ms !important;
                    transform: none !important;
                }
            }
    `;

    const script = `
        (function() {
            window.__veloraModernCleanups = window.__veloraModernCleanups || [];

            function addListener(target, event, handler, options) {
                if (!target) return;
                target.addEventListener(event, handler, options);
                window.__veloraModernCleanups.push(() => {
                    target.removeEventListener(event, handler, options);
                });
            }

            window.initModernInteractions = function() {
                // 1. Spatial World Switching Sequence (Aurora -> Aarav -> Spice)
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
                    aurora: '#FAF7F2',
                    aarav: '#FAF7F2',
                    spice: '#FAF7F2'
                };

                let activeWorldKey = 'aurora';
                let isSwitching = false;
                let switchTimeout = null;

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
                            if (isActive) {
                                dTab.className = 'tactile-control world-tab-btn active w-full flex items-center justify-between p-3 rounded-xl text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 bg-slate-900 text-white shadow-sm';
                                const arrow = dTab.querySelector('.font-mono');
                                if (arrow) arrow.className = 'text-xs font-mono text-blue-400';
                            } else {
                                dTab.className = 'tactile-control world-tab-btn w-full flex items-center justify-between p-3 rounded-xl text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 hover:bg-slate-100 text-slate-800';
                                const arrow = dTab.querySelector('.font-mono');
                                if (arrow) arrow.className = 'text-xs font-mono text-slate-400';
                            }
                        }

                        if (mTab) {
                            mTab.setAttribute('aria-selected', String(isActive));
                            if (isActive) {
                                mTab.className = 'tactile-control mobile-tab-btn active py-2.5 px-1 min-h-[44px] flex items-center justify-center rounded-lg text-center text-[11px] font-bold transition-all bg-slate-900 text-white shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600';
                            } else {
                                mTab.className = 'tactile-control mobile-tab-btn py-2.5 px-1 min-h-[44px] flex items-center justify-center rounded-lg text-center text-[11px] font-bold transition-all text-slate-700 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600';
                            }
                        }
                    });
                }

                // Initialize initial tab state and background
                updateTabStyles(activeWorldKey);
                if (ambientBg && ambientColors[activeWorldKey]) {
                    ambientBg.style.backgroundColor = ambientColors[activeWorldKey];
                }

                function resetWorldInteraction(worldKey) {
                    const worldEl = worlds[worldKey];
                    if (!worldEl) return;

                    if (worldKey === 'aurora') {
                        const feedback = document.getElementById('aurora-demo-feedback');
                        if (feedback) feedback.classList.add('hidden');
                    } else if (worldKey === 'spice') {
                        const feedback = document.getElementById('spice-demo-feedback');
                        if (feedback) feedback.classList.add('hidden');
                    }
                }

                function switchWorld(targetKey) {
                    if (targetKey === activeWorldKey || isSwitching) return;
                    isSwitching = true;

                    if (switchTimeout) {
                        clearTimeout(switchTimeout);
                        switchTimeout = null;
                    }

                    const prevKey = activeWorldKey;
                    const currentWorldEl = worlds[prevKey];
                    const targetWorldEl = worlds[targetKey];
                    activeWorldKey = targetKey;

                    // Clean previous world interaction
                    resetWorldInteraction(prevKey);

                    // Immediate tactile tab synchronization
                    updateTabStyles(targetKey);

                    // Phase 1: Spatial Exit of outgoing world
                    if (currentWorldEl) {
                        currentWorldEl.classList.remove('active');
                        currentWorldEl.classList.add('world-exiting-' + prevKey);
                    }

                    // Phase 2: Ambient Background Bridge (Stabilized neutral backdrop)
                    if (ambientBg && ambientColors[targetKey]) {
                        ambientBg.style.backgroundColor = ambientColors[targetKey];
                    }

                    // Phase 3: Spatial Entrance of incoming world
                    switchTimeout = setTimeout(() => {
                        if (currentWorldEl) {
                            currentWorldEl.classList.remove('world-exiting-' + prevKey);
                            currentWorldEl.classList.add('hidden');
                        }

                        if (targetWorldEl) {
                            targetWorldEl.classList.remove('hidden');
                            targetWorldEl.classList.add('world-entering-' + targetKey);

                            setTimeout(() => {
                                targetWorldEl.classList.add('active');
                                targetWorldEl.classList.remove('world-entering-' + targetKey);
                                isSwitching = false;
                            }, 50);
                        } else {
                            isSwitching = false;
                        }
                    }, 300);
                }

                if (desktopTabs.aurora) addListener(desktopTabs.aurora, 'click', () => switchWorld('aurora'));
                if (desktopTabs.aarav) addListener(desktopTabs.aarav, 'click', () => switchWorld('aarav'));
                if (desktopTabs.spice) addListener(desktopTabs.spice, 'click', () => switchWorld('spice'));

                if (mobileTabs.aurora) addListener(mobileTabs.aurora, 'click', () => switchWorld('aurora'));
                if (mobileTabs.aarav) addListener(mobileTabs.aarav, 'click', () => switchWorld('aarav'));
                if (mobileTabs.spice) addListener(mobileTabs.spice, 'click', () => switchWorld('spice'));

                // 2. Aurora Clinic Interactive Handlers
                // 2A. Care Content Accordion
                const auroraAccordionButtons = document.querySelectorAll('.aurora-accordion-btn');
                auroraAccordionButtons.forEach(btn => {
                    addListener(btn, 'click', () => {
                        const item = btn.closest('.aurora-accordion-item');
                        if (!item) return;
                        const content = item.querySelector('.aurora-accordion-content');
                        const isExpanded = btn.getAttribute('aria-expanded') === 'true';

                        document.querySelectorAll('.aurora-accordion-item').forEach(other => {
                            if (other !== item) {
                                other.classList.remove('active');
                                const otherBtn = other.querySelector('.aurora-accordion-btn');
                                const otherContent = other.querySelector('.aurora-accordion-content');
                                if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
                                if (otherContent) otherContent.classList.add('hidden');
                            }
                        });

                        item.classList.toggle('active', !isExpanded);
                        btn.setAttribute('aria-expanded', String(!isExpanded));
                        if (content) {
                            content.classList.toggle('hidden', isExpanded);
                        }
                    });
                });

                // 2B. Consultation Intake UX Demo
                let auroraConcern = 'Facial Care';
                let auroraWindow = 'Morning';
                const auroraConcernButtons = document.querySelectorAll('.aurora-concern-btn');
                const auroraWindowButtons = document.querySelectorAll('.aurora-window-btn');
                const auroraDemoStatus = document.getElementById('aurora-demo-status');
                const auroraTestIntakeBtn = document.getElementById('aurora-test-intake-btn');
                const auroraDemoFeedback = document.getElementById('aurora-demo-feedback');

                auroraConcernButtons.forEach(btn => {
                    addListener(btn, 'click', () => {
                        auroraConcernButtons.forEach(b => {
                            b.classList.remove('active', 'bg-[#2D5A46]', 'text-white');
                            b.classList.add('bg-[#F8F5EE]', 'text-[#1A2E23]');
                        });
                        btn.classList.add('active', 'bg-[#2D5A46]', 'text-white');
                        btn.classList.remove('bg-[#F8F5EE]', 'text-[#1A2E23]');
                        auroraConcern = btn.getAttribute('data-value') || btn.textContent.trim();
                        if (auroraDemoStatus) auroraDemoStatus.textContent = '[SAMPLE SELECTION: ' + auroraConcern + ' · ' + auroraWindow + ']';
                    });
                });

                auroraWindowButtons.forEach(btn => {
                    addListener(btn, 'click', () => {
                        auroraWindowButtons.forEach(b => {
                            b.classList.remove('active', 'bg-[#2D5A46]', 'text-white');
                            b.classList.add('bg-[#F8F5EE]', 'text-[#1A2E23]');
                        });
                        btn.classList.add('active', 'bg-[#2D5A46]', 'text-white');
                        btn.classList.remove('bg-[#F8F5EE]', 'text-[#1A2E23]');
                        auroraWindow = btn.getAttribute('data-value') || btn.textContent.trim();
                        if (auroraDemoStatus) auroraDemoStatus.textContent = '[SAMPLE SELECTION: ' + auroraConcern + ' · ' + auroraWindow + ']';
                    });
                });

                if (auroraTestIntakeBtn && auroraDemoFeedback) {
                    addListener(auroraTestIntakeBtn, 'click', () => {
                        auroraDemoFeedback.classList.remove('hidden');
                    });
                }

                // 3. Aarav Properties Interactive Handlers
                // 3A. Typology Master-Detail Switcher
                const aaravTypologyTabs = document.querySelectorAll('.aarav-typology-tab');
                const aaravFigLabel = document.getElementById('aarav-fig-label');
                const aaravPoly = document.getElementById('aarav-elevation-poly');
                const aaravTypologySpec = document.getElementById('aarav-typology-spec');

                const aaravTypologyData = {
                    monolith: {
                        label: '[TYPOLOGY 01 // THE MONOLITH ENCLAVES]',
                        transform: 'translateY(0) scale(1)',
                        title: 'ARCHITECTURAL RATIONALE: ENVELOPE DENSITY',
                        study: 'TYPOLOGY 01 // ENVELOPE DENSITY',
                        desc: 'Illustrating spatial planning for masonry massing and central light courtyards. Triple-height internal light cores draw ambient illumination into living quarters while mitigating solar gain.',
                        points: ['· Triple-glazing thermal envelope', '· Structural vertical clear spans', '· High-efficiency facade shading fins']
                    },
                    terraces: {
                        label: '[TYPOLOGY 02 // THE ELEVATED TERRACES]',
                        transform: 'translateY(-12px) scale(1.05)',
                        title: 'ARCHITECTURAL RATIONALE: VERTICAL CLEARANCES',
                        study: 'TYPOLOGY 02 // VERTICAL CLEARANCES',
                        desc: 'Illustrating spatial planning for sheltered loggias, dual-aspect thermal glazing, and panoramic sightlines. Structural clear spans eliminate internal column interruptions.',
                        points: ['· Dual-aspect thermal loggias', '· Column-free living expanses', '· Integrated service conduits']
                    },
                    perimeter: {
                        label: '[TYPOLOGY 03 // THE PERIMETER GROUNDS]',
                        transform: 'translateX(-8px) scale(0.96)',
                        title: 'ARCHITECTURAL RATIONALE: ACOUSTIC BUFFERS',
                        study: 'TYPOLOGY 03 // ACOUSTIC BUFFERS',
                        desc: 'Illustrating spatial planning for privacy buffers and dedicated resident access. Subterranean ramps decouple residential circulation from access roads for acoustic tranquility.',
                        points: ['· Acoustic landscape berms', '· Subterranean private ingress', '· Discrete delivery routing']
                    }
                };

                aaravTypologyTabs.forEach(tab => {
                    addListener(tab, 'click', () => {
                        const typeKey = tab.getAttribute('data-typology') || 'monolith';
                        aaravTypologyTabs.forEach(t => {
                            t.classList.remove('active', 'border-2', 'border-[#D4A853]');
                            t.classList.add('border', 'border-[#223854]', 'bg-[#142236]/70');
                        });
                        tab.classList.add('active', 'border-2', 'border-[#D4A853]');
                        tab.classList.remove('border-[#223854]', 'bg-[#142236]/70');

                        const data = aaravTypologyData[typeKey] || aaravTypologyData.monolith;
                        if (aaravFigLabel) aaravFigLabel.textContent = data.label;
                        if (aaravPoly) aaravPoly.style.transform = data.transform;
                        if (aaravTypologySpec) {
                            aaravTypologySpec.innerHTML = '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 mb-2 border-b border-[#223854]">' +
                                '<span class="text-xs text-[#D4A853] font-bold">' + data.title + '</span>' +
                                '<span class="text-[10px] text-[#8EADC4]">' + data.study + '</span>' +
                                '</div>' +
                                '<p class="text-xs text-[#ECE7DF] leading-relaxed font-sans mb-3">' + data.desc + '</p>' +
                                '<div class="flex flex-wrap items-center gap-4 text-[10px] text-[#8EADC4]">' +
                                data.points.map(function(p) { return '<span>' + p + '</span>'; }).join('') +
                                '</div>';
                        }
                    });
                });

                // 3B. Spatial Dossier Inspector
                const aaravDossierTabs = document.querySelectorAll('.aarav-dossier-tab');
                const aaravDossierContent = document.getElementById('aarav-dossier-content');

                const aaravDossierData = {
                    envelope: {
                        title: 'ARCHITECTURAL RATIONALE: ENVELOPE DENSITY',
                        sheet: 'SHEET 01 // VOLUMETRIC ANALYSIS',
                        desc: 'Illustrating how high-value development platforms present architectural massing ratios and thermal insulation strategies. Clear diagrams convey volumetric balance and natural air convection without complex engineering jargon.',
                        points: ['· Triple-glazing thermal envelope', '· Structural vertical clear spans', '· High-efficiency facade shading fins']
                    },
                    solar: {
                        title: 'ARCHITECTURAL RATIONALE: DIURNAL SHADING',
                        sheet: 'SHEET 02 // SOLAR ORIENTATION',
                        desc: 'Carefully calculated deep window reveals and architectural overhangs shade glass expanses during peak summer sun angles while capturing lower winter rays for natural passive warmth.',
                        points: ['· Low-E insulated glazing', '· Micro-climate air cavities', '· Ambient shading fins']
                    },
                    acoustic: {
                        title: 'ARCHITECTURAL RATIONALE: ACOUSTIC ATTENUATION',
                        sheet: 'SHEET 03 // ACOUSTIC BUFFERS',
                        desc: 'Private resident security gatehouses and dedicated private subterranean ramps decouple residential circulation from perimeter roads, ensuring complete acoustic and visual privacy.',
                        points: ['· Dedicated private gatehouse', '· Landscaped acoustic berms', '· Secure private deliveries']
                    }
                };

                aaravDossierTabs.forEach(tab => {
                    addListener(tab, 'click', () => {
                        const sheetKey = tab.getAttribute('data-sheet') || 'envelope';
                        aaravDossierTabs.forEach(t => {
                            t.classList.remove('active', 'border-2', 'border-[#D4A853]');
                            t.classList.add('border', 'border-[#223854]', 'bg-[#142236]/70');
                        });
                        tab.classList.add('active', 'border-2', 'border-[#D4A853]');
                        tab.classList.remove('border-[#223854]', 'bg-[#142236]/70');

                        const sheet = aaravDossierData[sheetKey] || aaravDossierData.envelope;
                        if (aaravDossierContent) {
                            aaravDossierContent.innerHTML = '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 mb-2 border-b border-[#223854]">' +
                                '<span class="text-xs text-[#D4A853] font-bold">' + sheet.title + '</span>' +
                                '<span class="text-[10px] text-[#8EADC4]">' + sheet.sheet + '</span>' +
                                '</div>' +
                                '<p class="text-xs text-[#ECE7DF] leading-relaxed font-sans mb-3">' + sheet.desc + '</p>' +
                                '<div class="flex flex-wrap items-center gap-4 text-[10px] text-[#8EADC4]">' +
                                sheet.points.map(function(p) { return '<span>' + p + '</span>'; }).join('') +
                                '</div>';
                        }
                    });
                });

                // 4. The Spice Room Interactive Handlers
                // 4A. Menu Course Filter
                const spiceFilterButtons = document.querySelectorAll('.spice-menu-filter-btn');
                const spiceMenuItems = document.querySelectorAll('.spice-menu-item');

                spiceFilterButtons.forEach(btn => {
                    addListener(btn, 'click', () => {
                        const filter = btn.getAttribute('data-filter') || 'all';
                        spiceFilterButtons.forEach(b => {
                            b.classList.remove('active', 'bg-[#C24628]', 'text-[#FAF2EA]', 'border-[#C24628]');
                            b.classList.add('bg-[#260810]', 'text-[#DFBEB4]', 'border-[#521624]');
                        });
                        btn.classList.add('active', 'bg-[#C24628]', 'text-[#FAF2EA]', 'border-[#C24628]');
                        btn.classList.remove('bg-[#260810]', 'text-[#DFBEB4]', 'border-[#521624]');

                        spiceMenuItems.forEach(item => {
                            const course = item.getAttribute('data-course');
                            if (filter === 'all' || course === filter) {
                                item.classList.remove('hidden-filter');
                            } else {
                                item.classList.add('hidden-filter');
                            }
                        });
                    });
                });

                // 4B. Sample Reservation UX Demo
                let spiceParty = '2 Guests';
                let spiceSlot = 'Early Seating';
                const spicePartyButtons = document.querySelectorAll('.spice-party-btn');
                const spiceSlotButtons = document.querySelectorAll('.spice-slot-btn');
                const spiceDemoStatus = document.getElementById('spice-demo-status');
                const spiceTestBookingBtn = document.getElementById('spice-test-booking-btn');
                const spiceDemoFeedback = document.getElementById('spice-demo-feedback');

                spicePartyButtons.forEach(btn => {
                    addListener(btn, 'click', () => {
                        spicePartyButtons.forEach(b => {
                            b.classList.remove('active', 'bg-[#C24628]', 'text-white');
                            b.classList.add('bg-[#1C060C]', 'text-[#DFBEB4]');
                        });
                        btn.classList.add('active', 'bg-[#C24628]', 'text-white');
                        btn.classList.remove('bg-[#1C060C]', 'text-[#DFBEB4]');
                        spiceParty = btn.getAttribute('data-value') || btn.textContent.trim();
                        if (spiceDemoStatus) spiceDemoStatus.textContent = '[SAMPLE SELECTION: ' + spiceParty + ' · ' + spiceSlot + ']';
                    });
                });

                spiceSlotButtons.forEach(btn => {
                    addListener(btn, 'click', () => {
                        spiceSlotButtons.forEach(b => {
                            b.classList.remove('active', 'bg-[#C24628]', 'text-white');
                            b.classList.add('bg-[#1C060C]', 'text-[#DFBEB4]');
                        });
                        btn.classList.add('active', 'bg-[#C24628]', 'text-white');
                        btn.classList.remove('bg-[#1C060C]', 'text-[#DFBEB4]');
                        spiceSlot = btn.getAttribute('data-value') || btn.textContent.trim();
                        if (spiceDemoStatus) spiceDemoStatus.textContent = '[SAMPLE SELECTION: ' + spiceParty + ' · ' + spiceSlot + ']';
                    });
                });

                if (spiceTestBookingBtn && spiceDemoFeedback) {
                    addListener(spiceTestBookingBtn, 'click', () => {
                        spiceDemoFeedback.classList.remove('hidden');
                    });
                }

// 3. Curatorial Design Lens Toggle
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
                                lensBtn.className = 'tactile-control px-3 py-1.5 rounded-lg text-xs font-bold tracking-wider uppercase border border-blue-600 bg-blue-600 text-white shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-colors';
                            }
                            if (mobileLensBtn) {
                                mobileLensBtn.textContent = 'Lens: ON';
                                mobileLensBtn.className = 'tactile-control text-[10px] font-mono px-2.5 py-1 rounded bg-blue-600 text-white font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600';
                            }
                        } else {
                            stageContainer.classList.remove('show-lens');
                            if (lensBtn) {
                                lensBtn.innerHTML = '<span>Lens: OFF</span>';
                                lensBtn.className = 'tactile-control px-3 py-1.5 rounded-lg text-xs font-bold tracking-wider uppercase border border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-colors';
                            }
                            if (mobileLensBtn) {
                                mobileLensBtn.textContent = 'Lens: OFF';
                                mobileLensBtn.className = 'tactile-control text-[10px] font-mono px-2.5 py-1 rounded bg-white border border-slate-200 text-slate-700 font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600';
                            }
                        }
                    };

                    if (lensBtn) addListener(lensBtn, 'click', toggleLens);
                    if (mobileLensBtn) addListener(mobileLensBtn, 'click', toggleLens);
                }

                // 4. Lower Sections Staggered Spatial Reveals (IntersectionObserver)
                if ('IntersectionObserver' in window) {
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
                            el.style.transitionDelay = ((index % 3) * 90) + 'ms';
                            observer.observe(el);
                        });

                        window.__veloraModernCleanups.push(() => observer.disconnect());
                    }
                } else {
                    document.querySelectorAll('.spatial-reveal-item').forEach(el => el.classList.add('revealed'));
                }

                // 5. Restrained Native Scroll Parallax (Desktop Only & Reduced Motion Safe)
                const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                if (!prefersReducedMotion && window.innerWidth >= 1024 && stageContainer) {
                    const exhibitionStage = document.getElementById('exhibition-stage');
                    let rafPending = false;

                    const handleScroll = () => {
                        if (!rafPending && exhibitionStage) {
                            rafPending = true;
                            requestAnimationFrame(() => {
                                const rect = exhibitionStage.getBoundingClientRect();
                                if (rect.bottom > 0 && rect.top < window.innerHeight) {
                                    const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
                                    const offset = Math.min(Math.max((progress - 0.5) * 28, -14), 14);
                                    stageContainer.style.transform = 'translateY(' + offset.toFixed(1) + 'px)';
                                }
                                rafPending = false;
                            });
                        }
                    };

                    addListener(window, 'scroll', handleScroll, { passive: true });
                    window.__veloraModernCleanups.push(() => {
                        if (stageContainer) stageContainer.style.transform = '';
                    });
                }

                // 6. Mobile Navigation Drawer
                const mobileMenuBtn = document.getElementById('modern-mobile-menu-btn');
                const mobileCloseBtn = document.getElementById('modern-mobile-close-btn');
                const mobileDrawer = document.getElementById('modern-mobile-drawer');

                if (mobileMenuBtn && mobileDrawer) {
                    const toggleDrawer = (open) => {
                        mobileDrawer.classList.toggle('hidden', !open);
                        mobileMenuBtn.setAttribute('aria-expanded', String(open));
                        if (open) {
                            document.body.style.overflow = 'hidden';
                        } else {
                            document.body.style.overflow = '';
                        }
                    };

                    addListener(mobileMenuBtn, 'click', () => toggleDrawer(mobileDrawer.classList.contains('hidden')));
                    if (mobileCloseBtn) addListener(mobileCloseBtn, 'click', () => toggleDrawer(false));

                    document.querySelectorAll('.modern-mobile-link').forEach(link => {
                        addListener(link, 'click', () => toggleDrawer(false));
                    });

                    addListener(document, 'keydown', (e) => {
                        if (e.key === 'Escape' && !mobileDrawer.classList.contains('hidden')) {
                            toggleDrawer(false);
                            mobileMenuBtn.focus();
                        }
                    });
                }

                // 7. Commission Contact Form Async Submission
                const form = document.getElementById('modern-commission-form');
                const submitBtn = document.getElementById('modern-submit-btn');
                const feedback = document.getElementById('modern-form-feedback');

                if (form && submitBtn && feedback) {
                    addListener(form, 'submit', async (e) => {
                        e.preventDefault();

                        const nameInput = document.getElementById('modern-name');
                        const businessInput = document.getElementById('modern-business');
                        const emailInput = document.getElementById('modern-email');
                        const phoneInput = document.getElementById('modern-phone');
                        const scopeInput = document.getElementById('modern-scope');
                        const msgInput = document.getElementById('modern-message');
                        const honeypot = document.getElementById('modern-website_url');

                        if (honeypot && honeypot.value) return; // bot reject

                        if (!nameInput.value.trim() || !businessInput.value.trim() || !emailInput.value.trim() || !phoneInput.value.trim()) {
                            feedback.className = 'p-4 rounded-xl text-xs font-semibold bg-rose-100 text-rose-800 border border-rose-200 block';
                            feedback.textContent = 'Please fill in all required fields (Name, Business, Email, and Phone).';
                            return;
                        }

                        submitBtn.disabled = true;
                        const originalText = submitBtn.innerHTML;
                        submitBtn.innerHTML = '<span>Transmitting Brief...</span>';

                        try {
                            const res = await fetch('/api/contact', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({
                                    name: nameInput.value.trim(),
                                    business: businessInput.value.trim(),
                                    email: emailInput.value.trim(),
                                    phone: phoneInput.value.trim(),
                                    services: [scopeInput.value],
                                    message: msgInput ? msgInput.value.trim() : ''
                                })
                            });

                            const data = await res.json();

                            if (res.ok && data.success) {
                                feedback.className = 'p-4 rounded-xl text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200 block';
                                feedback.textContent = 'Brief received. We will review your project details and follow up directly.';
                                form.reset();
                            } else {
                                feedback.className = 'p-4 rounded-xl text-xs font-semibold bg-rose-100 text-rose-800 border border-rose-200 block';
                                feedback.textContent = data.error || 'Submission failed. Please call our direct studio line +91 73037 33735.';
                            }
                        } catch (err) {
                            feedback.className = 'p-4 rounded-xl text-xs font-semibold bg-rose-100 text-rose-800 border border-rose-200 block';
                            feedback.textContent = 'Network communication error. Please message us via WhatsApp (+91 73037 33735).';
                        } finally {
                            submitBtn.disabled = false;
                            submitBtn.innerHTML = originalText;
                        }
                    });
                }
            };

            window.cleanupModernInteractions = function() {
                if (window.__veloraModernCleanups) {
                    window.__veloraModernCleanups.forEach(fn => {
                        try { fn(); } catch (e) {}
                    });
                    window.__veloraModernCleanups = [];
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
