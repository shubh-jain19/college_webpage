// Shared page components. Markup is inserted before the page-specific behavior initializes.
const headerMarkup = "<header class=\"fixed top-0 inset-x-0 z-50 glass-header\">\n        <!-- Top Accreditation & Helpline Strip -->\n        <div class=\"hidden md:block bg-royal-900/90 border-b border-white/5 text-xs text-slate-300\">\n            <div class=\"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between\">\n                <div class=\"flex items-center gap-4\">\n                    <span class=\"inline-flex items-center gap-1.5 text-saffron-400 font-semibold\">\n                        <i class=\"fa-solid fa-certificate\"></i> NAAC 'A+' Accredited Institute\n                    </span>\n                    <span class=\"text-white/20\">|</span>\n                    <span>Approved by AICTE, PCI & BCI • Affiliated to RGPV & DAVV</span>\n                </div>\n                <div class=\"flex items-center gap-5\">\n                    <span><i class=\"fa-solid fa-location-dot text-cyan-400 mr-1\"></i> Khandwa Road, Indore (M.P.)</span>\n                    <a href=\"tel:+918878339258\" class=\"hover:text-saffron-400 transition-colors\">\n                        <i class=\"fa-solid fa-phone text-saffron-400 mr-1\"></i> T&P Cell: +91 88783 39258\n                    </a>\n                </div>\n            </div>\n        </div>\n\n        <!-- Main Nav Bar -->\n        <div class=\"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8\">\n            <div class=\"flex items-center justify-between h-20\">\n                <!-- CDGI Brand Emblem -->\n                <a href=\"index.html\" class=\"flex items-center gap-3.5 group focus:outline-none\">\n                    <div class=\"w-14 h-14 rounded-xl overflow-hidden bg-white/5 flex items-center justify-center shadow-lg shadow-saffron-500/10 group-hover:scale-105 transition-transform\">\n                        <img src=\"assets/cdgi-logo.png\" alt=\"Chameli Devi Group of Institutions logo\" class=\"w-full h-full object-contain\">\n                    </div>\n                    <div>\n                        <span class=\"font-display font-extrabold text-base sm:text-lg text-white tracking-tight block leading-tight\">\n                            Chameli Devi Group of Institutions\n                        </span>\n                        <span class=\"text-[11px] font-semibold uppercase tracking-widest text-cyan-400 block\">\n                            Indore • Estd. 2006 • NAAC A+\n                        </span>\n                    </div>\n                </a>\n\n                <!-- Desktop Links -->\n                <nav class=\"hidden lg:flex items-center gap-7 text-sm font-medium text-slate-200\">\n                    <a href=\"institutes.html\" class=\"hover:text-saffron-400 transition-colors\">Institutes</a>\n                    <a href=\"programs.html\" class=\"hover:text-saffron-400 transition-colors\">Programs</a>\n                    <a href=\"placements.html\" class=\"hover:text-saffron-400 transition-colors\">Placements</a>\n                    <a href=\"campus.html\" class=\"hover:text-saffron-400 transition-colors\">Campus Life</a>\n                    <a href=\"scholarships.html\" class=\"hover:text-saffron-400 transition-colors\">Scholarships</a>\n                </nav>\n\n                <!-- Desktop Action Buttons -->\n                <div class=\"hidden lg:flex items-center gap-3.5\">\n                    <button onclick=\"openTourModal()\" class=\"px-4 py-2.5 rounded-xl border border-white/15 hover:border-cyan-400/50 hover:bg-white/5 text-xs font-semibold text-cyan-300 transition-all cursor-pointer flex items-center gap-2\">\n                        <i class=\"fa-solid fa-street-view\"></i> Campus Tour\n                    </button>\n                    <button onclick=\"openApplyModal()\" class=\"px-5 py-2.5 rounded-xl bg-gradient-to-r from-saffron-400 to-saffron-500 hover:from-saffron-300 hover:to-saffron-400 text-royal-950 font-display font-bold text-sm shadow-lg shadow-saffron-500/25 transform hover:-translate-y-0.5 transition-all cursor-pointer\">\n                        Apply Now <i class=\"fa-solid fa-arrow-right ml-1 text-xs\"></i>\n                    </button>\n                </div>\n\n                <!-- Mobile Menu Toggle -->\n                <button id=\"mobile-menu-btn\" aria-label=\"Toggle Menu\" class=\"lg:hidden p-3 rounded-xl text-slate-200 hover:bg-white/10 transition-colors\">\n                    <i id=\"mobile-menu-icon\" class=\"fa-solid fa-bars text-xl\"></i>\n                </button>\n            </div>\n        </div>\n\n        <!-- Mobile Dropdown Drawer -->\n        <div id=\"mobile-menu\" class=\"hidden lg:hidden bg-royal-900/95 backdrop-blur-xl border-t border-white/10 px-4 pt-3 pb-6 space-y-2\">\n            <a href=\"institutes.html\" class=\"mobile-link block px-4 py-3 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-saffron-400\">4 Constituent Institutes</a>\n            <a href=\"programs.html\" class=\"mobile-link block px-4 py-3 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-saffron-400\">Course Explorer</a>\n            <a href=\"placements.html\" class=\"mobile-link block px-4 py-3 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-saffron-400\">Placements & Recruiters</a>\n            <a href=\"campus.html\" class=\"mobile-link block px-4 py-3 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-saffron-400\">Campus Infrastructure</a>\n            <a href=\"scholarships.html\" class=\"mobile-link block px-4 py-3 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-saffron-400\">Scholarships & Admissions</a>\n            <div class=\"pt-3 flex flex-col sm:flex-row gap-3\">\n                <button onclick=\"openTourModal()\" class=\"w-full py-3 rounded-xl border border-cyan-400/40 text-cyan-300 font-semibold text-sm cursor-pointer\">\n                    <i class=\"fa-solid fa-street-view mr-1.5\"></i> Virtual Campus Tour\n                </button>\n                <button onclick=\"openApplyModal()\" class=\"w-full py-3 rounded-xl bg-saffron-400 text-royal-950 font-bold text-sm cursor-pointer\">\n                    Apply for Admission <i class=\"fa-solid fa-arrow-right ml-1\"></i>\n                </button>\n            </div>\n        </div>\n    </header>";
const footerMarkup = "<footer class=\"bg-royal-950 text-slate-300 pt-16 pb-10 border-t border-white/10\">\n        <div class=\"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8\">\n            <div class=\"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10\">\n                \n                <!-- Brand & Address -->\n                <div class=\"lg:col-span-5 space-y-4\">\n                    <div class=\"flex items-center gap-3\">\n                        <img src=\"assets/cdgi-logo.png\" alt=\"Chameli Devi Group of Institutions logo\" class=\"w-12 h-12 rounded-xl object-contain bg-white/5\">\n                        <div>\n                            <span class=\"font-display font-extrabold text-lg text-white block leading-tight\">Chameli Devi Group of Institutions</span>\n                            <span class=\"text-[11px] font-semibold uppercase tracking-widest text-saffron-400\">Indore, Madhya Pradesh • NAAC A+</span>\n                        </div>\n                    </div>\n                    <p class=\"text-sm text-slate-400 leading-relaxed\">\n                        A premier multidisciplinary educational group approved by AICTE, PCI & BCI and affiliated to RGPV Bhopal & DAVV Indore.\n                    </p>\n                    <div class=\"space-y-1.5 text-sm text-slate-300\">\n                        <p><i class=\"fa-solid fa-location-dot text-saffron-400 w-5\"></i> Gram Umrikheda, Near Toll Booth, Khandwa Road, Indore, M.P. 452020</p>\n                        <p><i class=\"fa-solid fa-phone text-cyan-400 w-5\"></i> +91 88783 39258 (T&P Cell)</p>\n                        <p><i class=\"fa-solid fa-envelope text-saffron-400 w-5\"></i> info@cdgi.edu.in • head.placement@cdgi.edu.in</p>\n                    </div>\n                </div>\n\n                <!-- Constituent Institutes -->\n                <div class=\"lg:col-span-3 space-y-3\">\n                    <h4 class=\"font-display font-bold text-white text-xs uppercase tracking-wider\">Constituent Institutes</h4>\n                    <ul class=\"space-y-2 text-sm text-slate-400\">\n                        <li><a href=\"institutes.html\" class=\"hover:text-saffron-400 transition-colors\">CDGI (Engineering & Tech)</a></li>\n                        <li><a href=\"institutes.html\" class=\"hover:text-saffron-400 transition-colors\">CDIP (Institute of Pharmacy)</a></li>\n                        <li><a href=\"institutes.html\" class=\"hover:text-saffron-400 transition-colors\">CDIPS (Professional Studies)</a></li>\n                        <li><a href=\"institutes.html\" class=\"hover:text-saffron-400 transition-colors\">CDIL (Institute of Law)</a></li>\n                    </ul>\n                </div>\n\n                <!-- Admissions & Newsletter -->\n                <div class=\"lg:col-span-4 space-y-4\">\n                    <h4 class=\"font-display font-bold text-white text-xs uppercase tracking-wider\">Admissions & Prospectus</h4>\n                    <p class=\"text-sm text-slate-400\">\n                        Enter your email to receive the official CDGI Indore Digital Brochure & Fee Structure.\n                    </p>\n                    <form id=\"brochure-form\" class=\"flex flex-col sm:flex-row gap-2\">\n                        <input \n                            type=\"email\" \n                            required \n                            placeholder=\"student@email.com\" \n                            class=\"w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-saffron-400\"\n                        >\n                        <button type=\"submit\" class=\"px-5 py-2.5 rounded-xl bg-saffron-400 hover:bg-saffron-300 text-royal-950 font-display font-bold text-sm transition-colors whitespace-nowrap cursor-pointer\">\n                            Get Brochure\n                        </button>\n                    </form>\n                </div>\n\n            </div>\n\n            <div class=\"pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500\">\n                <p>&copy; 2026 Chameli Devi Group of Institutions (CDGI), Indore. All rights reserved.</p>\n                <p>NAAC 'A+' Accredited • AICTE | PCI | BCI | RGPV | DAVV</p>\n            </div>\n        </div>\n    </footer>";
const modalsMarkup = "<!-- =====================================================================\n         MODALS & NON-BLOCKING TOAST NOTIFICATIONS\n    ====================================================================== -->\n\n    <!-- 1. ADMISSION INQUIRY / APPLY NOW MODAL -->\n    <div id=\"apply-modal\" class=\"modal-backdrop fixed inset-0 z-50 bg-royal-950/85 backdrop-blur-md flex items-center justify-center p-4\">\n        <div class=\"modal-box bg-royal-900 border border-white/15 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative text-white max-h-[92vh] overflow-y-auto\">\n            <button onclick=\"closeModal('apply-modal')\" aria-label=\"Close Modal\" class=\"absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-slate-200 flex items-center justify-center transition-colors cursor-pointer\">\n                <i class=\"fa-solid fa-xmark\"></i>\n            </button>\n\n            <span class=\"px-3 py-1 rounded-full bg-saffron-400/20 text-saffron-400 text-xs font-bold uppercase\">CDGI Indore Admissions</span>\n            <h3 class=\"font-display font-extrabold text-2xl text-white mt-2\">Apply / Request Counseling</h3>\n            <p class=\"text-xs sm:text-sm text-slate-300 mt-1 mb-5\">\n                Submit your details to connect with our Indore Admissions Cell for merit scholarships, JEE/CMAT/CLAT counseling, and campus visits.\n            </p>\n\n            <form id=\"apply-form\" class=\"space-y-4\">\n                <div class=\"grid grid-cols-1 sm:grid-cols-2 gap-4\">\n                    <div>\n                        <label class=\"block text-xs font-semibold text-slate-300 mb-1\">Full Name *</label>\n                        <input type=\"text\" required placeholder=\"e.g., Rohan Verma\" class=\"w-full px-4 py-2.5 rounded-xl bg-royal-950 border border-white/15 text-sm text-white focus:outline-none focus:border-saffron-400\">\n                    </div>\n                    <div>\n                        <label class=\"block text-xs font-semibold text-slate-300 mb-1\">Mobile Number *</label>\n                        <input type=\"tel\" required placeholder=\"+91 98XXX XXXXX\" class=\"w-full px-4 py-2.5 rounded-xl bg-royal-950 border border-white/15 text-sm text-white focus:outline-none focus:border-saffron-400\">\n                    </div>\n                </div>\n\n                <div>\n                    <label class=\"block text-xs font-semibold text-slate-300 mb-1\">Email Address *</label>\n                    <input type=\"email\" required placeholder=\"student@example.com\" class=\"w-full px-4 py-2.5 rounded-xl bg-royal-950 border border-white/15 text-sm text-white focus:outline-none focus:border-saffron-400\">\n                </div>\n\n                <div>\n                    <label class=\"block text-xs font-semibold text-slate-300 mb-1\">Preferred Program / Institute *</label>\n                    <select id=\"apply-course-select\" class=\"w-full px-4 py-2.5 rounded-xl bg-royal-950 border border-white/15 text-sm text-white focus:outline-none focus:border-saffron-400\">\n                        <option>B.Tech — Computer Science & Engineering (CDGI)</option>\n                        <option>B.Tech — AI & Data Science / AI & ML (CDGI)</option>\n                        <option>B.Tech — IT / ECE / Mechanical / Civil (CDGI)</option>\n                        <option>M.Tech (CSE / Data Science) / MCA (CDGI)</option>\n                        <option>B.Pharma / D.Pharma / M.Pharma (CDIP)</option>\n                        <option>BBA / BCA / B.Com (CDIPS)</option>\n                        <option>MBA — Full-Time / Marketing / Finance (CDIPS)</option>\n                        <option>BA LL.B / BBA LL.B / LL.B Hons / LL.M (CDIL)</option>\n                    </select>\n                </div>\n\n                <div>\n                    <label class=\"block text-xs font-semibold text-slate-300 mb-1\">City / District</label>\n                    <input type=\"text\" placeholder=\"e.g., Indore, Dewas, Ujjain, Bhopal\" class=\"w-full px-4 py-2.5 rounded-xl bg-royal-950 border border-white/15 text-sm text-white focus:outline-none focus:border-saffron-400\">\n                </div>\n\n                <button type=\"submit\" class=\"w-full py-3.5 rounded-xl bg-gradient-to-r from-saffron-400 to-saffron-500 hover:from-saffron-300 hover:to-saffron-400 text-royal-950 font-display font-bold text-sm shadow-lg shadow-saffron-500/25 cursor-pointer mt-2\">\n                    Submit Admission Inquiry <i class=\"fa-solid fa-paper-plane ml-1.5\"></i>\n                </button>\n            </form>\n        </div>\n    </div>\n\n    <!-- 2. COURSE SYLLABUS & ELIGIBILITY MODAL -->\n    <div id=\"course-modal\" class=\"modal-backdrop fixed inset-0 z-50 bg-royal-950/85 backdrop-blur-md flex items-center justify-center p-4\">\n        <div class=\"modal-box bg-royal-900 border border-white/15 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative text-white max-h-[90vh] overflow-y-auto\">\n            <button onclick=\"closeModal('course-modal')\" aria-label=\"Close Modal\" class=\"absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-slate-200 flex items-center justify-center transition-colors cursor-pointer\">\n                <i class=\"fa-solid fa-xmark\"></i>\n            </button>\n            <div id=\"course-modal-content\">\n                <!-- Injected dynamically via JS -->\n            </div>\n        </div>\n    </div>\n\n    <!-- 3. INTERACTIVE CAMPUS TOUR MODAL -->\n    <div id=\"tour-modal\" class=\"modal-backdrop fixed inset-0 z-50 bg-royal-950/90 backdrop-blur-md flex items-center justify-center p-4\">\n        <div class=\"modal-box bg-royal-900 border border-white/15 rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl relative text-white\">\n            <div class=\"flex items-center justify-between px-6 py-4 border-b border-white/10\">\n                <div class=\"flex items-center gap-2.5\">\n                    <span class=\"w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping\"></span>\n                    <h3 class=\"font-display font-bold text-base sm:text-lg\">CDGI Indore Campus Highlights</h3>\n                </div>\n                <button onclick=\"closeModal('tour-modal')\" aria-label=\"Close Tour\" class=\"w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer\">\n                    <i class=\"fa-solid fa-xmark\"></i>\n                </button>\n            </div>\n\n            <div class=\"relative h-72 sm:h-96 overflow-hidden\">\n                <img \n                    id=\"tour-img\"\n                    src=\"https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80\" \n                    onerror=\"this.src='https://placehold.co/1000x600/0F1D3A/FBBF24?text=CDGI+Central+Library'\"\n                    alt=\"CDGI Campus Landmark\" \n                    class=\"w-full h-full object-cover transition-all duration-500\"\n                >\n                <div class=\"absolute inset-0 bg-gradient-to-t from-royal-950 via-royal-950/35 to-transparent\"></div>\n                <div class=\"absolute bottom-5 left-6 right-6\">\n                    <span id=\"tour-tag\" class=\"px-3 py-1 rounded-full bg-saffron-400 text-royal-950 text-xs font-extrabold uppercase\">1 / 4 • Knowledge Hub</span>\n                    <h4 id=\"tour-heading\" class=\"font-display font-bold text-2xl mt-2\">Central Digital Library (29,526+ Volumes)</h4>\n                    <p id=\"tour-text\" class=\"text-xs sm:text-sm text-slate-200 mt-1\">Equipped with 5,768+ titles, national/international e-journals, and 24/7 campus-wide Wi-Fi access.</p>\n                </div>\n            </div>\n\n            <div class=\"p-4 sm:p-5 bg-royal-950 flex flex-wrap items-center justify-between gap-3\">\n                <div class=\"flex flex-wrap gap-2\">\n                    <button onclick=\"setTourSlide(0)\" class=\"tour-btn px-3.5 py-2 rounded-xl text-xs font-bold bg-saffron-400 text-royal-950 cursor-pointer\">1. Central Library</button>\n                    <button onclick=\"setTourSlide(1)\" class=\"tour-btn px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/10 text-slate-200 hover:bg-white/20 cursor-pointer\">2. Labs & Moot Court</button>\n                    <button onclick=\"setTourSlide(2)\" class=\"tour-btn px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/10 text-slate-200 hover:bg-white/20 cursor-pointer\">3. Pool, Gym & Sports</button>\n                    <button onclick=\"setTourSlide(3)\" class=\"tour-btn px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/10 text-slate-200 hover:bg-white/20 cursor-pointer\">4. Hostels & Bus Fleet</button>\n                </div>\n                <button onclick=\"closeModal('tour-modal'); openApplyModal();\" class=\"px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-royal-950 font-bold text-xs cursor-pointer\">\n                    Schedule Campus Visit <i class=\"fa-solid fa-arrow-right ml-1\"></i>\n                </button>\n            </div>\n        </div>\n    </div>\n\n    <!-- Custom Toast Notification -->\n    <div id=\"toast\" class=\"fixed bottom-6 right-6 z-50 transform translate-y-24 opacity-0 transition-all duration-300 pointer-events-none\">\n        <div class=\"bg-royal-900 text-white border border-saffron-400/50 shadow-2xl rounded-2xl px-5 py-4 flex items-center gap-3.5 max-w-sm\">\n            <div class=\"w-9 h-9 rounded-xl bg-cyan-400/20 text-cyan-400 flex items-center justify-center flex-shrink-0\">\n                <i class=\"fa-solid fa-circle-check\"></i>\n            </div>\n            <p id=\"toast-msg\" class=\"text-sm font-medium leading-snug\"></p>\n        </div>\n    </div>";

