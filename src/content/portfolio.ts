export const profile = {
  name: "Daniel Oppong-Boah",
  role: "Full-stack software engineer",
  location: "Accra, Ghana",
  email: "danieloppong757@gmail.com",
  github: "https://github.com/Dannyrhay",
  linkedin: "https://www.linkedin.com/in/daniel-oppong-boah-371b68202",
  bio: [
    "Full-stack Software Engineer with hands-on experience building high-performance applications using React, React Native, Node.js, Django, and Express. Skilled in database design with PostgreSQL and MongoDB, payment and mobile-money integrations, and writing clean, scalable, testable code.",
    "Experienced collaborating with designers, optimizing UI/UX, integrating CI/CD pipelines, and troubleshooting complex technical and infrastructure issues. Passionate about engineering excellence, performance optimization, and delivering impactful digital products across mobile and web platforms.",
  ],
}

export const weddingTestimonial = {
  author: "Mr. & Mrs. Apkawu",
  project: "Wedding website",
  quote: [
    "Daniel did an incredible job creating our wedding website in less than two weeks! He took our vision and brought it to life with a stunning, user-friendly design that perfectly captured our love story. From the beautifully organized event details to the seamless gallery and RSVP section, every part of the site was thoughtfully crafted.",
    "His professionalism, creativity, and attention to detail made the entire process smooth and stress-free. If you’re looking for a skilled and reliable web developer, we highly recommend Daniel!",
  ],
}

export type Project = {
  id: string
  title: string
  category: string
  summary: string
  stack: string[]
  contributions: string[]
  links?: { label: string; url: string }[]
}

export const featuredProjects: Project[] = [
  {
    id: "ona",
    title: "ONA Play",
    category: "Studio booking platform",
    summary: "Booking and payments for ONA Records, a recording studio in Tema. Customers choose a room, an engineer and a time slot, pay with Mobile Money, then reschedule or cancel from their own dashboard.",
    stack: ["Next.js", "Django REST Framework", "PostgreSQL", "Celery", "Paystack"],
    contributions: [
      "A Next.js frontend and a Django REST Framework API serve both the customer and staff portals from one backend. Role-based access control decides what each signed-in user can see and do.",
      "Double-booking is impossible by design: PostgreSQL exclusion constraints reject any two sessions that overlap for the same room or the same engineer, even when two customers pay at the same moment.",
      "Checkout runs through Paystack Mobile Money. The booking stays locked while the payment is confirmed, and the customer gets a booking reference, invoice and receipt as PDFs.",
      "Celery workers with Redis send confirmations and reminders and release unpaid bookings in the background, so slow jobs never hold up a customer’s request.",
    ],
    links: [
      { label: "Live site", url: "https://www.onaplay.com/" },
      { label: "Frontend", url: "https://github.com/eaglesneaglets-creator/ONA-Portal-Frontend" },
      { label: "Backend", url: "https://github.com/eaglesneaglets-creator/ONA-Records-Backend" },
    ],
  },
  {
    id: "eagles",
    title: "Eagles & Eaglets",
    category: "Mentorship platform",
    summary: "A mentorship platform where mentors (Eagles) run groups called Nests, share learning content and award points, while mentees (Eaglets) learn, chat in real time and climb a leaderboard.",
    stack: ["React", "Django REST Framework", "Django Channels", "PostgreSQL", "Hubtel", "Paystack"],
    contributions: [
      "A modular monolith: one Django REST Framework API split into separate apps for Nests, content, points, chat, donations and the store, behind a React frontend. Identity checks are handed to a separate KYC service.",
      "Real-time chat uses WebSockets through Django Channels, running on Daphne with Redis passing messages between server processes.",
      "Points are kept in an append-only ledger with badges and a leaderboard, so every score can be traced back to the activity that earned it.",
      "Donations go through Hubtel, with each payment webhook verified by its HMAC signature, and store purchases go through Paystack. Celery sends receipts and emails in the background.",
    ],
    links: [
      { label: "Live site", url: "https://www.eaglesandeaglets.com/" },
      { label: "GitHub", url: "https://github.com/eaglesneaglets-creator/EaglesnEaglets---Mentorship" },
    ],
  },
  {
    id: "exia",
    title: "Exia Organics",
    category: "Natural haircare e-commerce",
    summary: "An online shop for a Ghanaian natural haircare brand. Customers browse herbal shampoos, conditioners and oils, fill a cart, then pay by Mobile Money and send their order on WhatsApp.",
    stack: ["React", "Vite", "Tailwind CSS", "Sveltia CMS", "Netlify"],
    contributions: [
      "A fast static storefront built with React and Vite. The cart is saved in the browser, so it survives a refresh or a closed tab.",
      "Checkout needs no payment gateway. Each order gets a short reference code, made with secure randomness and without look-alike characters such as 0 and O, which the customer quotes when paying by Mobile Money. The finished order then opens in WhatsApp, already filled in.",
      "The owner runs the shop without a developer. A Sveltia CMS dashboard saves products, blog posts and promotions to GitHub, and Netlify republishes the site within a couple of minutes.",
      "Scheduled promotions switch on and off by themselves in the visitor’s browser. The Meta Pixel for ad tracking only loads after the visitor accepts cookies.",
    ],
    links: [
      { label: "Live site", url: "https://exiaorganics.com/" },
      { label: "GitHub", url: "https://github.com/Dannyrhay/Exia-Organics" },
    ],
  },
]

