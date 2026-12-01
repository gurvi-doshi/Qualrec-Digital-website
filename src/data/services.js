// The five Qualrec Digital services and the full content of each service page.
export const services = [
  {
    slug: "strategy-consulting",
    title: "Strategy & Consulting",
    icon: "compass",
    short: "Clear direction, research and a plan built around your goals.",
    metaTitle: "Digital Marketing Strategy & Consulting",
    metaDescription: "A clear digital marketing plan with priorities, budget and targets, built around your business goals.",
    hero: {
      title: "A clear digital marketing plan for your business.",
      lead: "We help you decide where to focus, where to invest and how to measure success, with a practical plan built around your goals.",
      image: "/images/case_growth.jpg",
      buttons: [{ label: "Book a Free Strategy Call", href: "/contact" }],
    },
    why: {
      heading: "Marketing without a plan costs more than it earns.",
      text: "When budgets are spread across too many channels, it’s hard to tell what’s working and what to do next. A clear plan puts your money where it brings results.",
      image: "/images/who_team.jpg",
      imageAlt: "A team reviewing work together around a laptop",
    },
    includes: [
      { title: "Digital marketing strategy", text: "Channels, priorities, budget and timelines." },
      { title: "Market and competitor research", text: "Who your customers are and how competitors reach them." },
      { title: "Marketing audit", text: "A review of your website, channels and current results." },
      { title: "Growth consulting", text: "Ongoing advice for owners and marketing teams." },
    ],
    steps: [
      { title: "Discovery", text: "We learn about your business, customers and goals." },
      { title: "Research", text: "We review your market, competitors and current marketing." },
      { title: "Plan", text: "We prepare a clear plan with priorities and targets." },
      { title: "Walkthrough", text: "We present the plan and answer your questions." },
    ],
    receive: {
      heading: "What you receive",
      text: "A written marketing plan with priorities for the next 3, 6 and 12 months, plus a session to walk you through it.",
    },
    faqs: [
      { q: "Can Qualrec Digital also carry out the plan?", a: "Yes. Our team can deliver the plan, or your own team can use it." },
      { q: "How long does a strategy project take?", a: "Usually [2–4] weeks, depending on scope." },
    ],
    closing: {
      title: "Know exactly where to focus next.",
      buttons: [{ label: "Book a Free Strategy Call", href: "/contact" }],
    },
  },
  {
    slug: "branding-creative",
    title: "Branding & Creative",
    icon: "pen",
    short: "A brand identity people recognise and remember.",
    metaTitle: "Branding & Creative Agency",
    metaDescription:
      "Brand identity, logo design, brand guidelines and creative assets that make your business look professional and consistent.",
    hero: {
      title: "A brand that looks as good as your business is.",
      lead: "We create brand identities and creative assets that help your business look professional, consistent and memorable.",
      image: "/images/hero_team.jpg",
      buttons: [{ label: "Discuss Your Project", href: "/contact" }],
    },
    why: {
      heading: "Customers judge your brand in seconds.",
      text: "When your logo, website and social media all look different, people notice. A consistent brand makes your business look established, trustworthy and easy to remember.",
      image: "/images/case_website.jpg",
      imageAlt: "A brand and website design shown across desktop, tablet and phone",
    },
    includes: [
      { title: "Brand identity", text: "Positioning, personality and messaging." },
      { title: "Logo and visual design", text: "A logo system with colours and typography." },
      { title: "Brand guidelines", text: "Simple rules that keep your brand consistent." },
      { title: "Creative assets", text: "Social media templates, presentations and marketing materials." },
    ],
    steps: [
      { title: "Discover", text: "We learn about your business, audience and goals." },
      { title: "Concept", text: "We present initial creative directions." },
      { title: "Refine", text: "We develop your chosen direction with your feedback." },
      { title: "Deliver", text: "You receive final files and brand guidelines." },
    ],
    receive: {
      heading: "What you receive",
      text: "Logo files for print and screen, a colour palette, typography, brand guidelines and the agreed creative assets.",
    },
    faqs: [
      {
        q: "Do we own the final brand files?",
        a: "[Confirm in your terms, for example: Yes, ownership passes to you once the project is paid in full.]",
      },
      { q: "How long does a branding project take?", a: "Usually [4–6] weeks." },
    ],
    closing: {
      title: "Ready for a brand you’re proud to show?",
      buttons: [{ label: "Discuss Your Project", href: "/contact" }],
    },
  },
  {
    slug: "website-design-development",
    title: "Website Design & Development",
    icon: "monitor",
    short: "Fast, professional websites built to turn visitors into enquiries.",
    metaTitle: "Website Design & Development",
    metaDescription: "Fast, mobile-friendly business websites and landing pages designed to turn visitors into enquiries.",
    hero: {
      title: "Websites built to win customers.",
      lead: "We design and build fast, mobile-friendly websites that present your business clearly and turn visitors into enquiries.",
      image: "/images/case_website.jpg",
      buttons: [
        { label: "Discuss Your Project", href: "/contact" },
        { label: "Get a Free Website Audit", href: "/free-website-audit" },
      ],
    },
    why: {
      heading: "Your website should be your best salesperson.",
      text: "Visitors decide within seconds whether to stay. A slow, outdated or hard-to-use website sends them to a competitor, and without SEO and tracking you can’t see which pages bring enquiries. We build websites that load fast, rank well and turn visitors into leads.",
      image: "/images/case_growth.jpg",
      imageAlt: "A website analytics dashboard on a laptop",
    },
    includes: [
      { title: "Business websites", text: "Professional websites that explain what you do and build trust." },
      { title: "Landing pages", text: "Focused pages for campaigns, products and offers." },
      { title: "Website redesign", text: "A fresh design and structure for an existing website." },
      { title: "Conversion optimisation", text: "Clearer pages, forms and calls to action that bring more enquiries." },
    ],
    steps: [
      { title: "Plan", text: "Goals, page structure and content." },
      { title: "Design", text: "Page designs for your review and approval." },
      { title: "Build", text: "A responsive website, optimised for speed and search." },
      { title: "Launch", text: "Testing, go-live and training for your team." },
    ],
    receive: {
      heading: "What you receive",
      text: "A live, mobile-friendly website with SEO basics, contact forms and analytics set up, plus guidance on updating it yourself.",
    },
    faqs: [
      {
        q: "Which platform do you use?",
        a: "We build on WordPress, the world’s most widely used website platform. It’s flexible, search-friendly and easy for your team to update.",
      },
      { q: "How long does a website take?", a: "Usually [4–8] weeks once the plan and content are agreed." },
      {
        q: "Can we update the website ourselves?",
        a: "Yes. We show your team how to update pages, blog posts and images in WordPress, with no coding needed.",
      },
    ],
    closing: {
      title: "Is your website bringing in enquiries?",
      buttons: [
        { label: "Get a Free Website Audit", href: "/free-website-audit" },
        { label: "Discuss Your Project", href: "/contact" },
      ],
    },
  },
  {
    slug: "search-performance-marketing",
    title: "Search & Performance Marketing",
    icon: "search",
    short: "SEO and paid ads that put your business in front of buyers.",
    metaTitle: "SEO & Performance Marketing Agency",
    metaDescription:
      "SEO, local SEO, Google Ads, Meta Ads and LinkedIn Ads that bring in qualified leads, with clear monthly reporting.",
    hero: {
      title: "Get found by customers who are ready to buy.",
      lead: "We combine SEO and paid advertising to grow your visibility, bring in qualified leads and show you exactly what your budget delivers.",
      image: "/images/dashboard_dark.jpg",
      buttons: [
        { label: "Request a Proposal", href: "/contact" },
        { label: "Get a Free Website Audit", href: "/free-website-audit" },
      ],
    },
    why: {
      heading: "If customers can’t find you, they’ll find a competitor.",
      text: "Most buying journeys start with a search. Strong SEO puts you in front of people who are already looking, and well-targeted ads make every part of your budget count.",
      image: "/images/case_growth.jpg",
      imageAlt: "A website analytics dashboard on a laptop",
    },
    includes: [
      { title: "Search engine optimisation (SEO)", text: "Technical SEO, keyword research, on-page optimisation and content." },
      { title: "Local SEO", text: "Google Business Profile and local search visibility." },
      { title: "Google Ads", text: "Search and display campaigns that capture buying intent." },
      { title: "Meta Ads", text: "Facebook and Instagram campaigns for awareness and leads." },
      { title: "LinkedIn Ads", text: "Campaigns that reach business decision-makers." },
      { title: "Lead generation", text: "Landing pages, offers and conversion tracking." },
    ],
    steps: [
      { title: "Audit", text: "We review your website, search visibility and any current campaigns." },
      { title: "Plan", text: "We agree keywords, channels, budget and targets." },
      { title: "Launch", text: "We optimise your website and set up campaigns and tracking." },
      { title: "Improve", text: "We test, adjust and report every month." },
    ],
    receive: {
      heading: "Reporting",
      text: "A monthly report covering rankings, traffic, ad spend, leads and cost per lead, with a short call to agree next steps.",
    },
    faqs: [
      {
        q: "How long does SEO take?",
        a: "Most websites see meaningful progress within three to six months. Paid ads can bring enquiries within the first few weeks.",
      },
      {
        q: "Can you guarantee first place on Google?",
        a: "No one can honestly guarantee rankings. We commit to proven methods, clear work and transparent reporting.",
      },
      {
        q: "Is ad spend included in your fee?",
        a: "No. Ad spend is paid directly to the platforms. Our fee covers managing the campaigns.",
      },
    ],
    closing: {
      title: "Ready to bring in more qualified leads?",
      buttons: [{ label: "Request a Proposal", href: "/contact" }],
    },
  },
  {
    slug: "social-media-content-email",
    title: "Social Media, Content & Email",
    icon: "megaphone",
    short: "Content and campaigns that build audiences and bring them back.",
    metaTitle: "Social Media & Content Marketing",
    metaDescription:
      "Social media management, content, blogs and email marketing that build your audience and bring customers back.",
    hero: {
      title: "Content that builds your audience and brings customers back.",
      lead: "We plan, create and manage social media, website content and email campaigns that keep your brand visible and turn interest into enquiries.",
      image: "/images/case_social.jpg",
      buttons: [{ label: "Request a Proposal", href: "/contact" }],
    },
    why: {
      heading: "Consistency is what turns followers into customers.",
      text: "Posting now and then rarely builds a business. A steady plan for social media, content and email keeps your brand visible and follows up with the leads you already have.",
      image: "/images/hero_team.jpg",
      imageAlt: "Two colleagues working together on laptops",
    },
    includes: [
      { title: "Social media management", text: "Strategy, monthly calendars, posting and community replies." },
      { title: "Content strategy", text: "Topics and formats planned around your audience." },
      { title: "Blog and website content", text: "Articles and page copy that build trust and search visibility." },
      { title: "Email marketing", text: "Newsletters and campaigns that keep your brand top of mind." },
      { title: "Marketing automation", text: "Automated emails that follow up with new leads." },
    ],
    steps: [
      { title: "Plan", text: "We agree goals, platforms and content themes." },
      { title: "Create", text: "We prepare a monthly content calendar for your approval." },
      { title: "Publish", text: "We post, send and manage replies on schedule." },
      { title: "Review", text: "We report on reach, engagement and enquiries each month." },
    ],
    receive: null,
    faqs: [
      { q: "Do we approve content before it goes live?", a: "Yes. You see and approve each month’s content in advance." },
      {
        q: "Which platforms should we be on?",
        a: "The ones your customers use most. We’ll recommend the right mix on your strategy call.",
      },
      {
        q: "Do you create videos and reels?",
        a: "Yes. Our in-house team plans, shoots and edits short videos and reels for Instagram, Facebook, LinkedIn and YouTube, designed to match your brand.",
      },
    ],
    closing: {
      title: "Ready to stay visible and consistent?",
      buttons: [{ label: "Request a Proposal", href: "/contact" }],
    },
  },
];

export function getService(slug) {
  return services.find((s) => s.slug === slug);
}