// Course catalog and campus-tour data.
const cdgiCourses = [
            {
                id: 1,
                stream: 'engineering',
                institute: 'CDGI • School of Engineering',
                badgeColor: 'bg-saffron-400/15 text-saffron-400',
                title: 'B.Tech in Computer Science & Engineering (CSE)',
                duration: '4 Years • Full-Time • RGPV Affiliated',
                eligibility: '10+2 with Physics, Chemistry & Mathematics (PCM) + JEE Main / MP DTE Counseling',
                description: 'Core computer science curriculum integrated with Zensar ESD training, Microsoft Student Community workshops, Cloud Computing, and full-stack software engineering.',
                highlights: ['AICTE Approved & NAAC A+ Accredited', 'Zensar ESD & Microsoft Azure Certification Tracks', 'Top recruiters: Infosys, TCS, Wipro, Cognizant, Capgemini']
            },
            {
                id: 2,
                stream: 'engineering',
                institute: 'CDGI • School of Engineering',
                badgeColor: 'bg-saffron-400/15 text-saffron-400',
                title: 'B.Tech in AI & Data Science / AI & Machine Learning',
                duration: '4 Years • Full-Time • RGPV Affiliated',
                eligibility: '10+2 (PCM) + JEE Main / MP DTE Counseling',
                description: 'Specialized undergraduate degrees focusing on Deep Learning, Neural Networks, Big Data Analytics, Natural Language Processing, and Computer Vision.',
                highlights: ['Dedicated AI & Data Analytics Computing Labs', 'Real-world capstone projects & hackathons', '10,000+ hours of T&P technical aptitude readiness']
            },
            {
                id: 3,
                stream: 'engineering',
                institute: 'CDGI • School of Engineering',
                badgeColor: 'bg-saffron-400/15 text-saffron-400',
                title: 'B.Tech in IT, ECE, Mechanical & Civil Engineering',
                duration: '4 Years • Full-Time • RGPV Affiliated',
                eligibility: '10+2 (PCM) + JEE Main / Lateral Entry Diploma',
                description: 'Comprehensive core engineering branches featuring VLSI & Embedded labs, CAD/CAM robotics workshops, structural testing labs, and core placements with L&T and Capgemini.',
                highlights: ['Advanced Heavy Machinery & Electronics Labs', 'Industrial visits across Pithampur & Indore hubs', 'Strong core engineering & IT placement support']
            },
            {
                id: 4,
                stream: 'engineering',
                institute: 'CDGI • Postgraduate Computing',
                badgeColor: 'bg-saffron-400/15 text-saffron-400',
                title: 'M.Tech (CSE & Data Science) & MCA',
                duration: '2 Years • Postgraduate • RGPV Affiliated',
                eligibility: 'B.E./B.Tech (for M.Tech) or BCA/B.Sc IT/Math (for MCA)',
                description: 'Advanced postgraduate programs designed for research excellence, enterprise software architecture, and rapid career placement in global IT firms.',
                highlights: ['Research publications & thesis mentorship', 'Direct participation in 230+ annual campus drives', 'Merit & GATE scholarship assistance']
            },
            {
                id: 5,
                stream: 'pharmacy',
                institute: 'CDIP • Institute of Pharmacy',
                badgeColor: 'bg-cyan-400/15 text-cyan-300',
                title: 'B.Pharma & D.Pharma (Pharmacy Council Approved)',
                duration: '4 Years (B.Pharma) • 2 Years (D.Pharma)',
                eligibility: '10+2 with Physics, Chemistry & Biology/Mathematics (PCB/PCM)',
                description: 'Approved by PCI New Delhi and affiliated to RGPV Bhopal, preparing pharmaceutical scientists, clinical pharmacists, and quality assurance specialists.',
                highlights: ['Modern Pharmaceutics, Pharmacology & Chemistry Labs', 'Medicinal Herbal Garden & Drug Testing Instrumentation', 'Industrial training in Indore & Pithampur pharma clusters']
            },
            {
                id: 6,
                stream: 'pharmacy',
                institute: 'CDIP • Institute of Pharmacy',
                badgeColor: 'bg-cyan-400/15 text-cyan-300',
                title: 'M.Pharma in Pharmaceutics',
                duration: '2 Years • Postgraduate • PCI & RGPV',
                eligibility: 'B.Pharma degree with valid GPAT / Qualifying Score',
                description: 'Postgraduate specialization in novel drug delivery systems, formulation development, biopharmaceutics, and regulatory affairs.',
                highlights: ['Dedicated postgraduate formulation research lab', 'Guidance for GPAT & doctoral research pathways', 'Collaborations with leading pharmaceutical R&D labs']
            },
            {
                id: 7,
                stream: 'management',
                institute: 'CDIPS • Professional Studies',
                badgeColor: 'bg-saffron-400/15 text-saffron-400',
                title: 'MBA (Full-Time, Marketing & Financial Administration)',
                duration: '2 Years • AICTE & DAVV Indore',
                eligibility: 'Graduation in any discipline + CMAT / MP DTE Counseling',
                description: 'Affiliated with DAVV Indore, developing strategic managers and startup founders with specializations in Marketing, Finance, HR, and Business Analytics.',
                highlights: ['20–25% Entrepreneurship & Incubation mentoring', 'Case-study pedagogy, corporate conclaves & live internships', 'Strong placement record across BFSI, Consulting & FMCG']
            },
            {
                id: 8,
                stream: 'management',
                institute: 'CDIPS • Professional Studies',
                badgeColor: 'bg-saffron-400/15 text-saffron-400',
                title: 'BBA (General & Foreign Trade), BCA & B.Com',
                duration: '3 Years • Undergraduate • DAVV Indore',
                eligibility: '10+2 in any stream from a recognized board',
                description: 'Career-oriented undergraduate degrees in Business Administration, Foreign Trade, Computer Applications, and Commerce affiliated to DAVV Indore.',
                highlights: ['Specialized BBA Foreign Trade export-import modules', 'BCA hands-on coding & database labs', 'Merit scholarships up to 50% tuition waiver']
            },
            {
                id: 9,
                stream: 'law',
                institute: 'CDIL • Institute of Law',
                badgeColor: 'bg-cyan-400/15 text-cyan-300',
                title: 'BA LL.B. Hons & BBA LL.B. Hons (5-Year Integrated)',
                duration: '5 Years • BCI Approved & DAVV Indore',
                eligibility: '10+2 in any stream (Min. 45% General / 40% SC-ST) • CLAT / Merit',
                description: 'Five-year integrated honors law programs blending humanities or corporate management with constitutional, criminal, and corporate jurisprudence.',
                highlights: ['Bar Council of India (BCI) Approved', 'State-of-the-art Moot Court Hall & Legal Aid Clinic', 'Internships at MP High Court Indore Bench & corporate law firms']
            },
            {
                id: 10,
                stream: 'law',
                institute: 'CDIL • Institute of Law',
                badgeColor: 'bg-cyan-400/15 text-cyan-300',
                title: 'LL.B. Hons (3 Years) & LL.M. Postgraduate',
                duration: '3 Years (LL.B.) • 1/2 Years (LL.M.)',
                eligibility: 'Graduation (for LL.B. Hons) • LL.B. Degree (for LL.M.)',
                description: 'Rigorous professional legal training and postgraduate legal research under experienced jurists and practicing advocates.',
                highlights: ['Rich Law Library with SCC Online & AIR journals', 'National Moot Court & Parliamentary Debate competitions', 'Dedicated judicial services & corporate legal career cell']
            }
        ];

