export const projectsData = [
  {
    id: "pos",
    number: "01",
    index: "01",
    type: "client",
    badge: "CLIENT WORK",
    categoryLabel: "CLIENT WORK • FULL-STACK",
    category: "CLIENT WORK",
    isClient: true,
    title: "Thatha Patti Kadai — Restaurant POS & Billing",
    tagline: "High-speed offline-first billing & restaurant POS system",
    shortSummary: "Real-time restaurant order management, automated tax calculation, and instant thermal receipt billing deployed for daily counter operations.",
    description: "Custom point-of-sale and kitchen billing engine engineered for busy South Indian dining establishments. Features instantaneous thermal receipt generation, live table order management, cash/UPI reconciliation, and local SQLite audit persistence.",
    url: "thathapattikadai.vercel.app",
    displayUrl: "thathapattikadai.vercel.app",
    githubUrl: "https://github.com/suthankishore/thatha-patti-kadai-pos",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80",
    tech: ["React", "Python", "REST APIs", "SQLite", "Tailwind CSS"],
    tags: ["React", "Python", "REST APIs", "SQLite", "Tailwind CSS"],
    problem: "During peak dining rush hours, counter staff relied on handwritten paper slips and manual calculators—leading to slow customer queues, frequent billing arithmetic mistakes, forgotten add-ons, and zero visibility into daily cash versus UPI revenue splits.",
    solution: "Engineered a low-latency, touch-friendly POS web interface backed by a Python and SQLite persistence layer. Staff can add dishes in one tap, adjust quantities dynamically, split Cash and UPI settlements, print formatted thermal receipts, and inspect real-time daily sales logs.",
    features: [
      "Touch-optimized menu grid with live quantity steppers and instant bill calculation",
      "Dual Cash & UPI QR payment settlement with thermal receipt generation",
      "Daily revenue analytics dashboard tracking top-selling dishes and payment splits",
      "Persistent SQLite billing ledger for end-of-day audit reconciliation"
    ],
    businessValue: [
      "Reduced counter checkout time to under 15 seconds during peak dining rush",
      "Eliminated manual arithmetic mistakes across daily cash and UPI settlements",
      "Gave the restaurant owner real-time visibility into top-selling items and daily revenue"
    ],
    demoType: "pos"
  },
  {
    id: "studio",
    number: "02",
    index: "02",
    type: "client",
    badge: "CLIENT WORK",
    categoryLabel: "CLIENT WORK • FULL-STACK",
    category: "CLIENT WORK",
    isClient: true,
    title: "V2 Cinematic Studio — Booking, Token Portal & Accounts Suite",
    tagline: "Comprehensive studio workflow & client proofing ecosystem",
    shortSummary: "End-to-end photography studio platform uniting shoot booking, Admin token & WhatsApp dispatch, Total/Advance/Balance ledger, client photo selection, and digital album delivery.",
    description: "Full-lifecycle enterprise studio management software handling client lead intake, automated WhatsApp token dispatch, milestone-based ledger accounting, cloud proof review, and interactive photo selection.",
    url: "v2cinematicstudio.in/portal",
    displayUrl: "v2cinematicstudio.in/portal",
    githubUrl: "https://github.com/suthankishore/v2-cinematic-studio-suite",
    image: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=80",
    tech: ["React", "Python", "Flask", "MySQL", "REST APIs", "WhatsApp API"],
    tags: ["React", "Python", "Flask", "MySQL", "REST APIs", "WhatsApp API"],
    problem: "The studio previously tracked wedding shoot inquiries, partial advance payments, and hundreds of raw photo selections across scattered WhatsApp threads and spreadsheets—causing delayed album approvals, missed balance follow-ups, and repetitive manual coordination.",
    solution: "Built a full-stack studio management and client portal using React, Python Flask, and MySQL. Admins approve bookings to auto-generate unique access tokens, dispatch WhatsApp confirmations, log installment balances, and publish private proof galleries where couples shortlist album photos online.",
    features: [
      "Public shoot booking workflow routing inquiries directly to the Admin approval queue",
      "One-click client access token generation with automated WhatsApp confirmation templates",
      "Per-client financial ledger tracking Total Package, Advance Paid, and Balance Due",
      "Private client gallery login for photo shortlisting and 3D bound digital album previews"
    ],
    businessValue: [
      "Streamlined client onboarding and installment tracking into a single automated portal",
      "Cut photo-selection turnaround time by letting couples shortlist proofs online via token login",
      "Eliminated payment follow-up confusion with transparent real-time balance tracking"
    ],
    demoType: "studio"
  },
  {
    id: "honey",
    number: "03",
    index: "03",
    type: "client",
    badge: "CLIENT WORK",
    categoryLabel: "CLIENT WORK • D2C COMMERCE",
    category: "CLIENT WORK",
    isClient: true,
    title: "Madhuram Honey Store — D2C Storefront & WhatsApp Order Flow",
    tagline: "Direct-to-consumer organic honey storefront with frictionless checkout",
    shortSummary: "Direct-to-consumer regional honey storefront featuring 5-step harvest transparency, 750ml bottle quantity pricing, delivery address modal, and automated WhatsApp order dispatch.",
    description: "Clean, high-converting direct-to-consumer storefront for raw unprocessed forest honey. Eliminates complex checkout account logins by streamlining delivery details directly into a pre-filled, instant WhatsApp Business order dispatch.",
    url: "madhuramhoney.in",
    displayUrl: "madhuramhoney.in",
    githubUrl: "https://github.com/suthankishore/madhuram-honey-storefront",
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=1200&q=80",
    tech: ["HTML5", "CSS3", "JavaScript (ES6+)", "WhatsApp API"],
    tags: ["HTML5", "CSS3", "JavaScript (ES6+)", "WhatsApp API"],
    problem: "Regional D2C buyers frequently dropped off at complex multi-step payment gateways, while taking orders manually over chat led to missing pincodes, unverified quantities, and time-consuming back-and-forth before courier dispatch.",
    solution: "Designed a mobile-first D2C storefront that builds buyer confidence through a 5-step harvest transparency timeline, calculates 750ml jar pricing dynamically, validates structured Tamil Nadu delivery details, and compiles an instant pre-formatted WhatsApp order payload.",
    features: [
      "Interactive 750ml glass jar quantity stepper with real-time total price calculation",
      "Structured delivery modal capturing State, District, Locality, and Pincode validation",
      "Automated WhatsApp order payload formatting for zero-friction store fulfillment",
      "Visual 5-step sourcing and quality assurance storytelling tailored for mobile shoppers"
    ],
    businessValue: [
      "Removed payment gateway drop-off by converting orders directly into structured WhatsApp chats",
      "Eliminated incomplete customer address errors prior to courier dispatch",
      "Increased multi-jar order value through transparent tier pricing and purity proof"
    ],
    demoType: "honey"
  },
  {
    id: "abc",
    number: "04",
    index: "04",
    type: "personal",
    badge: "FINAL YEAR PROJECT",
    categoryLabel: "FINAL YEAR PROJECT • AI & WEB3",
    category: "FINAL YEAR PROJECT",
    isClient: false,
    title: "ABC Certificate Verification System",
    tagline: "Cryptographic credential verification with OCR tamper heatmap detection",
    shortSummary: "Tamper-proof academic credential verification portal combining QR-linked blockchain hashes, IPFS metadata, EasyOCR text comparison, and OpenCV tamper heatmaps.",
    description: "Academic & institutional credential verification platform utilizing SHA-256 blockchain hashes and IPFS decentralized storage, paired with an OpenCV & EasyOCR tamper heatmap engine that flags forged student names and altered grades.",
    url: "abc-verify.onrender.com",
    displayUrl: "abc-verify.onrender.com",
    githubUrl: "https://github.com/suthankishore/abc-certificate-verification",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
    tech: ["Python", "Flask", "EasyOCR", "OpenCV", "IPFS", "Blockchain"],
    tags: ["Python", "Flask", "EasyOCR", "OpenCV", "IPFS", "Blockchain"],
    problem: "Academic transcripts and degree certificates can be subtly edited using PDF editors to alter candidate names or grades, while traditional registrar verification forces employers and institutions to wait days or weeks for manual confirmation.",
    solution: "Architected a two-tier forensic verification platform in Python and Flask. Scanning the embedded QR code fetches immutable SHA-256 hashes and IPFS metadata on-chain, while an optional AI audit runs EasyOCR text diffing and OpenCV pixel analysis to highlight tampered regions in red.",
    features: [
      "Instant QR code verification retrieving immutable IPFS CID and SHA-256 credential records",
      "Side-by-side EasyOCR extraction comparing uploaded PDF text against on-chain records",
      "Visual forensic tamper heatmap isolating altered fields in red while confirming untouched zones in green",
      "Full-stack Python Flask verification API with real-time confidence reporting"
    ],
    businessValue: [
      "Reduced credential verification time from days of manual checks to under 5 seconds",
      "Detected single-field PDF text tampering that traditional visual checks often miss",
      "Provided employers with cryptographic proof alongside visual forensic explainability"
    ],
    demoType: "abc"
  },
  {
    id: "sidx",
    number: "05",
    index: "05",
    type: "client",
    badge: "CLIENT WORK",
    categoryLabel: "CLIENT WORK • CREATIVE PORTFOLIO",
    category: "CLIENT WORK",
    isClient: true,
    title: "Sidx — Video Editor & Visual Storyteller Portfolio",
    tagline: "Dark-mode high-impact portfolio for commercial video creators",
    shortSummary: "Cinematic dark-mode portfolio platform for Sitharth VN featuring 350+ project metrics, live USA/UAE client timezone clocks, filterable showreel lightbox, and direct WhatsApp inquiry.",
    description: "Bespoke digital home for an international video editor serving creators in the USA and UAE. Features live multi-timezone clocks, categorized video showreel lightboxes, workflow breakdowns, and WhatsApp consultation booking.",
    url: "sidxedithouse.vercel.app",
    displayUrl: "sidxedithouse.vercel.app",
    githubUrl: "https://github.com/suthankishore/sidx-portfolio",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80",
    tech: ["HTML5", "CSS3", "JavaScript (ES6+)", "Tailwind CSS"],
    tags: ["HTML5", "CSS3", "JavaScript (ES6+)", "Tailwind CSS"],
    problem: "Prospective international clients across the USA and UAE struggled to evaluate editing versatility across YouTube, Reels, and Wedding formats quickly or gauge real-time timezone overlap before requesting project quotes.",
    solution: "Crafted a high-contrast dark editorial portfolio with live dual USA/UAE client clocks, category-filterable showreels inside a fast video lightbox, social proof counters for 350+ delivered edits, and one-tap WhatsApp brief routing.",
    features: [
      "Live dual timezone clocks displaying USA (ET) and UAE (GST) collaboration windows",
      "Category-filterable showreel grid (YouTube, Reels, Wedding) with lightbox preview",
      "High-impact social proof counters highlighting 350+ completed projects and 25+ clients",
      "Mobile-first responsive layout engineered for fast media loading and lead conversion"
    ],
    businessValue: [
      "Positioned the creator for higher-ticket international clients in the USA and UAE",
      "Simplified portfolio browsing by letting prospects filter edits by exact content format",
      "Boosted inbound quote requests via direct WhatsApp and social CTAs"
    ],
    demoType: "sidx"
  },
  {
    id: "soleva",
    number: "06",
    index: "06",
    type: "client",
    badge: "CLIENT WORK",
    categoryLabel: "CLIENT WORK • E-COMMERCE",
    category: "CLIENT WORK",
    isClient: true,
    title: "Soleva — Brand Footwear E-Commerce Platform",
    tagline: "Performance shoe retail web application with persistent state",
    shortSummary: "Full-featured single-brand footwear e-commerce platform with category filtering, UK size selection, member wishlist sync, promo-enabled shopping bag, and 4-stage order tracking.",
    description: "Modern athletic and casual footwear shopping application featuring multi-criteria category filtering, UK/US shoe size matrices, local storage wishlist persistence, promo code discounts, and simulated 4-stage tracking.",
    url: "soleva-listen.netlify.app",
    displayUrl: "soleva-listen.netlify.app",
    githubUrl: "https://github.com/suthankishore/soleva-footwear-app",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
    tech: ["React", "JavaScript (ES6+)", "CSS3", "REST APIs"],
    tags: ["React", "JavaScript (ES6+)", "CSS3", "REST APIs"],
    problem: "Single-brand footwear shoppers need frictionless UK size selection, persistent wishlists across sessions, real-time promo code validation, and clear post-checkout delivery visibility without sluggish page reloads.",
    solution: "Built a modular React storefront with instant Sports/Formal/Casual filtering, interactive UK 7–11 size pickers, persistent member wishlists, live coupon calculation (SOLEVA10), and a 4-stage order tracking pipeline.",
    features: [
      "Dynamic footwear catalog with Sports, Formal, and Casual category filters and wishlist toggles",
      "Interactive Product Detail view with UK 7–11 size selector and stock availability indicators",
      "Shopping bag supporting live promo code validation (SOLEVA10) and Express Checkout",
      "Authenticated member order history with a 4-stage live shipment progress tracker"
    ],
    businessValue: [
      "Delivered a complete end-to-end D2C shopping journey from discovery to shipment tracking",
      "Increased checkout conversion with instant promo code feedback and persistent wishlist state",
      "Built a scalable, component-driven frontend architecture ready for backend API integration"
    ],
    demoType: "soleva"
  }
];

