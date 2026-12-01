// Page content for Home, Services, About, Audit, Work and Thank-you pages.

export const homeStats = [
  { value: 50, suffix: "+", label: "Clients served" },
  { value: 70, suffix: "+", label: "Projects delivered" },
  { value: 3, suffix: "", label: "Countries our clients come from" },
  { value: 10, suffix: "+", label: "Specialists" },
];

export const whyChooseUs = [
  { title: "Strategy before execution", text: "Every project starts with your business goals, not a list of tactics." },
  { title: "Connected services", text: "Your website, search, content and campaigns are planned to work together." },
  { title: "Transparent delivery", text: "Clear scope, regular updates and reports that show real numbers." },
  { title: "One point of contact", text: "A dedicated account manager, wherever you are in the world." },
];

export const processSteps = [
  { title: "Discover", text: "We learn about your business, audience and goals." },
  { title: "Plan", text: "We agree a clear plan, scope and timeline." },
  { title: "Deliver", text: "Our team creates, builds and launches the work." },
  { title: "Improve", text: "We report on results every month and keep improving." },
];

// DEMO testimonials from the design file. Replace with real quotes approved in writing.
export const testimonials = [
  {
    quote: "Qualrec Digital understood our goals from day one. Their team made marketing simpler and helped strengthen our online presence.",
    name: "Ananya Mehta",
    role: "Founder & CEO",
    image: "/images/avatar_1.jpg",
  },
  {
    quote: "Great communication, fresh ideas, and a professional team. We appreciate their dedication and quality of work.",
    name: "Rahul Kapoor",
    role: "Managing Director",
    image: "/images/avatar_2.jpg",
  },
  {
    quote: "The team is creative, responsive, and easy to work with. They understood our brand and brought our marketing vision to life.",
    name: "Sarah Williams",
    role: "Marketing Director",
    image: "/images/avatar_3.jpg",
  },
];

export const packages = [
  {
    title: "Launch",
    for: "For new and smaller businesses.",
    text: "A one-off project to set up a professional brand, website and digital presence.",
  },
  {
    title: "Grow",
    for: "For businesses ready to win more customers.",
    text: "Monthly SEO, social media, content, paid ads and reporting.",
  },
  { title: "Custom", for: "Shaped around your goals.", text: "A combination of services shaped around your goals." },
];

export const industries = [
  "Professional Services",
  "Healthcare",
  "Real Estate",
  "Education",
  "Retail & E-commerce",
  "Hospitality",
  "Technology & SaaS",
  "Manufacturing",
];

export const about = {
  story:
    "We started Qualrec Digital because too many businesses were juggling separate freelancers and agencies for their brand, website, SEO and social media, with no one looking at the full picture. We bring it all together: one team that learns your business, plans every channel to work as one, and stays accountable for the results.",
  storyPlaceholder: "[Add the founding year and one line, in your own words, on why the agency was started.]",
  mission: "To help businesses grow online through clear strategy, quality work and honest reporting.",
  vision: "To be a trusted digital growth partner for businesses around the world.",
  worldwide: [
    "One dedicated point of contact",
    "Meetings arranged at times that suit your time zone",
    "Shared plans and timelines you can see at any time",
    "Monthly reports on progress and results",
  ],
  // DEMO team cards. Replace with real names, titles, bios and photos.
  team: [
    { name: "[Name]", role: "[Title]", bio: "[2–3 lines of real experience]", image: "/images/avatar_1.jpg" },
    { name: "[Name]", role: "[Title]", bio: "[2–3 lines of real experience]", image: "/images/avatar_2.jpg" },
    { name: "[Name]", role: "[Title]", bio: "[2–3 lines of real experience]", image: "/images/avatar_3.jpg" },
  ],
};

export const values = [
  { title: "Clarity", text: "Plain-English advice, clear scope and no hidden surprises." },
  { title: "Accountability", text: "We take ownership of the work and the results we agree to." },
  { title: "Quality", text: "Every piece of work is reviewed before it reaches you." },
  { title: "Partnership", text: "We build long-term relationships, not one-off transactions." },
];

export const auditChecks = [
  { title: "Speed", text: "How quickly your pages load on mobile and desktop." },
  { title: "Search visibility", text: "Key technical and on-page SEO issues." },
  { title: "User experience", text: "How easy your website is to use on a phone." },
  { title: "Enquiry journey", text: "Calls to action, forms and contact options." },
  { title: "Tracking", text: "Whether analytics and enquiry tracking are set up." },
];

export const contactNextSteps = [
  "We review your enquiry and reply within one working day.",
  "We arrange a free 30-minute strategy call at a time that suits your time zone.",
  "We send a clear proposal with scope, timeline and cost if we’re the right fit.",
];

// DEMO case studies. Keep the Our Work page out of the menu until two real case studies are approved.
export const caseStudies = [
  {
    service: "Website Design & Development",
    image: "/images/case_website.jpg",
    imageAlt: "A website design shown across desktop, tablet and phone (demo image)",
    title: "[Result] for [client or industry]",
    client: "[Who they are and what they needed]",
    did: "[Services delivered]",
    results: [
      { value: "+120%", label: "enquiries in [6 months]" },
      { value: "2.1s", label: "mobile load time" },
    ],
    quote: "[Client quote, approved in writing]",
    quoteBy: "[Name], [Role]",
  },
  {
    service: "Social Media, Content & Email",
    image: "/images/case_social.jpg",
    imageAlt: "A person managing social media on a phone and laptop (demo image)",
    title: "[Result] for [client or industry]",
    client: "[Who they are and what they needed]",
    did: "[Services delivered]",
    results: [
      { value: "+65%", label: "social engagement in [3 months]" },
      { value: "3×", label: "email sign-ups" },
    ],
    quote: "[Client quote, approved in writing]",
    quoteBy: "[Name], [Role]",
  },
];