const tourData = [
            {
                tag: '1 / 4 • Knowledge Hub',
                heading: 'Central Digital Library (29,526+ Volumes)',
                text: 'Equipped with 5,768+ titles, national/international e-journals, and 24/7 campus-wide Wi-Fi access.',
                img: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80'
            },
            {
                tag: '2 / 4 • Academic & Research',
                heading: 'Advanced Engineering, Pharmacy Labs & Moot Court',
                text: 'Specialized AI computing clusters, PCI-approved pharmaceutics labs, and BCI-standard Moot Court halls.',
                img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80'
            },
            {
                tag: '3 / 4 • Recreation & Athletics',
                heading: 'Swimming Pool with Jacuzzi, Gym & Sports Grounds',
                text: 'Olympic-grade swimming pool with Jacuzzi, modern gymnasium, Cricket & Football grounds, plus Badminton, Snooker & Table Tennis.',
                img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80'
            },
            {
                tag: '4 / 4 • Residential & Transit',
                heading: 'In-Campus Hostels & Multi-Route Indore Bus Fleet',
                text: 'Separate Boys & Girls hostels, UCO Bank ATM, Health Center, Auditorium, and safe buses across Indore.',
                img: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80'
            }
        ];

const headerMount = document.querySelector('[data-component="header"]');
const footerMount = document.querySelector('[data-component="footer"]');
const modalsMount = document.querySelector('[data-component="modals"]');

