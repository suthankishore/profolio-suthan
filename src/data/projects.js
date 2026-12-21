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
    fullTech: [
      "React.js",
      "Python",
      "Django",
      "Django REST (DRF)",
      "REST APIs",
      "PostgreSQL",
      "Cloudinary",
      "JWT Token",
      "RBAC"
    ],
    tags: ["React", "Python", "REST APIs", "SQLite", "Tailwind CSS"],
    problem: "During peak dining rush hours, counter staff relied on handwritten paper slips and manual calculators—leading to slow customer queues, frequent billing arithmetic mistakes, forgotten add-ons, and zero visibility into daily cash versus UPI revenue splits.",
    problemPoints: [
      "Local tiffin centers handle high rush-hour footfall where manual paper billing slows down counter service and leads to calculation mistakes.",
      "Customers paying via UPI often waste time typing the bill amount manually or verifying payment amounts at the counter.",
      "Shop owners lacked a simple mobile-friendly tool to view daily/monthly sales reports or temporarily hide out-of-stock menu items without losing past records."
    ],
    solution: "Engineered a low-latency, touch-friendly POS web interface backed by a Python and SQLite persistence layer. Staff can add dishes in one tap, adjust quantities dynamically, split Cash and UPI settlements, print formatted thermal receipts, and inspect real-time daily sales logs.",
    solutionPoints: [
      "Built and delivered an installable Progressive Web App (PWA) Point-of-Sale and billing system tailored for fast mobile and desktop counter operations.",
      "Automated bill calculation with instant dynamic UPI QR code generation pre-filled with the exact payable amount, paired with a secure admin dashboard for menu control and sales tracking."
    ],
    features: [
      "Mobile-First POS & PWA: Installable directly on mobile phones for fast, touch-friendly counter billing.",
      "Dynamic UPI QR Code Checkout: Auto-generates a scannable UPI QR code embedded with the exact order total so customers can scan and pay instantly.",
      "Individual Bills & Billing History: Generates separate itemized bills for every order with a searchable billing history.",
      "Smart Menu Management: Admin panel to add tiffin items with images (Cloudinary) and toggle item availability (Enable / Disable) for out-of-stock items without breaking historical bills.",
      "Sales Dashboard & Monthly Reports: Real-time visibility into daily revenue and monthly sales summaries.",
      "Secure Admin Authentication: Role-protected admin access powered by JWT access and refresh tokens."
    ],
    businessValue: [
      "Faster Counter Checkout: Eliminated manual totaling and reduced UPI payment friction at peak breakfast and dinner rush hours.",
      "Zero Calculation Errors: Automated item-wise totals and exact-amount QR codes prevented undercharging or manual entry mistakes.",
      "Easy Record Keeping: Replaced manual notebooks with digital billing history and instant monthly sales reports accessible directly from the owner's phone.",
      "Zero Hardware Lock-In: Runs as an installable mobile and desktop PWA, letting tiffin counters launch digital billing without dedicated POS terminals.",
      "Seamless Menu & Audit Control: Instant availability toggles stop out-of-stock orders during rush hours while keeping historical bill records intact."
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
    fullTech: [
      "React.js",
      "Python",
      "Flask",
      "MySQL",
      "REST APIs",
      "WhatsApp API",
      "Cloudinary",
      "Client Token Auth",
      "Protected Routes"
    ],
    tags: ["React", "Python", "Flask", "MySQL", "REST APIs", "WhatsApp API"],
    problem: "The studio previously tracked wedding shoot inquiries, partial advance payments, and hundreds of raw photo selections across scattered WhatsApp threads and spreadsheets—causing delayed album approvals, missed balance follow-ups, and repetitive manual coordination.",
    problemPoints: [
      "Wedding shoot inquiries, event dates, and package selections were managed manually across scattered WhatsApp threads.",
      "Tracking partial advance payments, installments, and remaining balances in spreadsheets led to missed follow-ups.",
      "Sharing hundreds of raw proofs and collecting photo shortlists for final album design took days of manual coordination."
    ],
    solution: "Built a full-stack studio management and client portal using React, Python Flask, and MySQL. Admins approve bookings to auto-generate unique access tokens, dispatch WhatsApp confirmations, log installment balances, and publish private proof galleries where couples shortlist album photos online.",
    solutionPoints: [
      "Built an end-to-end photography studio portal connecting public shoot bookings, an Admin approval dashboard, and a private client gallery.",
      "Automated unique client access token generation and WhatsApp alerts alongside a live Total/Advance/Balance ledger and digital album preview."
    ],
    features: [
      "Public Shoot Booking Flow: Captures client details, event packages, and shoot dates directly into the Admin approval queue.",
      "Automated Token & WhatsApp Dispatch: One-click booking approval generates a unique access token (e.g., V2-KP26-8841X) with pre-filled WhatsApp confirmation.",
      "Client Accounts & Balance Ledger: Tracks Total Package, Advance Paid, Installments, and Balance Due with live settlement progress.",
      "Cloud Proof Upload & Alerts: Admin gallery uploader syncs high-resolution proofs and notifies clients via WhatsApp with login credentials.",
      "Interactive Client Photo Selection: Token-gated portal where couples shortlist favorite frames for final album design.",
      "3D Digital Album Spread Preview: Interactive two-page spread viewer letting clients flip through their curated album online."
    ],
    businessValue: [
      "Centralized Studio Operations: Unified booking requests, client communications, and accounts into a single admin console.",
      "Faster Album Turnaround: Online proof shortlisting eliminated manual file sharing and shortened photo-selection cycles.",
      "Transparent Payment Tracking: Real-time installment logs removed confusion over pending shoot balances.",
      "Elevated Client Experience: Branded token login and interactive album spread previews delivered a premium studio handoff."
    ],
    demoType: "studio"
  },
  {
    id: "aquapure",
    number: "03",
    index: "03",
    type: "client",
    badge: "MOBILE APK",
    categoryLabel: "CLIENT WORK • MOBILE & AI",
    category: "CLIENT WORK",
    isClient: true,
    title: "AquaPure — E-Commerce Mobile App (Android APK) & AI Auto-Marketing",
    tagline: "Hybrid Android e-commerce APK, Vercel Admin Panel & n8n AI marketing",
    shortSummary: "Dual B2C Customer & B2B Dealer (MOQ) Android e-commerce platform with Firebase real-time orders, a Vercel Admin Command Center, and an automated n8n + Gemini AI Instagram marketing pipeline.",
    description: "Dual B2C Customer & B2B Dealer (MOQ) Android e-commerce platform with Firebase real-time orders, a Vercel Admin Command Center, and an automated n8n + Gemini AI Instagram marketing pipeline.",
    url: "aquapure-admin.vercel.app",
    displayUrl: "aquapure-admin.vercel.app",
    apkLabel: "Mobile App (APK)",
    adminLabel: "Admin Panel",
    image: `${import.meta.env.BASE_URL}aquapure-cover.png`,
    tech: ["React (Vite)", "Capacitor", "Firebase", "n8n AI"],
    fullTech: [
      "React (Vite)",
      "Capacitor (Android APK)",
      "Firebase Auth & Firestore",
      "FCM Push & SMS",
      "Vercel Admin Panel",
      "n8n AI Workflow",
      "Gemini AI",
      "Instagram API Automation"
    ],
    tags: ["React (Vite)", "Capacitor", "Firebase", "n8n AI"],
    problem: "Distributors lacked a unified mobile storefront separating single-unit retail customer purchases from approved B2B dealer MOQ wholesale pricing.",
    problemPoints: [
      "Distributors lacked a unified mobile storefront separating single-unit retail customer purchases from approved B2B dealer MOQ wholesale pricing.",
      "Order status tracking, pending dealer approvals, and regional fulfillment relied on manual phone and WhatsApp follow-ups.",
      "Promoting 55+ purifier SKUs on Instagram required repetitive manual copywriting, graphics preparation, and post scheduling."
    ],
    solution: "Engineered a Capacitor Android APK with dual Customer and Approved Dealer (MOQ) portals synced to Firebase Firestore for real-time order updates and notifications.",
    solutionPoints: [
      "Engineered a Capacitor Android APK with dual Customer and Approved Dealer (MOQ) portals synced to Firebase Firestore for real-time order updates and notifications.",
      "Paired the mobile app with a Vercel Admin Command Center for dealer approvals and an n8n + Gemini AI workflow that automates Instagram catalog promotions."
    ],
    features: [
      "Dual Customer & Dealer Portals: Role-aware storefront switching between retail pricing and approved B2B dealer MOQ bulk cart quantities.",
      "Android APK & Real-Time Sync: Packaged via Capacitor with Firebase Auth, Firestore live order sync, push notifications, and dispatch alerts.",
      "Vercel Admin Command Center: Live operations dashboard tracking revenue, customer/dealer orders, 55-SKU inventory, and instant dealer verification.",
      "n8n + Gemini AI Social Pipeline: Automated workflow generating product hooks, hashtags, and Instagram promos whenever new SKUs are added."
    ],
    businessValue: [
      "Unified B2C & B2B Commerce: Replaced manual dealer rate-card calls with self-serve MOQ bulk cart ordering directly on Android.",
      "Centralized Dispatch Visibility: Brought live orders, regional routes, and dealer approvals into one real-time Vercel admin panel.",
      "Automated Social Marketing: Eliminated repetitive manual copywriting and scheduling through n8n + Gemini AI catalog triggers.",
      "Field-Ready Mobile Adoption: Distributable Android APK enables dealers to browse and reorder inventory quickly from anywhere."
    ],
    demoType: "aquapure"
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
    title: "AI-Enabled Blockchain-Based Certificate Verification System",
    tagline: "Cryptographic credential verification with OCR tamper heatmap detection",
    shortSummary: "Tamper-proof academic credential verification portal combining QR-linked blockchain hashes, IPFS metadata, EasyOCR text comparison, and OpenCV tamper heatmaps.",
    description: "Academic & institutional credential verification platform utilizing SHA-256 blockchain hashes and IPFS decentralized storage, paired with an OpenCV & EasyOCR tamper heatmap engine that flags forged student names and altered grades.",
    url: "abc-verify.onrender.com",
    displayUrl: "abc-verify.onrender.com",
    githubUrl: "https://github.com/suthankishore/abc-certificate-verification",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
    tech: ["Python", "Flask", "EasyOCR", "OpenCV", "IPFS", "Blockchain"],
    fullTech: [
      "Python",
      "Flask",
      "EasyOCR",
      "OpenCV",
      "IPFS",
      "Blockchain",
      "SHA-256",
      "QR Verification",
      "REST APIs",
      "Render"
    ],
    tags: ["Python", "Flask", "EasyOCR", "OpenCV", "IPFS", "Blockchain"],
    problem: "Academic transcripts and degree certificates can be subtly edited using PDF editors to alter candidate names or grades, while traditional registrar verification forces employers and institutions to wait days or weeks for manual confirmation.",
    problemPoints: [
      "Academic transcripts and degree certificates can be subtly altered using PDF editors to forge student names or grades.",
      "Employers and institutions often wait days or weeks for manual registrar confirmation when validating candidate credentials.",
      "Basic QR or hash-only checks fail to visually pinpoint which exact region of an uploaded certificate was tampered with."
    ],
    solution: "Architected a two-tier forensic verification platform in Python and Flask. Scanning the embedded QR code fetches immutable SHA-256 hashes and IPFS metadata on-chain, while an optional AI audit runs EasyOCR text diffing and OpenCV pixel analysis to highlight tampered regions in red.",
    solutionPoints: [
      "Built a two-tier verification portal in Python and Flask combining QR-linked SHA-256 blockchain records and decentralized IPFS metadata.",
      "Integrated an EasyOCR text comparison and OpenCV pixel tamper heatmap that highlights altered zones in red while marking untouched regions green."
    ],
    features: [
      "QR Code Credential Lookup: Instant scan retrieves the immutable IPFS CID and SHA-256 hash stored on-chain.",
      "On-Chain Record Verification: Displays verified candidate name, issuing college, registration details, and cryptographic match status.",
      "EasyOCR Text Diff Engine: Extracts text from uploaded candidate PDFs and compares every field against the blockchain record.",
      "OpenCV Forensic Tamper Heatmap: Visually isolates altered zones (such as forged names) in red while confirming authentic areas in green.",
      "Flask Verification API: Python backend orchestrating OCR extraction, hash validation, and real-time verdict reporting."
    ],
    businessValue: [
      "Seconds-Long Verification: Reduced institutional credential validation from days of manual checks to an instant automated scan.",
      "Single-Field Forgery Detection: Caught subtle PDF name and grade edits that visual inspection often misses.",
      "Visual Forensic Explainability: Gave verifiers both cryptographic SHA-256 proof and an intuitive green-vs-red tamper heatmap.",
      "Tamper-Proof Decentralization: Stored immutable certificate metadata on IPFS to prevent single-point record manipulation."
    ],
    demoType: "abc"
  },
  {
    id: "honey",
    number: "05",
    index: "05",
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
    fullTech: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "Responsive UI",
      "WhatsApp Business API",
      "Form Validation",
      "Order Payload Formatting"
    ],
    tags: ["HTML5", "CSS3", "JavaScript (ES6+)", "WhatsApp API"],
    problem: "Regional D2C buyers frequently dropped off at complex multi-step payment gateways, while taking orders manually over chat led to missing pincodes, unverified quantities, and time-consuming back-and-forth before courier dispatch.",
    problemPoints: [
      "Regional D2C shoppers frequently abandoned orders when forced through multi-step account logins and complex payment gateways.",
      "Manual chat orders often arrived with missing delivery addresses, unverified pincodes, or unclear jar quantities.",
      "First-time buyers needed clear proof of raw, unadulterated forest honey sourcing before placing multi-jar orders."
    ],
    solution: "Designed a mobile-first D2C storefront that builds buyer confidence through a 5-step harvest transparency timeline, calculates 750ml jar pricing dynamically, validates structured Tamil Nadu delivery details, and compiles an instant pre-formatted WhatsApp order payload.",
    solutionPoints: [
      "Designed a fast, mobile-first D2C storefront featuring a 5-step harvest transparency story and dynamic 750ml glass jar pricing.",
      "Streamlined checkout into a validated Tamil Nadu delivery modal that compiles a structured, one-tap WhatsApp Business order payload."
    ],
    features: [
      "5-Step Harvest Transparency Strip: Visual storytelling covering Sourcing, Processing, Quality Testing, Glass Packing, and Doorstep Delivery.",
      "750ml Glass Jar Pricing Stepper: Real-time quantity selector automatically calculating multi-bottle totals (₹650 × quantity).",
      "Validated Delivery Checkout Modal: Captures Full Name, Phone Number, State, District, Locality, and Pincode without account signup.",
      "Pre-Filled WhatsApp Order Dispatch: Compiles product, quantity, total amount, and complete address into a ready-to-send WhatsApp message.",
      "Mobile-First D2C Layout: Lightweight static frontend engineered for instant loading on regional mobile connections."
    ],
    businessValue: [
      "Zero Checkout Friction: Replaced account-gated carts with direct WhatsApp order dispatch familiar to regional shoppers.",
      "Error-Free Courier Dispatch: Structured address and pincode validation prevented incomplete delivery details.",
      "Higher Buyer Trust: Transparent 5-step purity and sourcing presentation boosted confidence for 750ml glass jar orders.",
      "Zero Gateway Overhead: Allowed the brand to confirm COD and UPI orders directly via WhatsApp Business."
    ],
    demoType: "honey"
  },
  {
    id: "sidx",
    number: "06",
    index: "06",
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
    fullTech: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "Live Timezone Clocks",
      "Video Lightbox",
      "WhatsApp Integration",
      "Vercel"
    ],
    tags: ["HTML5", "CSS3", "JavaScript (ES6+)", "Tailwind CSS"],
    problem: "Prospective international clients across the USA and UAE struggled to evaluate editing versatility across YouTube, Reels, and Wedding formats quickly or gauge real-time timezone overlap before requesting project quotes.",
    problemPoints: [
      "International creators in the USA and UAE struggled to quickly browse editing samples by format (YouTube, Reels, Wedding).",
      "Prospective overseas clients had no quick way to check live timezone overlap before scheduling project calls.",
      "Static social links failed to showcase 350+ delivered projects, editing tools, and turnaround quality in one place."
    ],
    solution: "Crafted a high-contrast dark editorial portfolio with live dual USA/UAE client clocks, category-filterable showreels inside a fast video lightbox, social proof counters for 350+ delivered edits, and one-tap WhatsApp brief routing.",
    solutionPoints: [
      "Crafted a high-contrast dark editorial portfolio tailored for international creator clients with real-time USA (ET) and UAE (GST) clocks.",
      "Built a category-filterable showreel lightbox (YouTube, Reels, Wedding) paired with direct WhatsApp and Instagram inquiry routing."
    ],
    features: [
      "Editorial Hero & Proof Metrics: Highlights 4+ years of experience, 25+ clients, and 350+ delivered video edits above the fold.",
      "Live Global Client Clocks: Real-time USA (ET) and UAE (GST) timezone cards showcasing international collaboration readiness.",
      "Filterable Showreel Lightbox: Instant switching across ALL, YOUTUBE, REELS, and WEDDING categories with inline playback preview.",
      "Post-Production Stack Showcase: Displays core creative suite proficiency across Premiere Pro, After Effects, DaVinci Resolve, and Photoshop.",
      "Direct Lead Conversion Flow: One-tap WhatsApp, Instagram, and YouTube channels structured for fast project quote requests."
    ],
    businessValue: [
      "International Client Positioning: Helped present the creator's brand professionally to higher-ticket prospects in the USA and UAE.",
      "Faster Portfolio Evaluation: Format-specific showreel filters let clients immediately inspect relevant YouTube, Reels, or Wedding edits.",
      "Reduced Inquiry Friction: Clear timezone visibility and direct WhatsApp links streamlined inbound quote conversations.",
      "Fast Media Delivery: Lightweight responsive architecture hosted on Vercel for smooth browsing across desktop and mobile."
    ],
    demoType: "sidx"
  },
  {
    id: "soleva",
    number: "07",
    index: "07",
    type: "personal",
    badge: "PRACTICE PROJECT",
    categoryLabel: "PRACTICE PROJECT • E-COMMERCE",
    category: "PRACTICE PROJECT",
    isClient: false,
    title: "Soleva — Brand Footwear E-Commerce Platform",
    tagline: "Performance shoe retail web application with persistent state",
    shortSummary: "Full-featured single-brand footwear e-commerce platform with category filtering, UK size selection, member wishlist sync, promo-enabled shopping bag, and 4-stage order tracking.",
    description: "Modern athletic and casual footwear shopping application featuring multi-criteria category filtering, UK/US shoe size matrices, local storage wishlist persistence, promo code discounts, and simulated 4-stage tracking.",
    url: "soleva-listen.netlify.app",
    displayUrl: "soleva-listen.netlify.app",
    githubUrl: "https://github.com/suthankishore/soleva-footwear-app",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
    tech: ["React", "JavaScript (ES6+)", "CSS3", "REST APIs"],
    fullTech: [
      "React.js",
      "JavaScript (ES6+)",
      "CSS3",
      "Persistent State",
      "REST APIs",
      "Promo Code Validation",
      "Netlify"
    ],
    tags: ["React", "JavaScript (ES6+)", "CSS3", "REST APIs"],
    problem: "Single-brand footwear shoppers need frictionless UK size selection, persistent wishlists across sessions, real-time promo code validation, and clear post-checkout delivery visibility without sluggish page reloads.",
    problemPoints: [
      "Single-brand footwear shoppers expect instant category browsing, clear UK size selection, and live discount validation without page reloads.",
      "Managing persistent wishlists, cart quantities, and member addresses cleanly on the client side requires structured state architecture.",
      "Post-checkout buyers often lack transparent visibility into order confirmation, packing, shipping, and delivery stages."
    ],
    solution: "Built a modular React storefront with instant Sports/Formal/Casual filtering, interactive UK 7–11 size pickers, persistent member wishlists, live coupon calculation (SOLEVA10), and a 4-stage order tracking pipeline.",
    solutionPoints: [
      "Built a modular React footwear storefront featuring Sports, Formal, and Casual category filters, UK 7–11 size pickers, and persistent wishlists.",
      "Implemented an authenticated member dashboard, live promo code calculation (SOLEVA10), and a 4-stage live shipment progress tracker."
    ],
    features: [
      "Multi-Category Footwear Catalog: Instant filtering across ALL, SPORTS, FORMAL, and CASUAL lines with persistent wishlist toggles.",
      "Product Detail & UK Size Selector: Interactive UK 7–11 size matrix with colorway details and free-delivery threshold indicators.",
      "Member Account & Wishlist Sync: Authenticated user dashboard managing saved addresses, wishlist items, and order history.",
      "Express Bag & Promo Checkout: Live subtotal calculation with toggleable SOLEVA10 (-10%) coupon discount and COD/UPI selection.",
      "4-Stage Order Tracker: Visual post-purchase timeline tracking Confirmed, Packed, Shipped, and Delivered milestones."
    ],
    businessValue: [
      "Complete End-to-End D2C Flow: Demonstrated full shopping lifecycle from product discovery and sizing to shipment tracking.",
      "Zero-Reload State Transitions: Smooth React state updates kept filtering, wishlist toggling, and promo calculation instantaneous.",
      "API-Ready Frontend Architecture: Modular product, cart, and order components structured for drop-in backend integration.",
      "Conversion-Focused Checkout UX: Transparent discount breakdowns and express address selection reduced checkout steps."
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
