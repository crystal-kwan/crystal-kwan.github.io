import { About, BackToTop, Blog, Gallery, Home, Newsletter, Person, Social, Work, Search, Footer } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Crystal",
  lastName: "Kwan",
  name: `Crystal Kwan`,
  role: "Data & AI Consultant",
  avatar: "/images/avatar.jpg",
  email: "crystalkwanofficial@gmail.com",
  location: "Asia/Hong_Kong", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English", "Cantonese", "Chinese", "French"], // optional: Leave the array empty if you don't want to display languages
  locale: "en", // BCP 47 language tag for the HTML lang attribute, e.g., 'en', 'ja', 'zh-TW'
};

const newsletter: Newsletter = {
  display: false,
  title: <>Notes from {person.firstName}</>,
  description: <>Occasional notes on deploying AI in real organisations</>,
};

// The floating button that scrolls back up (features.backToTop in once-ui.config.ts)
const backToTop: BackToTop = {
  label: "Back to top",
};

// Labels of the ⌘K command palette (features.search in once-ui.config.ts). Pages, posts and
// projects use their own labels and titles.
const search: Search = {
  label: "Search",
  sections: {
    pages: "Pages",
    actions: "Actions",
    links: "Links",
  },
  actions: {
    theme: "Switch light or dark theme",
    copyEmail: "Copy email address",
    emailCopied: "Email address copied.",
    rss: "RSS feed",
  },
};