if (headerMount) headerMount.innerHTML = headerMarkup;
if (footerMount) footerMount.innerHTML = footerMarkup;
if (modalsMount) modalsMount.innerHTML = modalsMarkup;

function addBackToHomeLink() {
    const main = document.querySelector('main');
    const pageName = window.location.pathname.split('/').pop().toLowerCase();
    if (!main || pageName === '' || pageName === 'index.html') return;

    const wrapper = document.createElement('div');
    wrapper.className = 'relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28 -mb-8';
    const link = document.createElement('a');
    link.href = 'index.html';
    link.className = 'inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-cyan-400/40 hover:bg-white/10 hover:text-cyan-300';
    const icon = document.createElement('i');
    icon.className = 'fa-solid fa-arrow-left text-xs';
    icon.setAttribute('aria-hidden', 'true');
    link.append(icon, document.createTextNode('Back to Home'));
    wrapper.append(link);
    main.prepend(wrapper);
}

addBackToHomeLink();

const getElement = (id) => document.getElementById(id);
const validStreams = ['all', 'engineering', 'pharmacy', 'management', 'law'];
const streamButtonBase = 'stream-btn px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold glass-panel text-slate-200 hover:text-white cursor-pointer transition-all';
const streamButtonActive = 'stream-btn px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-saffron-400 text-royal-950 shadow-lg shadow-saffron-500/20 cursor-pointer transition-all';

