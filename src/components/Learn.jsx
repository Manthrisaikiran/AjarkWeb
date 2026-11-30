const VALUES = [
  "Solution-Focused",
  "Results-Driven",
  "Affordable",
  "Transparent",
  "Experience",
  "Quality",
];

const STAGES = [
  {
    title: "Foundation & Platform Setup",
    icon: "◈",
    modules: [
      {
        number: 1,
        icon: "📘",
        title: "Introduction to Digital Marketing",
        introHeading: "What is Digital Marketing?",
        intro: "Digital Marketing is the strategic practice of promoting products, services, or brands using digital channels such as search engines, social media, email, and websites. Unlike traditional marketing, it allows for real-time data analysis, precise audience targeting, and measurable ROI. It encompasses the entire online presence of a business, connecting them with potential customers where they spend most of their time: the internet.",
        concepts: [
          "Uses digital channels (Search, Social, Email, Mobile)",
          "Data-driven decisions and real-time analytics",
          "Two-way communication with customers",
          "Cost-effective compared to traditional media",
        ],
        whyHeading: "Why is Digital Marketing Important?",
        why: "In today's digital-first world, a business without a digital marketing strategy is invisible. Digital marketing levels the playing field, allowing small businesses to compete with global corporations. It provides the tools to reach a global audience, engage with customers personally, and track the effectiveness of every dollar spent.",
        benefits: [
          "Global Reach: Break geographical barriers and sell worldwide.",
          "Measurable Results: Track clicks, conversions, and ROI in real-time.",
          "Targeted Audience: Reach exactly who you want based on demographics and interests.",
          "Cost Efficiency: Higher engagement at a fraction of TV or print costs.",
          "Brand Reputation: Build trust through content and social proof.",
        ],
        topics: [
          "What is Digital Marketing?",
          "Core Fundamentals and Evolution of Digital Marketing",
          "Traditional vs. Digital Marketing",
          "Importance of Digital Marketing in Today's Business",
          "Understanding the Digital Marketing Ecosystem",
          "Real-Time Industry Case Studies",
          "Business-Specific Digital Strategies",
        ],
        tasks: [
          "Identify digital marketing opportunities for a business",
          "Analyze competitors' digital presence",
        ],
      },
      {
        number: 2,
        icon: "🌐",
        title: "Website & Hosting Essentials",
        topics: [
          "What is a Website & Why it's Crucial for Marketing",
          "Role of Websites in Local & Global Business",
          "Types of Websites (Static, Dynamic, CMS-based)",
          "Domain Registration, Hosting Setup & Name Servers",
        ],
        additionalTopics: 3,
        tasks: [
          "Students receive a free domain & hosting to launch their own portfolio website",
        ],
        detailsComingSoon: true,
      },
      {
        number: 3,
        icon: "⚡",
        title: "Content Delivery Network (CDN)",
        introHeading: "What is a CDN?",
        intro: "A Content Delivery Network (CDN) is a globally distributed network of servers that delivers web content to users based on their geographic location. CDNs cache static content like images, CSS, and JavaScript files on edge servers around the world, reducing latency and improving load times dramatically.",
        concepts: [
          "Distributed server network across the globe",
          "Caches static assets closer to users",
          "Reduces server load and bandwidth costs",
          "Improves security against DDoS attacks",
        ],
        whyHeading: "Why CDN is Crucial for Performance",
        why: "Website speed directly impacts user experience, SEO rankings, and conversion rates. A 1-second delay in page load can reduce conversions by 7%. CDNs ensure your content loads fast regardless of where your visitors are located.",
        benefits: [
          "2x to 10x faster website loading speeds",
          "Improved SEO rankings (speed is a ranking factor)",
          "Better user experience and lower bounce rates",
          "Enhanced security with DDoS protection",
          "Reduced hosting costs through caching",
        ],
        topics: [
          "What is a CDN & Why It's Needed",
          "How CDN Improves Website Speed",
          "Popular CDN Providers (Cloudflare, AWS CloudFront)",
          "Step-by-Step CDN Implementation",
          "Real-Time Speed Optimization Techniques",
          "Real-Time Speed Optimization (2x to 10x faster websites)",
        ],
      },
      {
        number: 4,
        icon: "🧩",
        title: "WordPress CMS Mastery",
        introHeading: "What is WordPress?",
        intro: "WordPress is the world's most popular Content Management System (CMS), powering over 43% of all websites on the internet. It's an open-source platform that allows you to create, manage, and publish content without coding knowledge. From blogs to e-commerce stores, WordPress is versatile and powerful.",
        concepts: [
          "Powers 43%+ of all websites globally",
          "Open-source and highly customizable",
          "Thousands of themes and plugins available",
          "SEO-friendly architecture",
        ],
        whyHeading: "Why Master WordPress?",
        why: "WordPress skills are essential for any digital marketer. You'll be able to launch landing pages, create sales funnels, build client websites, and manage content without depending on developers. It's the fastest way to go from idea to live website.",
        benefits: [
          "Launch websites in hours, not weeks",
          "Full control over design with Elementor",
          "E-commerce capability with WooCommerce",
          "Client work opportunities and freelancing",
          "No coding required for professional results",
        ],
        topics: [
          "Why WordPress is the #1 CMS",
          "WordPress Installation & Configuration",
          "WordPress.org vs. WordPress.com",
          "Top 5 WordPress Themes & Must-Have Plugins",
          "Elementor Page Builder Mastery",
          "Astra Pro Theme Integration",
          "WooCommerce E-Commerce Setup",
          "Payment Gateway Integration",
          "Real-Time Landing Page Design",
        ],
        ecommerce: [
          "WooCommerce Setup from Scratch",
          "Product, Billing & Shipping Setup",
          "Payment Gateway Integration",
          "Building an Online Store",
        ],
      },
      {
        number: 5,
        icon: "📊",
        title: "Google Analytics (GA4), Search Console & Tag Manager",
        topics: [
          "GA4 vs. Universal Analytics",
          "Setup, Tracking, and Custom Reports",
          "Hands-on Dashboard Practice",
          "Webmaster Tool Setup",
        ],
        additionalTopics: 5,
        detailsComingSoon: true,
      },
      {
        number: 6,
        icon: "✍️",
        title: "Blogging with Blogger.com",
        topics: [
          "What is Blogging & Why It Still Matters",
          "How to Create a Blog Using Blogger",
          "Connecting a Custom Domain",
          "AdSense Monetization Strategies",
        ],
        additionalTopics: 1,
        detailsComingSoon: true,
      },
    ],
  },
  {
    title: "Core Marketing Channels",
    icon: "◉",
    modules: [
      {
        number: 7,
        icon: "🔍",
        title: "SEO (Search Engine Optimization) Mastery",
        introHeading: "What is SEO?",
        intro: "Search Engine Optimization (SEO) is the process of optimizing your website to rank higher in search engine results pages (SERPs). It involves technical optimization, content creation, and link building to increase organic (free) traffic from Google and other search engines.",
        concepts: [
          "On-Page SEO: Content, keywords, meta tags",
          "Off-Page SEO: Backlinks, social signals, citations",
          "Technical SEO: Site speed, mobile, crawlability",
          "Local SEO: Google Business Profile, local citations",
        ],
        whyHeading: "Why SEO is Essential",
        why: "53% of all website traffic comes from organic search. Unlike paid ads, SEO provides sustainable, long-term traffic without ongoing costs per click. It's the highest ROI marketing channel when done correctly.",
        benefits: [
          "Free, sustainable traffic growth",
          "Higher trust compared to paid ads",
          "Compounds over time (content keeps working)",
          "Local SEO drives foot traffic to stores",
          "Essential skill for any digital marketer",
        ],
        topics: [
          "SEO Fundamentals & Ranking Factors",
          "On-Page, Off-Page & Technical SEO",
          "On-Page SEO Best Practices",
          "Off-Page SEO & Link Building",
          "Backlink Building Strategies",
          "Technical SEO Audits",
          "Keyword Research with AI Tools",
          "SEO Tools: Ahrefs, SEMrush, Ubersuggest",
          "Live SEO Audits and Reports",
          "Local SEO & Google Business Profile",
        ],
        tasks: [
          "Optimize your own WordPress or Blogger website using SEO techniques",
        ],
      },
      {
        number: 8,
        icon: "📱",
        title: "Social Media Optimization (SMO)",
        introHeading: "What is Social Media Optimization?",
        intro: "Social Media Optimization (SMO) is the process of optimizing your social media profiles and content to increase brand visibility, engagement, and follower growth. It's about making your social presence as effective as possible organically.",
        concepts: [
          "Profile optimization across all platforms",
          "Content strategy and posting schedules",
          "Hashtag research and implementation",
          "Community engagement and growth tactics",
        ],
        whyHeading: "Why SMO is Critical for Brands",
        why: "4.9 billion people use social media globally. Your social profiles are often the first touchpoint with potential customers. Optimized profiles build trust, drive traffic, and convert followers into customers.",
        benefits: [
          "Increased brand visibility and reach",
          "Higher engagement rates organically",
          "Better brand credibility and trust",
          "Drive traffic to website without ads",
          "Career opportunities in social media management",
        ],
        topics: [
          "Role of Social Media in Branding",
          "Optimizing Business Profiles on Facebook, Instagram, LinkedIn, Twitter",
          "Optimizing Business Profiles (Facebook, Instagram, LinkedIn, Twitter)",
          "Content Strategy & Engagement Growth",
          "Content Strategy & Calendar Planning",
          "Engagement Growth Tactics",
          "Meta (Facebook) Optimization Techniques",
          "Instagram Profile & Bio Optimization",
          "LinkedIn for B2B Marketing",
          "Social Media Career Opportunities",
        ],
      },
      {
        number: 9,
        icon: "📣",
        title: "Social Media Marketing (SMM)",
        introHeading: "What is Social Media Marketing?",
        intro: "Social Media Marketing (SMM) involves using paid advertising on social platforms like Facebook, Instagram, LinkedIn, and TikTok to reach target audiences. It's about running strategic ad campaigns that drive traffic, leads, and sales.",
        concepts: [
          "Paid advertising on social platforms",
          "Advanced audience targeting options",
          "Multiple ad formats (image, video, carousel)",
          "Conversion tracking and optimization",
        ],
        whyHeading: "Why Learn Paid Social Advertising?",
        why: "Organic reach on social media has declined significantly. Paid social is now essential to reach your target audience at scale. Meta Ads alone reach over 3 billion people monthly.",
        benefits: [
          "Precise targeting by demographics, interests, behaviors",
          "Retargeting website visitors and customers",
          "Scalable lead generation campaigns",
          "Measurable ROI and conversion tracking",
          "High-demand skill for agencies and freelancers",
        ],
        topics: [
          "Meta Business Suite Setup",
          "Facebook & Instagram Ads Mastery",
          "Audience Targeting & Retargeting",
          "Audience Targeting & Custom Audiences",
          "Pixel & Events Setup",
          "Pixel & Conversion Events Setup",
          "Retargeting Strategies",
          "Ad Creative Best Practices",
          "Campaign Optimization Techniques",
          "Lead Generation Campaign Setup",
        ],
        tasks: ["Launch a Lead Generation Campaign on Meta Ads"],
      },
      {
        number: 10,
        icon: "🎯",
        title: "Search Engine Marketing (SEM)",
        introHeading: "What is Search Engine Marketing?",
        intro: "Search Engine Marketing (SEM) is paid advertising on search engines like Google and Bing. When someone searches for keywords related to your business, your ads appear at the top of results. It's intent-based marketing at its finest.",
        concepts: [
          "Pay-Per-Click (PPC) advertising model",
          "Intent-based targeting (people actively searching)",
          "Immediate visibility and traffic",
          "Complete control over budget and targeting",
        ],
        whyHeading: "Why Google Ads is Essential",
        why: "Google processes 8.5 billion searches per day. SEM puts you in front of people actively looking for your products or services. It's the fastest way to generate leads and sales with measurable ROI.",
        benefits: [
          "Immediate traffic and visibility",
          "Target high-intent searchers ready to buy",
          "Complete budget control (any budget works)",
          "Detailed analytics and conversion tracking",
          "Complements SEO for full search coverage",
        ],
        topics: [
          "Google Ads Campaign Setup",
          "Search, Display, and Video Ads",
          "Keyword Research & Match Types",
          "YouTube Ads & Remarketing",
          "YouTube Ads Strategy",
          "Remarketing & Audience Targeting",
          "Conversion Tracking & Analytics",
          "Conversion Tracking Setup",
          "PPC Strategy & Bid Optimization",
          "Google Ads Certification Prep",
        ],
        tools: ["Google Ads", "Keyword Planner", "GTM"],
      },
      {
        number: 11,
        icon: "✉️",
        title: "Email Marketing Essentials",
        introHeading: "What is Email Marketing?",
        intro: "Email marketing is direct communication with your audience through email. It includes newsletters, promotional campaigns, automated sequences, and transactional emails. With an average ROI of $42 for every $1 spent, it's the highest-ROI marketing channel.",
        concepts: [
          "Direct access to customer inboxes",
          "Automated campaigns and sequences",
          "Segmentation for personalized messaging",
          "Measurable opens, clicks, and conversions",
        ],
        whyHeading: "Why Email Marketing is King",
        why: "You own your email list. Unlike social media followers, email subscribers are yours forever. Email converts 3x better than social media and gives you direct access to communicate with customers on your terms.",
        benefits: [
          "$42 ROI for every $1 spent",
          "Own your audience (no algorithm changes)",
          "Nurture leads through the sales funnel",
          "Automated revenue while you sleep",
          "Personalization at scale",
        ],
        topics: [
          "Introduction to Email Marketing",
          "Cold Emails vs Campaign Emails",
          "Tools: Mailchimp, Brevo, ConvertKit",
          "Building & Growing Email Lists",
          "Email Copywriting Best Practices",
          "Automation & Drip Campaigns",
          "Creating High-Converting Sequences",
          "Email Analytics & Optimization",
        ],
      },
      {
        number: 12,
        icon: "🔗",
        title: "Affiliate Marketing",
        introHeading: "What is Affiliate Marketing?",
        intro: "Affiliate marketing is a performance-based marketing model where you earn commissions by promoting other companies' products. When someone buys through your unique affiliate link, you get paid a percentage of the sale. It's a path to passive income.",
        concepts: [
          "Earn commissions promoting products",
          "No need to create your own products",
          "Performance-based (paid for results)",
          "Works with content, SEO, or paid ads",
        ],
        whyHeading: "Why Learn Affiliate Marketing?",
        why: "Affiliate marketing is a $17+ billion industry. It's how many content creators and bloggers generate passive income. Once you set up affiliate content that ranks or gets traffic, it can earn money for years.",
        benefits: [
          "Passive income potential",
          "No product creation or inventory",
          "Low startup costs",
          "Work from anywhere",
          "Scalable through content and ads",
        ],
        topics: [
          "How Affiliate Marketing Works",
          "Joining Top Affiliate Networks",
          "Joining Top Affiliate Networks (Amazon, ClickBank)",
          "Choosing Profitable Niches",
          "Creating Affiliate Content",
          "Traffic Generation & Funnel Building",
          "Traffic Generation Strategies",
          "Funnel Building for Affiliates",
          "Affiliate Campaign Monetization",
          "Secrets to Earning Passive Income",
        ],
        tasks: [
          "Set up affiliate links and learn to drive traffic through SEO, Ads, and Social Media",
        ],
      },
    ],
  },
  {
    title: "Advanced Tools & Career",
    icon: "✦",
    modules: [
      {
        number: 13,
        icon: "🧰",
        title: "Digital Marketing Tools",
        introHeading: "What are Digital Marketing Tools?",
        intro: "Digital marketing tools are software applications that help marketers execute, measure, and optimize their campaigns. From SEO analysis to design creation, the right tools make you 10x more productive and effective.",
        concepts: [
          "SEO tools for research and analysis",
          "Design tools for visual content",
          "AI tools for content creation",
          "Analytics tools for data insights",
        ],
        whyHeading: "Why Tools Matter",
        why: "The difference between amateur and professional marketers is often the tools they use. Knowing how to leverage SEMrush, Ahrefs, Canva, and AI tools gives you a competitive edge and makes your work more efficient.",
        benefits: [
          "Data-driven decision making",
          "Professional-quality outputs",
          "Time savings through automation",
          "Competitive analysis capabilities",
          "Stay ahead with AI-powered tools",
        ],
        topics: [
          "Tools Overview: SEMrush, Ahrefs, Canva, ChatGPT, Jasper, Writesonic",
          "SEO Tools: SEMrush, Ahrefs, Ubersuggest",
          "Design Tools: Canva, Figma",
          "AI Writing: ChatGPT, Jasper, Writesonic",
          "Chrome Extensions for SEO, Ads & Analytics",
          "Chrome Extensions for Marketing",
          "Project Management: Trello, Notion",
          "Social Media Tools: Buffer, Hootsuite",
          "Premium Toolkits & AI Resources",
          "Tool Integration Best Practices",
        ],
      },
      {
        number: 14,
        icon: "💼",
        title: "Freelancing Roadmap",
        introHeading: "What is Freelancing?",
        intro: "Freelancing is working independently for multiple clients rather than being employed by one company. As a digital marketing freelancer, you offer services like SEO, social media management, content creation, or ad management to businesses worldwide.",
        concepts: [
          "Work independently with multiple clients",
          "Set your own rates and schedule",
          "Global marketplace opportunity",
          "Build your personal brand",
        ],
        whyHeading: "Why Freelancing Changes Everything",
        why: "Freelancing offers freedom, flexibility, and unlimited earning potential. Top digital marketing freelancers earn $50-$200+ per hour. With the skills from this course, you can start earning from anywhere in the world.",
        benefits: [
          "Work from anywhere in the world",
          "Set your own rates (no income ceiling)",
          "Choose clients and projects you love",
          "Build a personal brand and reputation",
          "Path to starting your own agency",
        ],
        topics: [
          "Introduction to Freelancing Platforms",
          "Introduction to Freelancing Platforms (Fiverr, Upwork, Freelancer)",
          "Setting Up Fiverr, Upwork, Freelancer Profiles",
          "How to Build a Strong Portfolio",
          "Building a Strong Portfolio",
          "Client Communication Secrets",
          "Proposal Writing Templates",
          "Pricing Your Services",
          "Payment & Project Handling",
          "Action Plan to Get First Client",
        ],
      },
      {
        number: 15,
        icon: "🤖",
        title: "AI-Powered Digital Marketing",
        introHeading: "What is AI in Digital Marketing?",
        intro: "AI-powered digital marketing uses artificial intelligence tools to automate, optimize, and enhance marketing efforts. From content creation with ChatGPT to image generation with Midjourney, AI is revolutionizing how marketers work.",
        concepts: [
          "AI content generation and writing",
          "Automated campaign optimization",
          "Predictive analytics and insights",
          "Image and video generation",
        ],
        whyHeading: "Why AI is the Future of Marketing",
        why: "Marketers using AI are 3x more productive. AI doesn't replace marketers—it supercharges them. Those who master AI tools now will have a massive advantage in the job market for years to come.",
        benefits: [
          "10x content production speed",
          "Better ad targeting and optimization",
          "Automated customer insights",
          "Competitive advantage in the market",
          "Future-proof your marketing career",
        ],
        topics: [
          "AI Tools for SEO, Content, Ads, and Analytics",
          "AI Tools for SEO (SurferSEO, NeuronWriter)",
          "AI Content Creation (ChatGPT, Claude, Jasper)",
          "Automating Marketing Workflows",
          "ChatGPT, Copy.ai, Jasper, SurferSEO, Midjourney, and More",
          "AI for Ad Copy and Creatives",
          "Image Generation (Midjourney, DALL-E)",
          "ChatGPT Prompt Engineering",
          "Real-Time AI Use Cases for Marketers",
          "Real-Time AI Use Cases",
          "Future of Marketing with AI",
        ],
      },
    ],
  },
];