const social: Social = [
  // Links are automatically displayed.
  // Set essentials: true for links you want to show on the about page
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/wing-ching-crystal-kwan/",
    essential: true,
  },
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/crystal-kwan",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const footer: Footer = {
  variant: "minimal", // minimal | columns
  // The columns footer lists your enabled pages and social links. These apply to it only:
  localTime: true,
  pages: { display: true, title: "Pages" },
  connect: { display: true, title: "Connect" },
  columns: [],
};

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name} · AI deployment strategy`,
  description: `${person.name} is a Hong Kong-based data and AI consultant who takes AI from business process to live deployment.`,
  headline: <>I turn complex business processes into AI that ships</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">NAV exceptions</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured work
        </Text>
      </Row>
    ),
    href: "/work/nav-exceptions-investigation",
  },
  subline: (
    <>
      I'm {person.firstName}, a Data &amp; AI Consultant at{" "}
      <Text as="span" className="font-xl" weight="strong">
        Accenture
      </Text>
      . I embed with business teams to learn how the work really runs, then work with engineers
      on API orchestration, agents and MCP until the result is simple and measurable.
    </>
  ),
  availability: "Open to AI deployment strategy roles",
  ticker: [
    "AI deployment",
    "Agentic workflows",
    "Evaluation and ground truth",
    "Data strategy",
    "Business cases",
    "Prototyping",
    "Change management",
  ],
  contact: {
    title: "Deploying AI in a complex organisation?",
    description:
      "I'm happy to talk about AI deployment roles and hard operational problems. Say hello.",
    links: ["Email", "LinkedIn", "GitHub"],
  },
  // Headings of the gallery and featured posts sections
  galleryMarquee: {
    title: "Gallery",
    linkLabel: "All photos",
  },
  featuredPosts: {
    title: "Writing",
    linkLabel: "All posts",
  },
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} based in Hong Kong`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    // Turn on once public/images/avatar.jpg is your own photo
    display: false,
  },
  calendar: {
    display: false,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        I'm a Hong Kong-based data and AI consultant who works across the whole engagement, from
        pre-sales and solution shaping to owning delivery end to end. I'm business-led but fluent
        in the language of engineering, and I'm known for wearing both hats. I embed with
        operations teams to learn how the work really runs, prototype early, and steer AI
        solutions through complex organisations until they are live and measurable. I'm now
        focusing on AI deployment strategy.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "Accenture Applied Intelligence",
        timeframe: "2022 - Present",
        role: "Data & AI Consultant",
        achievements: [
          <>
            Health insurer: designing a Gemini-based fraud, waste and abuse (FWA) assessment,
            starting with a tagging tool that captures claim assessors' ground truth and prompt
            design sessions with assessors and doctors.
          </>,
          <>
            Theme park merchandise: implemented Oracle Warehouse Management Cloud from pre-sales
            demos to go-live night, owning integrations, data migration and cutover, and resolving
            over 50 bugs before launch.
          </>,
          <>
            Shaped the "Future of Underwriting" blueprint and modernisation business case for a
            Hong Kong life insurer's C-suite.
          </>,
          <>
            Ran insurance operations expense analysis and automation and AI advisory, with
            cost-avoidance modelling.
          </>,
          <>
            Authored a regional data strategy playbook on data-driven lead nurturing for a global
            insurer, rated 4.3 out of 5 by the client.
          </>,
          <>
            Built Power BI executive KPI and leads-management dashboards (with Databricks data
            modelling) for a retail property conglomerate and an insurer.
          </>,
          <>
            Led advanced analytics and data strategy proposals: solution offering, architecture,
            scope, timeline and delivery approach.
          </>,
        ],
        images: [],
      },
      {
        company: "FWD Group",
        timeframe: "2020 - 2021",
        role: "Analyst, Group Digital Strategy & Data",
        achievements: [
          <>Formalised the group AI and data governance framework and strategy.</>,
          <>
            Designed and built a Power BI data quality dashboard with operational business rules
            and KPI thresholds.
          </>,
          <>
            Built an automated tracker for digital initiative progress and chargeables using Excel
            VBA and Power Query.
          </>,
          <>
            Ran Google Analytics and SAS data pipelines on campaigns and consolidated insights for
            external stakeholders during IPO readiness.
          </>,
          <>Liaised on the analytics roadmap for content and marketing hyper-personalisation.</>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Studies",
    institutions: [
      {
        name: "The University of Hong Kong",
        description: (
          <>
            BBA in Information Systems, Finance minor. First Class Honours, Dean's List.
            Sciences Po–HKU dual degree programme.
          </>
        ),
      },
      {
        name: "Sciences Po Paris",
        description: <>BA in Political Science and Economics.</>,
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Skills",
    skills: [
      {
        title: "AI and agents",
        description: (
          <>
            Agentic workflow design, LLM evaluation against ground truth, prompt design with
            domain experts, and human-in-the-loop controls.
          </>
        ),
        tags: [
          { name: "Gemini" },
          { name: "Prompt engineering" },
          { name: "MCP" },
          { name: "Python" },
        ],
        images: [],
      },
      {
        title: "Data and BI",
        description: (
          <>Data modelling, dashboards and data storytelling for operations and executives.</>
        ),
        tags: [
          { name: "SQL" },
          { name: "Databricks" },
          { name: "Power BI" },
          { name: "Tableau" },
          { name: "R" },
        ],
        images: [],
      },
      {
        title: "Delivery and design",
        description: (
          <>
            Requirements, integration design, SIT and UAT, cutover, change management, and UI
            prototyping.
          </>
        ),
        tags: [{ name: "Figma", icon: "figma" }, { name: "Oracle WMS Cloud" }],
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Notes on deploying AI",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
  // Contents list above posts and projects on phones (features.mobileToc)
  mobileToc: {
    title: "On this page",
  },
  // The offer to jump back into a post or project (features.resumeReading)
  resumeReading: {
    prompt: "Pick up where you left off?",
    action: "Continue",
  },
  // The toolbar for sharing a selected passage of a post or project (features.quoteShare)
  quoteShare: {
    toolbar: "Share quote",
    shareOn: (platform) => `Share quote on ${platform}`,
    copy: "Copy quote",
    copied: "Quote copied to clipboard",
    copyFailed: "Couldn't copy the quote",
    hint: "Quote selected. Press Tab to share it.",
  },
  // Topic chips above the blog listing (features.tagFilter)
  tagFilter: {
    all: "All",
    label: "Filter posts by topic",
    results: (count, tag) => `${count} ${count === 1 ? "post" : "posts"} about ${tag}`,
  },
  // The line under a post's title, next to its date
  postMeta: {
    updated: "Updated",
    readingTime: (minutes) => `${minutes} min read`,
  },
  // Read counts beside the date on posts and projects (features.viewCounts)
  viewCounts: {
    reads: (formatted, count) => `${formatted} ${count === 1 ? "read" : "reads"}`,
  },
  // The like button on posts and projects (features.likes)
  likes: {
    label: (count, kind) => `Like this ${kind}, ${count} ${count === 1 ? "like" : "likes"}`,
  },
  // Images in posts and projects that open in the photo viewer (features.imageZoom).
  // The viewer's own text is in gallery.viewer.labels
  imageZoom: {
    open: (alt) => (alt ? `View larger: ${alt}` : "View image larger"),
  },
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `AI, data and operations projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
  // Posts a project lists under `related`, and the card back on each post (features.relatedWriting)
  relatedWriting: {
    title: "Related writing",
    fromProject: "From the project",
  },
  // Links to the previous and next project (features.projectNavigation)
  projectNavigation: {
    label: "More projects",
    previous: "Previous project",
    next: "Next project",
  },
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `Sailing and teaching, by ${person.name}`,
  // Shown by search engines with each photo. year is the photo's year, or the current one
  copyrightNotice: (year) => `© ${year} ${person.name}`,
  // The full-screen viewer a photo opens in. Set display: false to enlarge one photo at a time instead
  viewer: {
    display: true,
    // ?photo=<file name> in the address bar, so a link opens that photo
    deepLink: true,
    // false serves the original files instead of resized copies (saves Vercel image quota)
    optimizeImages: true,
    labels: {
      dialog: "Photo viewer",
      open: (alt) => `View ${alt}`,
      close: "Close photo viewer",
      previous: "Previous photo",
      next: "Next photo",
      counter: (current, total) => `Photo ${current} of ${total}`,
      error: "Couldn't load this photo",
      retry: "Try again",
    },
  },
  // Add your own photos to public/images/gallery/ and list them here, then turn the
  // gallery on in once-ui.config.ts ("/gallery": true). Suggested first set:
  //   { src: "/images/gallery/x41-regatta.jpg", alt: "Racing the X-41 in Victoria Harbour", title: "Helming in the Milk Series", year: "2025" },
  //   { src: "/images/gallery/langkawi-passage.jpg", alt: "Harmony 38 at anchor in Langkawi", title: "152 nm around Langkawi", year: "2025" },
  //   { src: "/images/gallery/stem-class.jpg", alt: "Students building a circuit in a STEM class", title: "Teaching STEM", year: "2026" },
  images: [
  ],
};

export { person, social, newsletter, backToTop, home, about, blog, work, gallery, search, footer };