function attachTiltEffects() {
    document.querySelectorAll('.tilt-card').forEach((card) => {
        card.addEventListener('mousemove', (event) => {
            const rect = card.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
            const rotateX = ((y / rect.height) - 0.5) * -6;
            const rotateY = ((x / rect.width) - 0.5) * 6;
            card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    });
}

function updateCourseFilters(stream, updateUrl) {
    const buttons = document.querySelectorAll('.stream-btn');
    if (!validStreams.includes(stream)) stream = 'all';
    buttons.forEach((button) => {
        button.className = button.dataset.stream === stream ? streamButtonActive : streamButtonBase;
    });
    if (updateUrl && window.location.pathname.endsWith('programs.html')) {
        const url = new URL(window.location.href);
        if (stream === 'all') url.searchParams.delete('stream');
        else url.searchParams.set('stream', stream);
        window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
    }
    return stream;
}

function initializeCourses() {
    const coursesGrid = getElement('courses-grid');
    const noCoursesMsg = getElement('no-courses-msg');
    const searchInput = getElement('course-search');
    const streamButtons = document.querySelectorAll('.stream-btn');
    if (!coursesGrid || !noCoursesMsg || !streamButtons.length) return;

    const requestedStream = new URLSearchParams(window.location.search).get('stream');
    let activeStream = updateCourseFilters(validStreams.includes(requestedStream) ? requestedStream : 'all', false);
    let searchQuery = '';

    function renderCourses() {
        const query = searchQuery.toLowerCase();
        const filtered = cdgiCourses.filter((course) => {
            const matchesStream = activeStream === 'all' || course.stream === activeStream;
            const matchesSearch = !query ||
                course.title.toLowerCase().includes(query) ||
                course.institute.toLowerCase().includes(query) ||
                course.description.toLowerCase().includes(query);
            return matchesStream && matchesSearch;
        });
        noCoursesMsg.classList.toggle('hidden', filtered.length > 0);
        coursesGrid.innerHTML = filtered.map((course) => `
            <article class="tilt-card glass-panel rounded-3xl p-6 sm:p-7 border border-white/10 hover:border-saffron-400/50 flex flex-col justify-between">
                <div class="relative z-10">
                    <span class="inline-block px-3 py-1 rounded-full text-xs font-bold ${course.badgeColor}">${course.institute}</span>
                    <h3 class="font-display font-bold text-lg sm:text-xl text-white mt-3.5 leading-snug">${course.title}</h3>
                    <p class="text-xs font-semibold text-slate-400 mt-1.5"><i class="fa-regular fa-clock text-saffron-400 mr-1"></i> ${course.duration}</p>
                    <p class="text-xs sm:text-sm text-slate-300 mt-3.5 leading-relaxed">${course.description}</p>
                </div>
                <div class="relative z-10 mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                    <button onclick="openCourseModal(${course.id})" class="text-xs sm:text-sm font-display font-bold text-saffron-400 hover:text-saffron-300 inline-flex items-center gap-1.5 cursor-pointer">
                        <span>Syllabus & Eligibility</span> <i class="fa-solid fa-arrow-right text-xs"></i>
                    </button>
                    <button onclick="openApplyModal('${course.title}')" class="text-xs font-semibold text-cyan-400 hover:text-cyan-300 underline cursor-pointer">Apply Now</button>
                </div>
            </article>
        `).join('');
        attachTiltEffects();
    }

    streamButtons.forEach((button) => {
        button.addEventListener('click', () => {
            activeStream = updateCourseFilters(button.dataset.stream || 'all', true);
            renderCourses();
        });
    });
    if (searchInput) {
        searchInput.addEventListener('input', (event) => {
            searchQuery = event.target.value.trim();
            renderCourses();
        });
    }
    renderCourses();
}

window.filterAndScroll = (stream) => {
    const normalized = validStreams.includes(stream) ? stream : 'all';
    window.location.href = `programs.html${normalized === 'all' ? '' : `?stream=${encodeURIComponent(normalized)}`}`;
};

window.openCourseModal = (id) => {
    const course = cdgiCourses.find((item) => item.id === Number(id));
    const content = getElement('course-modal-content');
    const modal = getElement('course-modal');
    if (!course || !content || !modal) return;
    content.innerHTML = `
        <span class="px-3 py-1 rounded-full text-xs font-bold ${course.badgeColor}">${course.institute}</span>
        <h3 class="font-display font-extrabold text-2xl text-white mt-3">${course.title}</h3>
        <p class="text-xs text-slate-400 mt-1"><i class="fa-regular fa-clock text-saffron-400 mr-1"></i> ${course.duration}</p>
        <p class="text-sm text-slate-300 mt-4 leading-relaxed">${course.description}</p>
        <div class="mt-5 p-4 rounded-2xl bg-royal-950 border border-white/10">
            <p class="text-xs font-bold uppercase tracking-wider text-saffron-400">Eligibility & Admission Pathway</p>
            <p class="text-sm text-slate-200 mt-1">${course.eligibility}</p>
        </div>
        <div class="mt-4 p-4 rounded-2xl bg-royal-950 border border-white/10">
            <p class="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2">Program Highlights</p>
            <ul class="space-y-2 text-xs sm:text-sm text-slate-300">
                ${course.highlights.map((highlight) => `<li class="flex items-start gap-2"><i class="fa-solid fa-circle-check text-saffron-400 mt-1"></i><span>${highlight}</span></li>`).join('')}
            </ul>
        </div>
        <div class="mt-6 flex flex-col sm:flex-row gap-3">
            <button onclick="closeModal('course-modal'); openApplyModal('${course.title}');" class="w-full py-3 rounded-xl bg-saffron-400 hover:bg-saffron-300 text-royal-950 font-display font-bold text-sm cursor-pointer">
                Apply for This Program <i class="fa-solid fa-arrow-right ml-1"></i>
            </button>
            <button onclick="closeModal('course-modal')" class="w-full sm:w-auto px-6 py-3 rounded-xl border border-white/15 hover:bg-white/10 text-slate-200 font-semibold text-sm cursor-pointer">Close</button>
        </div>`;
    modal.classList.add('open');
};

window.openApplyModal = (courseTitle = '') => {
    const modal = getElement('apply-modal');
    const select = getElement('apply-course-select');
    if (!modal) return;
    if (courseTitle && select) {
        const firstWord = courseTitle.toLowerCase().split(' ')[0];
        const matchingOption = Array.from(select.options).find((option) => option.text.toLowerCase().includes(firstWord));
        if (matchingOption) select.value = matchingOption.value;
    }
    modal.classList.add('open');
};

window.openTourModal = () => {
    const modal = getElement('tour-modal');
    if (!modal) return;
    window.setTourSlide(0);
    modal.classList.add('open');
};

window.setTourSlide = (index) => {
    const item = tourData[index];
    if (!item) return;
    const image = getElement('tour-img');
    const tag = getElement('tour-tag');
    const heading = getElement('tour-heading');
    const text = getElement('tour-text');
    if (image) image.src = item.img;
    if (tag) tag.textContent = item.tag;
    if (heading) heading.textContent = item.heading;
    if (text) text.textContent = item.text;
    document.querySelectorAll('.tour-btn').forEach((button, buttonIndex) => {
        button.className = buttonIndex === index
            ? 'tour-btn px-3.5 py-2 rounded-xl text-xs font-bold bg-saffron-400 text-royal-950 cursor-pointer'
            : 'tour-btn px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/10 text-slate-200 hover:bg-white/20 cursor-pointer';
    });
};

window.closeModal = (id) => {
    const modal = getElement(id);
    if (modal) modal.classList.remove('open');
};

let toastTimer;
function showToast(message) {
    const toast = getElement('toast');
    const toastMessage = getElement('toast-msg');
    if (!toast || !toastMessage) return;
    toastMessage.textContent = message;
    toast.classList.remove('translate-y-24', 'opacity-0');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.add('translate-y-24', 'opacity-0'), 4200);
}

function initializeSharedInteractions() {
    const mobileButton = getElement('mobile-menu-btn');
    const mobileMenu = getElement('mobile-menu');
    const mobileIcon = getElement('mobile-menu-icon');
    if (mobileButton && mobileMenu && mobileIcon) {
        mobileButton.addEventListener('click', () => {
            const hidden = mobileMenu.classList.toggle('hidden');
            mobileIcon.className = hidden ? 'fa-solid fa-bars text-xl' : 'fa-solid fa-xmark text-xl';
            mobileButton.setAttribute('aria-expanded', String(!hidden));
        });
        mobileMenu.querySelectorAll('.mobile-link').forEach((link) => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                mobileIcon.className = 'fa-solid fa-bars text-xl';
                mobileButton.setAttribute('aria-expanded', 'false');
            });
        });
    }

    attachTiltEffects();
    const revealElements = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        revealElements.forEach((element) => revealObserver.observe(element));
    } else {
        revealElements.forEach((element) => element.classList.add('active'));
    }

    const milestones = getElement('milestones');
    if (milestones && 'IntersectionObserver' in window) {
        let countersTriggered = false;
        const counterObserver = new IntersectionObserver((entries, observer) => {
            if (!entries.some((entry) => entry.isIntersecting) || countersTriggered) return;
            countersTriggered = true;
            observer.disconnect();
            document.querySelectorAll('.counter').forEach((counter) => {
                const target = Number(counter.getAttribute('data-target'));
                if (!Number.isFinite(target)) return;
                const start = performance.now();
                const duration = 1800;
                const step = (now) => {
                    const progress = Math.min((now - start) / duration, 1);
                    counter.textContent = Math.floor((1 - Math.pow(1 - progress, 3)) * target).toLocaleString();
                    if (progress < 1) window.requestAnimationFrame(step);
                };
                window.requestAnimationFrame(step);
            });
        }, { threshold: 0.25 });
        counterObserver.observe(milestones);
    }

    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
        backdrop.addEventListener('click', (event) => {
            if (event.target === backdrop) backdrop.classList.remove('open');
        });
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            document.querySelectorAll('.modal-backdrop.open').forEach((modal) => modal.classList.remove('open'));
        }
    });

    const applyForm = getElement('apply-form');
    if (applyForm) {
        applyForm.addEventListener('submit', (event) => {
            event.preventDefault();
            window.closeModal('apply-modal');
            applyForm.reset();
            showToast('Inquiry submitted! CDGI Indore Admissions Counselor will reach out shortly.');
        });
    }
    const brochureForm = getElement('brochure-form');
    if (brochureForm) {
        brochureForm.addEventListener('submit', (event) => {
            event.preventDefault();
            brochureForm.reset();
            showToast('CDGI Indore Digital Prospectus & Fee Structure sent to your email!');
        });
    }

    const canvas = getElement('hero-canvas');
    const context = canvas && canvas.getContext ? canvas.getContext('2d') : null;
    if (canvas && context) initializeParticles(canvas, context);
}