const CITIES = [
  "Bangalore (Bengaluru)",
  "Gurgaon (Gurugram)",
  "Hyderabad",
  "Pune",
  "Mumbai",
  "Chennai",
  "Noida",
];

const SECTORS = [
  { icon: "⌘", title: "Technology and Software Development" },
  { icon: "🛍", title: "E-Commerce" },
  { icon: "✚", title: "Healthcare" },
  { icon: "₹", title: "Finance and Fintech" },
  { icon: "▣", title: "Education and EdTech" },
  { icon: "▥", title: "Data Science and Analytics" },
  { icon: "✳", title: "Artificial Intelligence and Machine Learning" },
  { icon: "▶", title: "Media and Entertainment" },
  { icon: "↗", title: "Startups and Tech Incubators" },
];

function ModuleCard({ module }) {
  const teaser = module.intro || module.topics[0];

  return (
    <details className={`learn-module${module.detailsComingSoon ? " has-note" : ""}`}>
      <summary aria-label={`View details for module ${module.number}: ${module.title}`}>
        <span className="learn-module-topline">
          <span className="learn-module-number">{String(module.number).padStart(2, "0")}</span>
          <span className="learn-module-icon" aria-hidden="true">{module.icon}</span>
        </span>
        <span className="learn-module-title">{module.title}</span>
        <span className="learn-module-teaser">{teaser}</span>
        <span className="learn-view-details">
          View Details <span className="learn-view-icon" aria-hidden="true">+</span>
        </span>
      </summary>

      <div className="learn-module-content">
        {module.intro && (
          <section className="learn-detail-section">
            <h4>{module.introHeading}</h4>
            <p>{module.intro}</p>
            {module.concepts && (
              <ul className="learn-detail-list learn-concepts">
                {module.concepts.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
          </section>
        )}

        {module.why && (
          <section className="learn-detail-section learn-why-section">
            <h4>{module.whyHeading}</h4>
            <p>{module.why}</p>
            {module.benefits && (
              <ul className="learn-detail-list learn-benefits">
                {module.benefits.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
          </section>
        )}

        <section className="learn-detail-section">
          <h4>Topics Covered</h4>
          <ul className="learn-detail-list learn-topics">
            {module.topics.map((topic) => <li key={topic}>{topic}</li>)}
          </ul>
          {module.additionalTopics && (
            <p className="learn-missing-topics">
              The original curriculum preview lists {module.additionalTopics} additional topics, but does not show their names.
            </p>
          )}
        </section>

        {module.ecommerce && (
          <section className="learn-detail-section">
            <h4>E-Commerce Development</h4>
            <ul className="learn-detail-list learn-topics">
              {module.ecommerce.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        )}

        {module.tasks && (
          <section className="learn-detail-section">
            <h4>Practical Tasks</h4>
            <ul className="learn-detail-list learn-task-list">
              {module.tasks.map((task) => <li key={task}>{task}</li>)}
            </ul>
          </section>
        )}

        {module.tools && (
          <section className="learn-detail-section">
            <h4>Tools Used</h4>
            <ul className="learn-tool-list">
              {module.tools.map((tool) => <li key={tool}>{tool}</li>)}
            </ul>
          </section>
        )}

        {module.detailsComingSoon && (
          <aside className="learn-details-note">
            <b>Module Details Coming Soon</b>
            <p>We are currently curating high-quality content for this module.</p>
          </aside>
        )}

        <a className="learn-enquire" href="#contact">
          Enquire About Course <span aria-hidden="true">↗</span>
        </a>
      </div>
    </details>
  );
}

export default function Learn() {
  const moduleCount = STAGES.reduce((count, stage) => count + stage.modules.length, 0);

  return (
    <section className="learn learn-page" id="learn">
      <div className="learn-course-hero">
        <div className="learn-hero-glow" aria-hidden="true" />
        <div className="wrap learn-course-hero-grid">
          <div className="learn-course-intro">
            <span className="learn-eyebrow"><span /> AJARK IT Solutions <i>•</i> LEARNING</span>
            <h2>AI-Powered <span>Digital Marketing</span> Course</h2>
            <p>
              Comprehensive 15-module program designed to transform you into a skilled digital marketing professional
            </p>
            <a className="learn-course-cta" href="#learn-curriculum">
              Explore the curriculum <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="learn-course-overview" aria-label={`${moduleCount}-module course overview`}>
            <span className="learn-overview-orbit learn-overview-orbit-one" aria-hidden="true" />
            <span className="learn-overview-orbit learn-overview-orbit-two" aria-hidden="true" />
            <div className="learn-overview-card">
              <span className="learn-overview-label">COURSE OVERVIEW</span>
              <strong>{String(moduleCount).padStart(2, "0")}</strong>
              <span className="learn-overview-caption">ORIGINAL COURSE MODULES</span>
              <div className="learn-overview-stages">
                {STAGES.map((stage, index) => (
                  <div key={stage.title}>
                    <span>0{index + 1}</span>
                    <b>{stage.title}</b>
                  </div>
                ))}
              </div>
            </div>
            <span className="learn-overview-spark" aria-hidden="true">✦</span>
          </div>
          <div className="learn-values" aria-label="Course values">
            {VALUES.map((value, index) => (
              <span className={`learn-value learn-value-${index + 1}`} key={value}>
                <i aria-hidden="true">{["✓", "↗", "◇", "◎", "✦", "✳"][index]}</i>
                {value}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap learn-curriculum" id="learn-curriculum">
        <div className="learn-curriculum-head">
          <div>
            <span className="learn-section-kicker">THE COMPLETE COURSE</span>
            <h3>Explore the 15-module curriculum.</h3>
          </div>
          <p>Open any module to explore its original description, topics, practical tasks, and tools.</p>
        </div>

        <div className="learn-stages">
          {STAGES.map((stage, stageIndex) => (
            <section className={`learn-stage learn-stage-${stageIndex + 1}`} key={stage.title}>
              <div className="learn-stage-heading">
                <span className="learn-stage-icon" aria-hidden="true">{stage.icon}</span>
                <div>
                  <span className="learn-stage-label">STAGE 0{stageIndex + 1} <i>•</i> MODULES {String(stage.modules[0].number).padStart(2, "0")}–{String(stage.modules[stage.modules.length - 1].number).padStart(2, "0")}</span>
                  <h3>{stage.title}</h3>
                </div>
                <span className="learn-stage-count">{stage.modules.length} modules</span>
              </div>
              <div className="learn-module-grid">
                {stage.modules.map((module) => <ModuleCard module={module} key={module.number} />)}
              </div>
            </section>
          ))}
        </div>
      </div>

      <div className="learn-careers">
        <div className="wrap learn-careers-wrap">
          <div className="learn-career-heading">
            <span className="learn-section-kicker">CAREER OPPORTUNITIES</span>
            <h3>Where digital marketing demand is growing.</h3>
          </div>

          <section className="learn-career-group" aria-labelledby="learn-cities-heading">
            <div className="learn-career-subhead">
              <span className="learn-career-icon" aria-hidden="true">⌖</span>
              <h4 id="learn-cities-heading">Top Cities for Advanced AI-Powered Digital Marketing Demand</h4>
            </div>
            <div className="learn-city-grid">
              {CITIES.map((city, index) => (
                <div className="learn-city-card" key={city}>
                  <span className="learn-city-icon" aria-hidden="true">{["⌖", "⌖", "⌖", "⌖", "⌖", "⌖", "⌖"][index]}</span>
                  <span>{city}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="learn-career-group" aria-labelledby="learn-sectors-heading">
            <div className="learn-career-subhead">
              <span className="learn-career-icon" aria-hidden="true">▦</span>
              <h4 id="learn-sectors-heading">Key Sectors Driving Demand</h4>
            </div>
            <div className="learn-sector-grid">
              {SECTORS.map((sector) => (
                <div className="learn-sector-card" key={sector.title}>
                  <span aria-hidden="true">{sector.icon}</span>
                  <b>{sector.title}</b>
                </div>
              ))}
            </div>
          </section>

          <a className="learn-career-cta" href="#contact">
            Enquire About Course <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
