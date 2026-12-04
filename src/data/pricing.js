// Pricing page content. Edit prices and offer terms here.

// The December offer hides itself after this moment (end of 31 December 2026, UTC+5:30).
export const offerEndsAt = "2027-01-01T00:00:00+05:30";

export const currencies = [
  { code: "INR", label: "₹ INR" },
  { code: "USD", label: "$ USD" },
  { code: "GBP", label: "£ GBP" },
];

// To add GBP once prices are approved, add a GBP entry with the same shape.
export const pricing = {
  INR: {
    symbol: "₹",
    locale: "en-IN",
    prices: {
      foundation: { was: 39999, now: 31999, per: "" },
      growth: { was: 29999, now: 23999, per: "/month", extra: "for the first 3 months" },
      custom: { was: 50000, now: 40000, per: "/month", from: true },
    },
    budgets: ["Under ₹40,000", "₹40,000 – ₹1,00,000", "₹1,00,000 – ₹3,00,000", "Above ₹3,00,000", "Not sure yet"],
  },
  USD: {
    symbol: "$",
    locale: "en-US",
    prices: {
      foundation: { was: 899, now: 719, per: "" },
      growth: { was: 699, now: 559, per: "/month", extra: "for the first 3 months" },
      custom: { was: 1200, now: 960, per: "/month", from: true },
    },
    budgets: ["Under $1,000", "$1,000 – $2,500", "$2,500 – $5,000", "Above $5,000", "Not sure yet"],
  },
};

export const allBudgets = Object.values(pricing).flatMap((c) => c.budgets);

export const packagePlans = [
  {
    id: "foundation",
    kind: "One-off project",
    title: "Digital Foundation",
    description: "For businesses looking to establish or improve their digital presence.",
    button: "Start Your Website Project",
    interest: "Digital Foundation (website)",
    includes: [
      "Responsive website development up to 5 pages",
      "Contact form integration",
      "Google Analytics setup",
      "Google Search Console setup",
      "Basic on-page SEO",
      "Setup of 2 social media profiles",
      "Website handover and basic training",
    ],
    note: "Estimated delivery: 3–5 weeks, subject to requirements and timely approvals.",
  },
  {
    id: "growth",
    featured: true,
    kind: "Monthly plan",
    title: "Digital Growth",
    description: "For businesses seeking consistent online visibility and digital marketing support.",
    button: "Grow My Business",
    interest: "Digital Growth (monthly)",
    includes: [
      "12 social media posts per month",
      "Content captions and creative design",
      "Scheduling and publishing across 2 platforms",
      "On-page SEO support",
      "2 blog articles per month",
      "Website maintenance up to 2 hours monthly",
      "Monthly performance report",
      "Monthly review and strategy discussion",
    ],
    offerNote: "The December price applies to the first 3 months only. The regular monthly price applies afterwards.",
  },
  {
    id: "custom",
    kind: "Tailored",
    title: "Custom Digital Solutions",
    description: "For businesses requiring a tailored digital marketing strategy and a broader range of services.",
    button: "Request a Custom Proposal",
    interest: "Custom Digital Solutions",
    includes: [
      "Customised digital marketing strategy",
      "Flexible service selection",
      "SEO and content marketing",
      "Social media marketing",
      "Website optimisation",
      "Paid advertising management",
      "Campaign planning and reporting",
      "Dedicated project coordination",
    ],
    note: "Final pricing depends on your business goals, scope, platforms and deliverables.",
  },
];

export const addOns = [
  { name: "Paid Advertising Management", price: "From ₹9,999/month" },
  { name: "Additional Social Media Platform", price: "From ₹5,000/month" },
  { name: "Email Marketing", price: "From ₹7,999/month" },
  { name: "Additional Blog Article", price: "From ₹2,500" },
  { name: "AI-Assisted Reel Creation", price: "From ₹2,999" },
  { name: "Website Maintenance", price: "From ₹3,999/month" },
  { name: "Additional Website Page", price: "From ₹3,000" },
  { name: "Logo Design", price: "From ₹5,999" },
  { name: "Brand Identity Package", price: "From ₹14,999" },
  { name: "E-commerce Website", price: "From ₹65,000" },
];

export const offerTerms = [
  "Valid until 31 December 2026.",
  "Applies to eligible professional service fees only. Your proposal confirms which services are eligible.",
  "The Digital Growth offer price applies to the first 3 months; the regular monthly price applies afterwards.",
  "Does not apply to advertising spend, hosting, domains, premium plugins, software subscriptions or other third-party costs.",
];

// offer: true = only shown while the December offer is running.
export const pricingFaqs = [
  {
    q: "Which package is right for my business?",
    a: "If you need a new or better website, start with Digital Foundation. If your website is in place and you want steady visibility every month, choose Digital Growth. If you need several services, paid advertising or a bigger scope, Custom Digital Solutions lets us plan exactly what you need. Not sure? Book a free strategy call and we’ll recommend where to start.",
  },
  {
    q: "Can I customise a package?",
    a: "Yes. You can add any of the add-on services to a package, or ask for a custom proposal built around your goals, platforms and budget.",
  },
  {
    offer: true,
    q: "Is the December discount available on all services?",
    a: "The 20% discount applies to eligible professional service fees, including the three packages on this page. Your proposal confirms exactly which services are eligible. The offer is valid until 31 December 2026.",
  },
  {
    offer: true,
    q: "Does the discount apply to advertising budgets?",
    a: "No. The discount applies only to our professional service fees. Advertising spend is paid directly to the platforms, such as Google or Meta, and is never discounted or marked up.",
  },
  {
    q: "Are hosting, domain and third-party software costs included?",
    a: "No. Advertising spend, hosting, domains, premium plugins, software subscriptions and other third-party charges are not included unless your proposal specifically says so.",
  },
  {
    q: "How does the payment process work?",
    a: "Once you approve your proposal, we send an invoice with the payment schedule. One-off projects are invoiced in agreed stages, and monthly packages are invoiced each month. The exact terms are set out in your proposal before any work begins.",
  },
  {
    q: "How long does website development take?",
    a: "A Digital Foundation website usually takes 3–5 weeks, depending on your requirements and how quickly content and approvals come through. Larger websites and e-commerce projects are scheduled in your proposal.",
  },
  {
    q: "Do you work with businesses internationally?",
    a: "Yes. We work with businesses around the world, with meetings arranged at times that suit your time zone. Use the currency selector to see our international pricing in USD.",
  },
  {
    q: "Can I request a custom proposal?",
    a: "Yes. Tell us about your goals using the form below and we’ll send a clear proposal with scope, timeline and cost.",
  },
];

export const quoteServices = [
  "Website design and development",
  "Social media marketing",
  "SEO and content",
  "Paid advertising",
  "Email marketing",
  "Branding and logo design",
  "E-commerce website",
  "Not sure yet",
];