function initializeParticles(canvas, context) {
    let particles = [];
    const mouse = { x: null, y: null, radius: 140 };
    const emeraldTheme = document.body.classList.contains('emerald-theme');
    const resize = () => {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        particles = Array.from({ length: Math.min(Math.floor((canvas.width * canvas.height) / 14000), 85) }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 1,
            vx: (Math.random() - 0.5) * 0.65,
            vy: (Math.random() - 0.5) * 0.65,
            color: emeraldTheme
                ? (Math.random() > 0.45 ? 'rgba(217, 119, 6, 0.45)' : 'rgba(16, 185, 129, 0.35)')
                : (Math.random() > 0.45 ? 'rgba(251, 191, 36, 0.65)' : 'rgba(34, 211, 238, 0.65)')
        }));
    };
    const animate = () => {
        context.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((particle, index) => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;
            if (mouse.x !== null && mouse.y !== null) {
                const dx = particle.x - mouse.x;
                const dy = particle.y - mouse.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < mouse.radius && distance > 0) {
                    const force = (mouse.radius - distance) / mouse.radius;
                    particle.x += (dx / distance) * force * 1.8;
                    particle.y += (dy / distance) * force * 1.8;
                }
            }
            context.beginPath();
            context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            context.fillStyle = particle.color;
            context.fill();
            for (let otherIndex = index + 1; otherIndex < particles.length; otherIndex += 1) {
                const other = particles[otherIndex];
                const dx = particle.x - other.x;
                const dy = particle.y - other.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < 125) {
                    context.beginPath();
                    context.strokeStyle = emeraldTheme
                        ? `rgba(6, 78, 59, ${0.18 * (1 - distance / 125)})`
                        : `rgba(148, 163, 184, ${0.18 * (1 - distance / 125)})`;
                    context.lineWidth = 0.8;
                    context.moveTo(particle.x, particle.y);
                    context.lineTo(other.x, other.y);
                    context.stroke();
                }
            }
            if (mouse.x !== null && mouse.y !== null) {
                const dx = particle.x - mouse.x;
                const dy = particle.y - mouse.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < 150) {
                    context.beginPath();
                    context.strokeStyle = emeraldTheme
                        ? `rgba(217, 119, 6, ${0.45 * (1 - distance / 150)})`
                        : `rgba(251, 191, 36, ${0.32 * (1 - distance / 150)})`;
                    context.lineWidth = 1;
                    context.moveTo(particle.x, particle.y);
                    context.lineTo(mouse.x, mouse.y);
                    context.stroke();
                }
            }
        });
        window.requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', (event) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = event.clientX - rect.left;
        mouse.y = event.clientY - rect.top;
        const blob1 = getElement('blob-1');
        const blob2 = getElement('blob-2');
        if (blob1 && blob2) {
            const moveX = (event.clientX / window.innerWidth - 0.5) * 35;
            const moveY = (event.clientY / window.innerHeight - 0.5) * 35;
            blob1.style.transform = `translate(${moveX}px, ${moveY}px)`;
            blob2.style.transform = `translate(${-moveX}px, ${-moveY}px)`;
        }
    });
    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });
    resize();
    animate();
}

initializeCourses();
initializeSharedInteractions();
