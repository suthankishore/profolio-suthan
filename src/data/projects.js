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
    shortSummary: "Counter billing PWA with dynamic UPI QR payments, live item toggles, sales analytics, and JWT-secured Django + React architecture.",
    description: "Custom point-of-sale and kitchen billing engine engineered for busy South Indian dining establishments. Features instantaneous thermal receipt generation, live table order management, cash/UPI reconciliation, and local SQLite audit persistence.",
    url: "https://thathappattikadai.vercel.app/",
    displayUrl: "thathappattikadai.vercel.app",
    githubUrl: "https://github.com/suthankishore/THATHAPATTIKADAIBILLINGSOFTWARE",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80",
    tech: ["React", "Django", "Django REST (DRF)", "PostgreSQL"],
    fullTech: [
      "React.js",
      "Python",
      "Django",
      "Django REST (DRF)",
      "REST APIs",
      "PostgreSQL",
      "Cloudinary",
      "JWT Token",
      "RBAC",
      "Supabase",
      "Vercel",
      "Render"
    ],
    tags: ["React", "Django", "Django REST (DRF)", "PostgreSQL"],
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
    title: "V2 Cinematic Studio — Client Gallery, Booking & Album Delivery Platform",
    tagline: "Private token-protected client galleries, booking & album delivery",
    shortSummary: "End-to-end photography & videography studio platform uniting public shoot bookings, private client galleries, photo shortlisting, and digital album previews.",
    description: "End-to-end photography & videography studio platform uniting public shoot bookings, private client galleries, photo shortlisting, and digital album previews.",
    url: "https://suthankishore.github.io/studiowebsitev2/index.html",
    displayUrl: "suthankishore.github.io/studiowebsitev2",
    githubUrl: "https://github.com/suthankishore/studiowebsitev2",
    image: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=80",
    tech: ["HTML/CSS3", "JavaScript", "Firebase", "Cloudinary"],
    fullTech: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Firebase Auth",
      "Firebase Firestore",
      "Cloudinary",
      "PDF Preview",
      "Token + Phone Access",
      "Responsive Design"
    ],
    tags: ["HTML/CSS3", "JavaScript", "Firebase", "Cloudinary"],
    problem: "Wedding shoot inquiries, event dates, and package requests were handled manually across scattered WhatsApp messages and phone calls.",
    problemPoints: [
      "Wedding shoot inquiries, event dates, and package requests were handled manually across scattered WhatsApp messages and phone calls.",
      "Sharing hundreds of event photos and collecting favorite shortlists from clients for album design took days of manual back-and-forth.",
      "Clients had no single place to revisit their proof folders or review album layouts online before final print."
    ],
    solution: "Built a unified studio portal connecting shoot booking requests, a private token-protected client gallery, folder-wise photo browsing, and online album previews.",
    solutionPoints: [
      "Built a unified studio portal connecting shoot booking requests, a private token-protected client gallery, folder-wise photo browsing, and online album previews.",
      "Gave every client instant access with their unique token and phone number so selection and album review happen in real time without manual file transfers."
    ],
    features: [
      "Public Studio Showcase & Booking Flow: Captures wedding/event inquiries, package choices, and shoot details directly for studio review.",
      "Token-Gated Client Gallery Login: Private access using a unique client token (e.g., V2-H91E-I4BORZ) and registered phone number.",
      "Folder-Wise Proof Browsing: Organizes event photos into clear folders (Wedding, Reception, Candid, Haldi / Mehendi, Outdoor, or custom folders) for quick viewing.",
      "Live Photo Selection & Submission: Couples mark favorite frames with a live selection counter and submit their final shortlist directly to the studio.",
      "Digital Album Preview Viewer: Lets clients open and review their album PDF preview directly inside the gallery portal.",
      "Admin Studio Workspace: Dedicated pages for client setup, bulk folder uploads, album preview uploads, and dark-and-orange studio branding."
    ],
    businessValue: [
      "Faster Album Turnaround: Direct online shortlisting removes manual photo back-and-forth and speeds up album design.",
      "Organized Client Handoff: Keeps event folders, selections, and album previews together in one branded portal.",
      "Always-On Client Access: Clients can view proofs and review albums anytime on mobile or desktop without server delays.",
      "Elevated Studio Experience: Delivers a premium dark-mode presentation matching V2 Cinematic Studio's brand identity."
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
    url: "https://aquapure-amber.vercel.app/",
    displayUrl: "aquapure-amber.vercel.app",
    apkUrl: "https://drive.google.com/file/d/1RwhusZOoefhyDS0fe_UmuSwiuMmlr2Zj/view?usp=sharing",
    adminUrl: "https://aquapure-amber.vercel.app/",
    apkLabel: "Mobile App (APK)",
    adminLabel: "Admin Panel",
    image: `${import.meta.env.BASE_URL}aquapure-cover.png`,
    tech: ["React (Vite)", "Capacitor", "Firebase", "n8n"],
    fullTech: [
      "React (Vite)",
      "Capacitor (Android APK)",
      "Firebase Auth & Firestore",
      "Cloudinary",
      "FCM Push, SMS & EmailJS",
      "Vercel Admin Panel",
      "n8n",
      "Gemini AI & Hugging Face",
      "Google Sheets"
    ],
    tags: ["React (Vite)", "Capacitor", "Firebase", "n8n"],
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
    shortSummary: "A secure digital certificate verification platform combining private blockchain, IPFS storage, QR-based access, SHA-256 hashing, and OCR-based tampering analysis.",
    description: "A secure digital certificate verification platform combining private blockchain, IPFS storage, QR-based access, SHA-256 hashing, and OCR-based tampering analysis.",
    url: "abc-verify.onrender.com",
    displayUrl: "abc-verify.onrender.com",
    githubUrl: "https://github.com/suthankishore/certificate_verification_abc",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
    tech: ["Python", "Flask", "EasyOCR", "OpenCV", "Blockchain", "IPFS"],
    fullTech: [
      "Python",
      "Flask",
      "HTML, CSS, JavaScript",
      "SQLite",
      "EasyOCR",
      "OpenCV",
      "IPFS-like Storage",
      "Private Blockchain",
      "SHA-256",
      "QR Code Generation",
      "PDF Generation (pdfkit / wkhtmltopdf)"
    ],
    tags: ["Python", "Flask", "EasyOCR", "OpenCV", "Blockchain", "IPFS"],
    problem: "Academic certificates can be forged or modified using PDF editing tools. Manual certificate verification through educational institutions is time-consuming, and traditional verification methods lack reliable tamper detection and instant validation.",
    problemPoints: [
      "Academic certificates can be forged or modified using PDF editing tools.",
      "Manual certificate verification through educational institutions is time-consuming.",
      "Traditional verification methods lack reliable tamper detection and instant validation."
    ],
    solution: "Developed a digital certificate verification platform using Python and Flask. Integrated private blockchain and SHA-256 hashing to maintain certificate integrity, implemented QR code and secure link-based access for certificate verification, and used IPFS-like storage to store certificate PDFs with unique content identifiers (CID).",
    solutionPoints: [
      "Developed a digital certificate verification platform using Python and Flask.",
      "Integrated private blockchain and SHA-256 hashing to maintain certificate integrity.",
      "Implemented QR code and secure link-based access for certificate verification.",
      "Used IPFS-like storage to store certificate PDFs with unique content identifiers (CID)."
    ],
    features: [
      "Certificate Generation: Admin can enter student details and automatically generate PDF certificates.",
      "QR Code Integration: Generates unique QR codes linked to certificate verification pages.",
      "Blockchain Verification: Stores certificate hashes and validates records through blockchain.",
      "IPFS Storage: Stores certificate documents and retrieves them using unique CIDs.",
      "Student Portal: Allows students to access and download certificates through email and login.",
      "OCR Text Extraction: Uses EasyOCR to extract certificate text for comparison.",
      "Tampering Visualization: Uses image processing to highlight certificate differences."
    ],
    businessValue: [
      "Faster Verification: Reduces manual certificate verification effort through automated validation.",
      "Improved Security: SHA-256 hashing and blockchain help protect certificate integrity.",
      "Easy Accessibility: QR codes and verification links provide convenient access.",
      "Forgery Identification: Helps identify modified certificate information through hash and text comparison."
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
    title: "Madhuram Honey — Brand Showcase & WhatsApp Ordering Website",
    tagline: "Direct-to-consumer organic honey storefront with frictionless checkout",
    shortSummary: "A premium, mobile-responsive D2C storefront designed for Madhuram Honey, helping customers explore the brand, view product details, and place orders directly through WhatsApp without requiring account registration.",
    description: "A premium, mobile-responsive D2C storefront designed for Madhuram Honey, helping customers explore the brand, view product details, and place orders directly through WhatsApp without requiring account registration.",
    url: "https://suthankishore.github.io/Madhuram-honey/",
    displayUrl: "suthankishore.github.io/Madhuram-honey",
    githubUrl: "https://github.com/suthankishore/Madhuram-honey",
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=1200&q=80",
    tech: ["HTML5", "CSS3", "JavaScript (ES6+)", "WhatsApp API"],
    fullTech: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "Responsive Web Design",
      "WhatsApp Click-to-Chat Integration",
      "Form Validation",
      "Dynamic Order Calculation"
    ],
    tags: ["HTML5", "CSS3", "JavaScript (ES6+)", "WhatsApp API"],
    problem: "Customers primarily relied on WhatsApp to enquire about products and place orders. Manual chat-based ordering could result in incomplete customer details, unclear quantities, and inconsistent delivery information, while the brand needed a professional online presence to showcase its honey products and communicate product quality and brand identity.",
    problemPoints: [
      "Customers primarily relied on WhatsApp to enquire about products and place orders.",
      "Manual chat-based ordering could result in incomplete customer details, unclear quantities, and inconsistent delivery information.",
      "The brand needed a professional online presence to showcase its honey products and communicate product quality and brand identity."
    ],
    solution: "Designed a premium storefront with a natural visual identity to present Madhuram Honey professionally. Created a simplified product ordering experience with quantity selection and real-time total price calculation, and implemented a delivery details form that validates customer information and prepares a structured WhatsApp order message.",
    solutionPoints: [
      "Designed a premium storefront with a natural visual identity to present Madhuram Honey professionally.",
      "Created a simplified product ordering experience with quantity selection and real-time total price calculation.",
      "Implemented a delivery details form that validates customer information and prepares a structured WhatsApp order message."
    ],
    features: [
      "Premium Brand Storefront: Designed a visually engaging landing page showcasing the brand, product, and natural honey identity.",
      "Brand & Harvest Storytelling: Dedicated sections highlighting the brand story, sourcing, quality, and product journey.",
      "750ml Product Pricing: Interactive quantity selector with automatic price calculation (₹650 × quantity).",
      "Delivery Address Form: Captures customer name, phone number, state, district, city, locality, street address, pincode, and optional landmark.",
      "Dynamic Order Summary: Automatically updates product quantity and total price before checkout.",
      "Pre-Filled WhatsApp Ordering: Generates a structured WhatsApp message containing product details, quantity, total amount, and customer delivery information.",
      "Responsive User Interface: Responsive layouts designed for desktop and mobile devices.",
      "Customer Trust Sections: Includes product highlights, reviews, FAQs, and brand information."
    ],
    businessValue: [
      "Simplified Ordering: Allows customers to place orders without account registration or a complex checkout process.",
      "Organized Order Information: Sends customer and delivery details in a structured WhatsApp message.",
      "Transparent Pricing: Customers can view the updated order total before proceeding to WhatsApp.",
      "Improved Brand Presentation: Provides a dedicated online storefront to showcase products and build customer confidence.",
      "Direct Customer Communication: Keeps order confirmation and further communication within WhatsApp."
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
    shortSummary: "Cinematic dark-mode portfolio website featuring a custom purple visual identity, responsive hero design, professional profile showcase, categorized video gallery, global collaboration section, and direct client contact integration.",
    description: "Cinematic dark-mode portfolio website featuring a custom purple visual identity, responsive hero design, professional profile showcase, categorized video gallery, global collaboration section, and direct client contact integration.",
    url: "https://suthankishore.github.io/Sidx-Edithouse/",
    displayUrl: "suthankishore.github.io/Sidx-Edithouse",
    githubUrl: "https://github.com/suthankishore/Sidx-Edithouse",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80",
    tech: ["HTML5", "CSS3", "JavaScript (ES6+)", "Video Lightbox"],
    fullTech: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "Responsive Web Design",
      "CSS Animations & Glassmorphism",
      "JavaScript Video Lightbox",
      "Timezone API / Intl.DateTimeFormat",
      "WhatsApp Integration"
    ],
    tags: ["HTML5", "CSS3", "JavaScript (ES6+)", "Video Lightbox"],
    problem: "There was no dedicated professional website to showcase video editing projects and creative skills. Video samples needed better organization across YouTube, Reels, and Wedding categories, while professional experience, editing tools, and direct client contact needed a centralized showcase.",
    problemPoints: [
      "No dedicated professional website to showcase video editing projects and creative skills.",
      "Video samples needed better organization across YouTube, Reels, and Wedding categories.",
      "Professional experience, editing software, and completed projects needed a centralized showcase.",
      "Potential clients needed a simple way to contact the video editor."
    ],
    solution: "Designed a cinematic black-and-purple portfolio with custom typography, visual effects, and responsive layouts. Created a categorized video portfolio with thumbnails and preview playback, added About, Statistics, Global Collaboration, and Editing Tools sections, and integrated direct WhatsApp contact.",
    solutionPoints: [
      "Designed a cinematic black-and-purple portfolio with custom typography, visual effects, and responsive layouts.",
      "Created a categorized video portfolio with project thumbnails and video preview functionality.",
      "Added dedicated About, Statistics, Global Collaboration, and Editing Tools sections.",
      "Integrated direct WhatsApp contact for project inquiries."
    ],
    features: [
      "Cinematic Hero Section: Custom background imagery, bold typography, and prominent call-to-action buttons.",
      "Profile & Experience Showcase: About section featuring profile imagery, professional introduction, and experience statistics.",
      "Global Collaboration: India, USA, and UK country displays with timezone information.",
      "Filterable Video Portfolio: Project filtering across ALL, YOUTUBE, REELS, and WEDDING categories.",
      "Video Preview Experience: Custom project thumbnails and video playback interactions.",
      "Editing Tools Showcase: Premiere Pro, After Effects, DaVinci Resolve, and Photoshop.",
      "Direct Contact Integration: WhatsApp connectivity for project inquiries.",
      "Responsive Design: Optimized desktop and mobile layouts with consistent cinematic styling."
    ],
    businessValue: [
      "Professional Online Presence: Established a dedicated digital portfolio for showcasing the video editor's creative identity.",
      "Organized Project Discovery: Category-based browsing makes it easier to explore different editing formats.",
      "Clear Skill Presentation: Experience statistics and editing tools provide a quick overview of professional capabilities.",
      "Accessible Communication: Direct WhatsApp integration simplifies client inquiries.",
      "Cross-Device Experience: Responsive layouts provide a consistent portfolio experience across desktop and mobile."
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
    shortSummary: "A responsive, single-brand footwear e-commerce frontend designed to provide a smooth and user-friendly online shopping experience. Users can browse footwear collections, select sizes and colours, manage their wishlist and shopping cart, and complete a demo checkout process.",
    description: "A responsive, single-brand footwear e-commerce frontend designed to provide a smooth and user-friendly online shopping experience. Users can browse footwear collections, select sizes and colours, manage their wishlist and shopping cart, and complete a demo checkout process.",
    url: "https://soleva-foters.netlify.app/",
    displayUrl: "soleva-foters.netlify.app",
    githubUrl: "https://github.com/suthankishore/soleva-ecommerce",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
    tech: ["HTML5", "CSS3", "JavaScript (ES6+)", "Bootstrap 5"],
    fullTech: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "Bootstrap 5",
      "Browser LocalStorage",
      "JSON & DOM State",
      "Git & GitHub",
      "Netlify"
    ],
    tags: ["HTML5", "CSS3", "JavaScript (ES6+)", "Bootstrap 5"],
    problem: "Customers need a simple and convenient way to explore different footwear collections in one place. Managing product selections, wishlist items, and shopping cart details should be easy and organised, and users should be able to review their orders and check their order status.",
    problemPoints: [
      "Customers need a simple and convenient way to explore different footwear collections in one place.",
      "Managing product selections, wishlist items, and shopping cart details should be easy and organised.",
      "Users should be able to review their orders and check their order status."
    ],
    solution: "Developed SOLEVA, a responsive footwear e-commerce frontend with a clean and modern shopping interface. Implemented product browsing, category filtering, size and colour selection, wishlist, and cart management, using browser LocalStorage to maintain demo user data, shopping cart, wishlist, orders, and theme preferences.",
    solutionPoints: [
      "Developed SOLEVA, a responsive footwear e-commerce frontend with a clean and modern shopping interface.",
      "Implemented product browsing, category filtering, size and colour selection, wishlist, and cart management.",
      "Used browser LocalStorage to maintain demo user data, shopping cart, wishlist, orders, and theme preferences."
    ],
    features: [
      "Product Browsing: Explore Sports, Formal, Casual, and Streetwear footwear collections.",
      "Category Filtering: Find products based on footwear categories.",
      "Product Selection: View product details and select available shoe sizes and colours.",
      "Wishlist Management: Add and manage favourite products with user-specific LocalStorage persistence.",
      "Shopping Cart: Add products, update quantities, and manage cart items.",
      "Promo Code: Apply the SOLEVA10 coupon and calculate the discount in the frontend.",
      "Checkout: Review order details and complete the demo checkout flow with available payment-method selection.",
      "Order Management: View placed orders and their displayed delivery statuses.",
      "User Authentication: Frontend-based demo login and registration functionality.",
      "Theme Support: Switch between light and dark themes with saved preferences.",
      "Responsive Design: Optimised layouts for desktop, tablet, and mobile devices."
    ],
    businessValue: [
      "Demonstrates a complete frontend e-commerce shopping workflow.",
      "Provides an organised product discovery and shopping experience.",
      "Demonstrates practical implementation of user-specific data persistence using LocalStorage.",
      "Improves understanding of frontend development concepts, including DOM manipulation, event handling, data management, and responsive UI design.",
      "Provides a foundation for future integration with backend APIs, databases, secure authentication, and real payment gateways."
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