export const apiProjects: Project[] = [
  {
    id: "kyc",
    title: "KYC API",
    category: "Identity verification",
    summary: "A shared identity-verification service that lets products submit checks for review and receive decisions through signed webhooks.",
    stack: ["Django REST Framework", "PostgreSQL", "Celery"],
    contributions: [
      "Supports document submissions, reviewer decisions, and requests for changes.",
      "Keeps verification workflows in one service while each platform manages its own users.",
    ],
    links: [{ label: "GitHub", url: "https://github.com/eaglesneaglets-creator/KYC-API" }],
  },
  {
    id: "booking",
    title: "Booking API",
    category: "Availability & reservations",
    summary: "A reusable scheduling service for checking availability, temporarily holding slots, and confirming reservations across products.",
    stack: ["Django REST Framework", "PostgreSQL", "Celery"],
    contributions: [
      "Models resources such as rooms and engineers, with weekly schedules and date overrides.",
      "Handles time-limited holds and booking confirmations while each platform manages its pricing and payments.",
    ],
    links: [{ label: "GitHub", url: "https://github.com/eaglesneaglets-creator/BookingAPI" }],
  },
]

export const otherProjects: Project[] = [
  {
    id: "news",
    title: "News Detector",
    category: "Machine learning & NLP",
    summary: "A Streamlit app that uses natural language processing and a machine-learning model to classify submitted news text.",
    stack: ["Python", "Streamlit", "NLP"],
    contributions: [
      "Built a Python classification pipeline using natural language processing and machine learning.",
      "Created a responsive Streamlit interface that accepts text and displays the model's prediction.",
    ],
    links: [
      { label: "Live demo", url: "https://newsdetectorapp77.streamlit.app/" },
      { label: "GitHub", url: "https://github.com/Dannyrhay/NewsDetectorApp.github.io" },
    ],
  },
  {
    id: "donations",
    title: "Jesus Mission Fund",
    category: "USSD & mobile money",
    summary: "A USSD donation flow that lets people give through mobile money using a phone's dialer.",
    stack: ["Node.js", "Express", "MongoDB", "Hubtel"],
    contributions: [
      "Integrated Hubtel APIs for mobile-money payments across Ghanaian networks.",
      "Built in-session payment prompts, recurring billing with node-cron, and donation tracking in MongoDB.",
      "Added admin APIs and Jest tests, and deployed the service on Railway.",
    ],
    links: [{ label: "GitHub", url: "https://github.com/Dannyrhay/Donation-ussd" }],
  },
  {
    id: "covenant",
    title: "Covenant Terrains",
    category: "Real estate website",
    summary: "A responsive React website for browsing property listings.",
    stack: ["React"],
    contributions: ["Built a single-page application that presents property listings in a responsive layout."],
    links: [
      { label: "Live site", url: "https://covenantterrains.netlify.app/" },
      { label: "GitHub", url: "https://github.com/Dannyrhay/Covenant-Terrains-Website" },
    ],
  },
  {
    id: "wedding",
    title: "Wedding website",
    category: "Client project",
    summary: "A responsive event website that brings wedding details and guest RSVPs together.",
    stack: ["HTML", "CSS", "JavaScript"],
    contributions: ["Designed and developed the site, including event information and an RSVP flow for guests."],
    links: [
      { label: "Live site", url: "https://dannyrhay.github.io/michaelandgyemfuah.github.io/" },
      { label: "GitHub", url: "https://github.com/Dannyrhay/michaelandgyemfuah.github.io" },
    ],
  },
  {
    id: "trading",
    title: "EA Forex Bot",
    category: "Trading automation prototype",
    summary: "A Python prototype that connects to MetaTrader 5 to test automated trade execution.",
    stack: ["Python", "MetaTrader 5"],
    contributions: ["Integrated technical indicators, a data-analysis pipeline, and automated execution. The project is in testing."],
    links: [
      { label: "Live site", url: "https://tradepilotv3.netlify.app/" },
      { label: "GitHub", url: "https://github.com/Dannyrhay/EA_ForexBot" },
    ],
  },
]

