export type Software = {
  slug: string;
  label: string;
  icon: string;
  /** Accent colours used across the page. */
  colors: [string, string];
  title: [string, string];
  tagline: string;
  intro: string;
  chips: string[];
  features: { icon: string; title: string; text: string }[];
  stories: { image: string; alt: string; title: string; text: string; points: string[] }[];
  video: { src: string; hue: number; title: string; text: string };
  audience: { icon: string; label: string }[];
  faqs: { q: string; a: string }[];
};

export const SOFTWARE: Software[] = [
  {
    slug: "crm",
    label: "CRM Software",
    icon: "fa-solid fa-handshake",
    colors: ["#E91E63", "#8E24AA"],
    title: ["CRM Software That", "Never Misses a Lead"],
    tagline: "Every enquiry, call and follow-up in one place.",
    intro:
      "Bring leads from your website, ads and WhatsApp into a single pipeline. Your team always knows whom to call next, and you always know where every deal stands.",
    chips: ["Lead capture", "Sales pipeline", "Follow-up reminders", "Team reports"],
    features: [
      {
        icon: "fa-solid fa-magnet",
        title: "Automatic Lead Capture",
        text: "Website forms, ad campaigns and WhatsApp enquiries land in your CRM on their own.",
      },
      {
        icon: "fa-solid fa-table-columns",
        title: "Visual Pipeline",
        text: "Drag deals from new enquiry to won and see your whole sales process at a glance.",
      },
      {
        icon: "fa-solid fa-bell",
        title: "Smart Follow-ups",
        text: "Reminders for calls, meetings and quotations, so no prospect is forgotten.",
      },
      {
        icon: "fa-solid fa-address-card",
        title: "Complete Customer History",
        text: "Calls, notes, files and past orders on one screen before you pick up the phone.",
      },
      {
        icon: "fa-solid fa-file-invoice",
        title: "Quotations in Minutes",
        text: "Create branded quotations and share them by email or WhatsApp.",
      },
      {
        icon: "fa-solid fa-chart-line",
        title: "Live Sales Reports",
        text: "Track sources, conversions and team performance without spreadsheets.",
      },
    ],
    stories: [
      {
        image: "/img/software/crm-1.jpg",
        alt: "Sales team working at their desks",
        title: "One screen for your whole sales team",
        text: "Leads are assigned to the right person as they arrive, with the full story attached.",
        points: [
          "Assign leads by city, product or team member",
          "Notes and call history shared by everyone",
          "Role-based access for owners, managers and staff",
        ],
      },
      {
        image: "/img/software/crm-2.jpg",
        alt: "Team planning with sticky notes on a wall",
        title: "Swap sticky notes for a clear process",
        text: "We shape the stages, fields and reminders around the way you already sell.",
        points: [
          "Pipeline stages designed for your business",
          "Your existing Excel data imported",
          "Training for your team at launch",
        ],
      },
    ],
    video: {
      src: "/img/software/network.mp4",
      hue: 130,
      title: "Every customer, connected",
      text: "Marketing, sales and support finally work from the same information.",
    },
    audience: [
      { icon: "fa-solid fa-building", label: "Real Estate" },
      { icon: "fa-solid fa-graduation-cap", label: "Education" },
      { icon: "fa-solid fa-heart-pulse", label: "Healthcare" },
      { icon: "fa-solid fa-plane", label: "Travel" },
      { icon: "fa-solid fa-industry", label: "Manufacturing" },
      { icon: "fa-solid fa-briefcase", label: "Services" },
    ],
    faqs: [
      {
        q: "Can you import our existing customer data?",
        a: "Yes. Share your Excel or CSV files and we clean, map and import them before launch.",
      },
      {
        q: "Will it work on mobile?",
        a: "Yes. Your team can update leads and follow-ups from any phone browser.",
      },
      {
        q: "Can it connect with our website and ads?",
        a: "Yes. Website forms and supported ad platforms can send leads straight to the CRM.",
      },
    ],
  },
  {
    slug: "erp",
    label: "ERP Software",
    icon: "fa-solid fa-cubes",
    colors: ["#2563EB", "#7C3AED"],
    title: ["ERP Software to Run", "Your Entire Business"],
    tagline: "Stock, purchase, sales and accounts in sync.",
    intro:
      "Stop matching numbers between five different files. One ERP connects every department, so an order updates stock, billing and accounts at the same time.",
    chips: ["Inventory", "Purchase", "Production", "GST billing"],
    features: [
      {
        icon: "fa-solid fa-boxes-stacked",
        title: "Inventory Control",
        text: "Live stock across warehouses, with alerts before an item runs out.",
      },
      {
        icon: "fa-solid fa-cart-shopping",
        title: "Purchase Management",
        text: "Purchase requests, vendor orders and goods receipts in one clean flow.",
      },
      {
        icon: "fa-solid fa-gears",
        title: "Production Planning",
        text: "Plan jobs, raw material and timelines, and see progress on the floor.",
      },
      {
        icon: "fa-solid fa-receipt",
        title: "GST-Ready Billing",
        text: "Invoices, credit notes and tax summaries prepared in the right format.",
      },
      {
        icon: "fa-solid fa-scale-balanced",
        title: "Accounts & Payments",
        text: "Know what is receivable, what is payable and what is overdue.",
      },
      {
        icon: "fa-solid fa-user-shield",
        title: "Approvals & Access",
        text: "Decide who can view, edit and approve at every step.",
      },
    ],
    stories: [
      {
        image: "/img/software/erp-1.jpg",
        alt: "Busy warehouse with stacked parcels",
        title: "Know what is in stock, right now",
        text: "Every inward, outward and transfer updates stock instantly for everyone.",
        points: [
          "Barcode-friendly stock entries",
          "Low-stock and reorder alerts",
          "Multiple warehouses and branches",
        ],
      },
      {
        image: "/img/software/erp-2.jpg",
        alt: "Long aisle of warehouse racks",
        title: "Start small, add modules later",
        text: "Begin with the department that needs it most and grow at your own pace.",
        points: [
          "Modules that switch on when you need them",
          "Workflows built around your approvals",
          "Reports your accountant will understand",
        ],
      },
    ],
    video: {
      src: "/img/software/globe.mp4",
      hue: 0,
      title: "One system, every location",
      text: "Office, factory and warehouse share the same live numbers.",
    },
    audience: [
      { icon: "fa-solid fa-industry", label: "Manufacturing" },
      { icon: "fa-solid fa-truck-fast", label: "Distribution" },
      { icon: "fa-solid fa-store", label: "Retail" },
      { icon: "fa-solid fa-helmet-safety", label: "Construction" },
      { icon: "fa-solid fa-shirt", label: "Textiles" },
      { icon: "fa-solid fa-pills", label: "Pharma" },
    ],
    faqs: [
      {
        q: "Do we have to change how we work?",
        a: "No. We study your current process first and configure the ERP around it.",
      },
      {
        q: "Can we start with only one module?",
        a: "Yes. Many businesses begin with inventory or billing and add other modules later.",
      },
      {
        q: "Who can see our data?",
        a: "Only the people you allow. Each user gets access by role and department.",
      },
    ],
  },
  {
    slug: "ai-chatbot",
    label: "AI Chatbot",
    icon: "fa-solid fa-robot",
    colors: ["#06B6D4", "#6D28D9"],
    title: ["An AI Chatbot That", "Replies Day and Night"],
    tagline: "Instant answers for customers, ready leads for you.",
    intro:
      "Visitors do not wait. An AI chatbot trained on your business answers questions, collects contact details and hands serious buyers to your team.",
    chips: ["24×7 replies", "Hindi & English", "Lead collection", "Human handover"],
    features: [
      {
        icon: "fa-solid fa-brain",
        title: "Trained on Your Business",
        text: "It learns from your website, brochures and FAQs, so answers sound like you.",
      },
      {
        icon: "fa-solid fa-language",
        title: "Speaks Their Language",
        text: "Chats naturally in Hindi, English and a mix of both.",
      },
      {
        icon: "fa-solid fa-filter",
        title: "Qualifies Leads",
        text: "Asks the right questions and saves name, number and requirement.",
      },
      {
        icon: "fa-solid fa-calendar-check",
        title: "Books Appointments",
        text: "Lets customers choose a slot without a single phone call.",
      },
      {
        icon: "fa-solid fa-headset",
        title: "Hands Over to a Human",
        text: "Passes the chat, with full history, to your team when it matters.",
      },
      {
        icon: "fa-solid fa-magnifying-glass-chart",
        title: "Learns From Chats",
        text: "See what customers ask most and improve answers over time.",
      },
    ],
    stories: [
      {
        image: "/img/software/ai-chatbot-1.jpg",
        alt: "Open hand of a white robot",
        title: "A helping hand for your support team",
        text: "The bot handles repeated questions, so your people can focus on real conversations.",
        points: [
          "Works on your website and WhatsApp",
          "Answers only from content you approve",
          "Clear handover when it is not sure",
        ],
      },
      {
        image: "/img/software/whatsapp-1.jpg",
        alt: "Customer paying at a store counter",
        title: "Turn curious visitors into customers",
        text: "Helpful replies at the right moment keep people from leaving your site.",
        points: [
          "Product and price guidance",
          "Contact details saved to your CRM",
          "Friendly tone that matches your brand",
        ],
      },
    ],
    video: {
      src: "/img/software/network.mp4",
      hue: 40,
      title: "Conversations that never sleep",
      text: "Late nights, Sundays and festivals: your customers still get a reply.",
    },
    audience: [
      { icon: "fa-solid fa-cart-shopping", label: "E-commerce" },
      { icon: "fa-solid fa-hospital", label: "Clinics" },
      { icon: "fa-solid fa-school", label: "Institutes" },
      { icon: "fa-solid fa-hotel", label: "Hotels" },
      { icon: "fa-solid fa-building", label: "Real Estate" },
      { icon: "fa-solid fa-scissors", label: "Salons" },
    ],
    faqs: [
      {
        q: "What if the bot does not know an answer?",
        a: "It says so politely, takes the customer's details and alerts your team.",
      },
      {
        q: "Can we change its answers later?",
        a: "Yes. You can update its content whenever your prices, offers or services change.",
      },
      {
        q: "Where can it be installed?",
        a: "On your website, and on WhatsApp through the official Business API.",
      },
    ],
  },
  {
    slug: "whatsapp-automation",
    label: "WhatsApp Automation",
    icon: "fa-brands fa-whatsapp",
    colors: ["#16A34A", "#0D9488"],
    title: ["WhatsApp Automation for", "Faster Conversations"],
    tagline: "Reply, remind and re-engage, automatically.",
    intro:
      "Your customers are already on WhatsApp. Send order updates, reminders and offers automatically, and let your whole team answer from one number.",
    chips: ["Auto replies", "Broadcasts", "Shared inbox", "Order updates"],
    features: [
      {
        icon: "fa-solid fa-reply-all",
        title: "Instant Auto Replies",
        text: "Greet new enquiries and answer common questions in seconds.",
      },
      {
        icon: "fa-solid fa-bullhorn",
        title: "Broadcast Campaigns",
        text: "Send approved offers and updates to customers who have opted in.",
      },
      {
        icon: "fa-solid fa-inbox",
        title: "Shared Team Inbox",
        text: "One business number, many team members, no confusion.",
      },
      {
        icon: "fa-solid fa-truck",
        title: "Order & Payment Alerts",
        text: "Confirmations, dispatch updates and payment reminders on time.",
      },
      {
        icon: "fa-solid fa-list-check",
        title: "Menus & Buttons",
        text: "Guide customers with simple taps instead of long typing.",
      },
      {
        icon: "fa-solid fa-link",
        title: "Connected to Your CRM",
        text: "Every chat is saved against the right customer.",
      },
    ],
    stories: [
      {
        image: "/img/software/whatsapp-2.jpg",
        alt: "Phone showing messaging apps",
        title: "Be where your customers already are",
        text: "No new app to install. Conversations happen in the chat they open every day.",
        points: [
          "Official WhatsApp Business API setup",
          "Message templates written for you",
          "Opt-in lists kept clean and compliant",
        ],
      },
      {
        image: "/img/software/whatsapp-1.jpg",
        alt: "Shopkeeper helping a customer pay",
        title: "From first hello to repeat order",
        text: "Set up journeys that welcome, remind and bring customers back.",
        points: [
          "Abandoned enquiry reminders",
          "Festival and offer campaigns",
          "Feedback requests after delivery",
        ],
      },
    ],
    video: {
      src: "/img/software/globe.mp4",
      hue: 300,
      title: "Messages that get noticed",
      text: "Timely, personal and right where your customers are looking.",
    },
    audience: [
      { icon: "fa-solid fa-store", label: "Local Stores" },
      { icon: "fa-solid fa-utensils", label: "Restaurants" },
      { icon: "fa-solid fa-bag-shopping", label: "Online Brands" },
      { icon: "fa-solid fa-user-doctor", label: "Doctors" },
      { icon: "fa-solid fa-dumbbell", label: "Gyms" },
      { icon: "fa-solid fa-book-open", label: "Coaching" },
    ],
    faqs: [
      {
        q: "Can we use our current number?",
        a: "Usually yes. A number moves to the Business API after a short verification with Meta.",
      },
      {
        q: "Are there WhatsApp charges?",
        a: "Meta charges for some message types. We explain the current rates before you start.",
      },
      {
        q: "Can we message anyone?",
        a: "Only people who have agreed to hear from you. This protects your number from being blocked.",
      },
    ],
  },
  {
    slug: "hrms-payroll",
    label: "HRMS & Payroll",
    icon: "fa-solid fa-users-gear",
    colors: ["#F97316", "#DB2777"],
    title: ["HRMS & Payroll Your", "Team Will Actually Like"],
    tagline: "Attendance to salary slip, without the stress.",
    intro:
      "Attendance, leave, documents and salaries in one simple system. HR saves time every month, and employees get answers without asking.",
    chips: ["Attendance", "Leave", "Payroll", "Employee portal"],
    features: [
      {
        icon: "fa-solid fa-fingerprint",
        title: "Attendance Tracking",
        text: "Mobile, web or biometric check-in, including field staff.",
      },
      {
        icon: "fa-solid fa-umbrella-beach",
        title: "Leave Management",
        text: "Employees apply, managers approve and balances update themselves.",
      },
      {
        icon: "fa-solid fa-indian-rupee-sign",
        title: "Payroll Processing",
        text: "Salaries, deductions and payslips calculated from real attendance.",
      },
      {
        icon: "fa-solid fa-folder-open",
        title: "Employee Records",
        text: "Documents, joining details and assets stored safely in one profile.",
      },
      {
        icon: "fa-solid fa-user-plus",
        title: "Hiring & Onboarding",
        text: "Track applicants and give new joiners a smooth first day.",
      },
      {
        icon: "fa-solid fa-star-half-stroke",
        title: "Performance Reviews",
        text: "Set goals and record feedback through the year.",
      },
    ],
    stories: [
      {
        image: "/img/software/hrms-1.jpg",
        alt: "Colleagues working together around a table",
        title: "Less paperwork, more people work",
        text: "Routine requests run on their own, so HR can spend time with the team.",
        points: [
          "Self-service portal for employees",
          "Shift and holiday calendars",
          "Approvals from the phone",
        ],
      },
      {
        image: "/img/software/hrms-2.jpg",
        alt: "Smiling professional in an office",
        title: "Payday without surprises",
        text: "Attendance and leave flow straight into payroll, so there is nothing to re-enter.",
        points: [
          "Salary structures for every role",
          "Downloadable payslips",
          "Reports ready for your accountant",
        ],
      },
    ],
    video: {
      src: "/img/software/data.mp4",
      hue: 270,
      title: "People data you can rely on",
      text: "One accurate record for every employee, from joining day onwards.",
    },
    audience: [
      { icon: "fa-solid fa-laptop-code", label: "IT Companies" },
      { icon: "fa-solid fa-industry", label: "Factories" },
      { icon: "fa-solid fa-hospital", label: "Hospitals" },
      { icon: "fa-solid fa-school", label: "Schools" },
      { icon: "fa-solid fa-shield-halved", label: "Security Agencies" },
      { icon: "fa-solid fa-store", label: "Retail Chains" },
    ],
    faqs: [
      {
        q: "Does it work with biometric machines?",
        a: "Most common devices can be connected. Tell us your model and we will confirm.",
      },
      {
        q: "Can field staff mark attendance?",
        a: "Yes. They can check in from their phone with location.",
      },
      {
        q: "Is salary information private?",
        a: "Yes. Only the roles you choose can view payroll details.",
      },
    ],
  },
  {
    slug: "mobile-app",
    label: "Mobile App",
    icon: "fa-solid fa-mobile-screen-button",
    colors: ["#7C3AED", "#EC4899"],
    title: ["Mobile Apps Your", "Customers Keep Open"],
    tagline: "Android and iOS apps, designed to be loved.",
    intro:
      "From first sketch to store launch, we design and build fast, friendly apps that put your business in your customer's pocket.",
    chips: ["Android", "iOS", "UI/UX design", "Store launch"],
    features: [
      {
        icon: "fa-solid fa-pen-ruler",
        title: "Beautiful UI/UX",
        text: "Clear screens and smooth motion, tested as a prototype before coding.",
      },
      {
        icon: "fa-solid fa-mobile-screen",
        title: "Android & iOS",
        text: "One consistent experience on both platforms.",
      },
      {
        icon: "fa-solid fa-credit-card",
        title: "Payments Built In",
        text: "UPI, cards and wallets through trusted payment gateways.",
      },
      {
        icon: "fa-solid fa-bell",
        title: "Push Notifications",
        text: "Bring customers back with timely, relevant updates.",
      },
      {
        icon: "fa-solid fa-gauge-high",
        title: "Fast & Reliable",
        text: "Built to feel quick, even on everyday phones and networks.",
      },
      {
        icon: "fa-solid fa-rocket",
        title: "Launch & Support",
        text: "We handle store submission and keep the app updated.",
      },
    ],
    stories: [
      {
        image: "/img/software/mobile-app-1.jpg",
        alt: "Hand holding a phone with a dashboard app",
        title: "See it before we build it",
        text: "Tap through a clickable prototype first, so there are no surprises later.",
        points: [
          "Wireframes and design previews",
          "Feedback rounds at every stage",
          "An admin panel to manage content",
        ],
      },
      {
        image: "/img/software/mobile-app-2.jpg",
        alt: "Phone home screen with app icons",
        title: "Earn a place on the home screen",
        text: "Your icon, one tap away from your customer, every day.",
        points: [
          "Login with mobile number and OTP",
          "Offers, loyalty and bookings",
          "Analytics to see what people use",
        ],
      },
    ],
    video: {
      src: "/img/software/data.mp4",
      hue: 170,
      title: "Engineered beneath the surface",
      text: "Clean code and secure servers behind every smooth screen.",
    },
    audience: [
      { icon: "fa-solid fa-bag-shopping", label: "Shopping" },
      { icon: "fa-solid fa-motorcycle", label: "Delivery" },
      { icon: "fa-solid fa-calendar-days", label: "Booking" },
      { icon: "fa-solid fa-book-open-reader", label: "Learning" },
      { icon: "fa-solid fa-heart-pulse", label: "Fitness" },
      { icon: "fa-solid fa-people-group", label: "Community" },
    ],
    faqs: [
      {
        q: "How long does an app take?",
        a: "It depends on the features. We share a written timeline after understanding your requirement.",
      },
      {
        q: "Will you publish it on the stores?",
        a: "Yes. We prepare the listing and submit it to Google Play and the App Store.",
      },
      {
        q: "Do you support the app after launch?",
        a: "Yes. Maintenance and new features can continue as a support plan.",
      },
    ],
  },
];

export const softwareHref = (slug: string) => `/software/${slug}`;