export const activeBuildsData = [
  {
    number: "07",
    title: "KalkiEdu — Tuition Centre ERP & AI Platform",
    status: "IN PROGRESS",
    description: "All-in-one tuition management software uniting a public portal, Vector-DB RAG chatbot, 4-role ERP, and an AI Admin Agent.",
    builtSoFar: "Public Website & RAG Chatbot (chunking + Vector DB + FastAPI /chat + Gemini AI).",
    buildingNow: "Role-based ERP (Admin, Teachers, Students, Parents) for Attendance, Fees, Tests & Marks, Timetable & Reports.",
    plannedNext: "Chat & Voice AI Admin Agent with DB/Fee/Report tools, automated fee & attendance alerts, and cloud deployment.",
    tags: ["React + Vite", "FastAPI", "PostgreSQL", "RAG / Vector DB"],
    highlightBadge: "ROLE-BASED RBAC"
  },
  {
    number: "08",
    title: "Fieldora — Field Service Management Platform",
    status: "IN PROGRESS",
    description: "End-to-end field operations and home-service dispatch platform connecting Customers, Admins, and Field Technicians from service booking (FS-1025) and smart technician assignment to real-time status tracking and ratings.",
    builtSoFar: "3-Portal Workflow (Customer, Admin & Technician) — instant service booking with Request ID (FS-1025), admin technician dispatch, job status updates & 7-stage timeline tracking.",
    buildingNow: "Skill & service-area technician matching, workload & availability management, Chart.js operations analytics, customer service history & automated EmailJS alerts.",
    plannedNext: "Live GPS Technician Map Tracking, customer real-time map view, route directions, ETA calculation, distance-based dispatch & exportable service reports.",
    tags: ["React 18 + Vite", "REST API", "Chart.js", "Maps & GPS"],
    highlightBadge: "3-PORTAL LIFECYCLE"
  }
];