export const experience = [
  {
    company: "Eagles & Eaglets",
    role: "Software Engineer",
    period: "2026",
    location: "Ghana",
    highlights: [
      "Built and shipped features across a React, Django REST Framework, and PostgreSQL mentorship platform.",
      "Integrated Paystack and delivered the donations module, report filters, and an admin dashboard.",
    ],
  },
  {
    company: "UNDP YAI Project",
    role: "Quality Assurance Expert (Contract)",
    period: "2025",
    location: "Remote",
    highlights: [
      "Tested the site ahead of deployment, fixed functional bugs, and implemented UI and usability improvements.",
    ],
  },
  {
    company: "Intelli-Holdings",
    role: "Backend Web Developer",
    period: "2025",
    location: "Remote",
    highlights: [
      "Optimized Node.js and Express API endpoints, improving response time by 30%.",
      "Added Celery background tasks and expanded unit and integration tests.",
    ],
  },
  {
    company: "The Tech Space",
    role: "IT / Network Support",
    period: "2025",
    location: "Accra, Ghana",
    highlights: [
      "Restored a MikroTik captive portal and rebuilt its voucher-based Wi-Fi access for clients.",
    ],
  },
  {
    company: "MEST Africa",
    role: "Web Developer Trainee",
    period: "2025",
    location: "Accra, Ghana",
    highlights: [
      "Built responsive web components and collaborated on team development projects in an Agile workflow.",
    ],
  },
  {
    company: "New Crystal Health Limited",
    role: "Web Developer, Graphic Designer & Marketing Officer",
    period: "2023–2024",
    location: "Ghana",
    highlights: [
      "Built React and JavaScript components, improved website usability, and maintained content deployments.",
    ],
  },
]

export const toolset = [
  { category: "Frontend", tools: ["React", "Next.js", "React Native", "TypeScript", "Tailwind CSS"] },
  { category: "Backend & data", tools: ["Node.js", "Express", "Django REST Framework", "PostgreSQL", "MongoDB"] },
  { category: "Payments & delivery", tools: ["Paystack", "Hubtel", "AWS", "Railway", "GitHub Actions"] },
]

export const education = [
  { program: "BSc, Computer Engineering", provider: "Ghana Communication Technology University", period: "2019–2023" },
  { program: "AWS re/Start, Cloud Computing", provider: "AmaliTech", period: "2025" },
  { program: "AI Career Essentials", provider: "ALX AiCE", period: "2024" },
]
