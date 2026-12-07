const ORGANIZATIONS = Object.freeze({
  berkadia: {
    name: "Berkadia",
    logo: "assets/logos/berkadia-logo.svg",
    website: "https://www.berkadia.com",
  },
  gitam: {
    name: "GITAM Deemed to be University",
    logo: "assets/logos/gitam-logo.png",
    website: "https://www.gitam.edu",
  },
  nss: {
    name: "National Service Scheme (NSS)",
    logo: "assets/logos/nss-logo.jpg",
    website: "https://nss.gov.in",
  },
  itc: {
    name: "ITC Limited",
    logo: "assets/logos/itc-logo.svg",
    website: "https://www.itcportal.com",
  },
});

// Portfolio content and linked credentials.
export const profile = {
  name: "Venkat Naveen Medarametla",
  brandMark: "VN",
  title: "Senior Software Engineer II",
  location: "Hyderabad, India",
  headlineLines: ["Engineering", "what’s next."],
  introduction:
    "I’m a Senior Software Engineer II at Berkadia, where I build and optimize prompts for our internal document extraction engine. I work with users to identify the fields they need and test how accurately the engine extracts them. My broader work spans full-stack applications, real-time Salesforce integrations, and monitoring with Grafana and Kubernetes.",
  heroCredentials: [
    { label: "Certificate in Agentic AI – IIT Bombay", href: "#iit-bombay-agentic-ai" },
    { label: "Certified Salesforce Developer", href: "#credentials" },
  ],
  photo: "assets/profile.jpg",
  photoSmall: "assets/profile-800.jpg",
  careerStartDate: "2019-02-01",

  links: {
    email: "mailto:venkatnaveen1693@gmail.com",
    linkedin: "https://www.linkedin.com/in/venkat-medarametla/",
    github: "https://github.com/VenkatNaveenMedarametla",
    resume: "assets/Venkat-Naveen-Resume.pdf",
  },

  about: {
    summary: [
      "My current work starts with asking users what they need to find in a document. I write and refine field-level prompts for Berkadia’s internal extraction engine. I test the returned values and citations against gold-standard examples and use the results to revise the prompts.",
      "Over seven years in software engineering, I’ve taken full-stack applications and Salesforce integrations from design through cloud deployment and production support. At Berkadia, I helped deliver Salesforce updates in real time across 30+ data streams, built a version-controlled release workflow adopted by Salesforce teams, and prototyped permission-aware Salesforce access through the Model Context Protocol (MCP).",
    ],
    focusAreas: [
      "Working with users to define the fields they need from PDFs, Excel workbooks, and Word documents",
      "Configuring extraction prompts that return field values with supporting source citations",
      "Checking field-level accuracy against gold-standard examples before finalizing prompts",
    ],
  },

  projects: [
    {
      id: "us-filings",
      category: "IIT Bombay · Team capstone",
      title: "US Filings Analyst Desk",
      summary: "I built the data pipeline, search, and analyst memory for a team research tool. Analysts can trace a passage to its SEC filing and carry their preferences into the next review.",
      technologies: ["Hybrid retrieval (RAG)", "Chroma", "SQLite", "LangGraph", "LangChain", "Python", "BM25", "Reciprocal rank fusion"],
      sourceUrl: "https://github.com/VenkatNaveenMedarametla/US-Filings-Analyst-Desk",
      details: {
        context: "IIT Bombay · Agentic AI team capstone",
        question: "How can an analyst compare companies across years and trace each finding back to a filing?",
        sections: [
          { title: "Project overview", text: "Our team built US Filings Analyst Desk for analysts researching US public companies. An analyst can ask how Microsoft’s and Alphabet’s operating margins changed over three years and what risks each company disclosed. The desk brings the figures, relevant filing passages, and a cited research note into one review." },
          { title: "From question to approved note", text: "The analyst reviews a research plan covering the companies and fiscal years in scope. Research agents retrieve filing passages and financial facts, and Python calculates the margins. A writer drafts the note, a critic checks its supporting evidence, and the analyst reviews the figures and citations before approving publication. Editing the draft requires fresh approval." },
          { title: "My work · Data, retrieval, and memory", text: "I built the layer that supplies evidence to the research agents. I ingested SEC filings and XBRL facts, split annual reports by section, kept tables intact, and assigned stable IDs to passages and tables so an analyst could trace a claim to its source." },
          { title: "How I implemented search and memory", text: "I used Python BM25 to rank keyword matches from SQLite and Chroma to find passages with similar meaning. I combined the rankings with reciprocal rank fusion and added an optional reranker. I kept analyst preferences, approved notes, and prior coverage in a separate SQLite store so a preference such as “always include a peer comparison” could carry into the next review." },
          { title: "How we checked the evidence", text: "In the saved offline retrieval run, the top five results contained every labelled relevant passage across 32 development queries on a fixture corpus (Recall@5 of 1.0). A separate team test traces Microsoft’s fiscal 2008 revenue of $60.42 billion to its XBRL fact ID, fiscal year end, and SEC accession." },
        ],
      },
    },
    {
      id: "transactional-outbox",
      category: "Berkadia · Data integration",
      title: "Salesforce event delivery",
      summary: "I helped move both historical records and live updates across 30+ Salesforce data streams. As we improved the pipeline, batches that had taken about a minute finished in seconds.",
      technologies: ["Salesforce", "Event sourcing", "CQRS", "Python"],
      details: {
        context: "Berkadia · Event-driven systems",
        question: "How do downstream applications keep up with Salesforce changes during daily operations and migrations?",
        sections: [
          { title: "The delivery problem", text: "Search and other applications needed a reliable way to receive changes, including when existing Salesforce data was migrated or cleaned up. I worked on event-based delivery so applications could subscribe to the records they needed." },
          { title: "My operational responsibility", text: "I managed transfers across 30+ streams, supported migrations, and wrote Python scripts to compare records and reconcile downstream data after Salesforce cleanup. I also helped other teams integrate their applications with Salesforce." },
          { title: "Monitoring", text: "I built Grafana dashboards and alerts to surface delivery failures. They gave the team a place to investigate when a downstream application was missing an expected update." },
        ],
      },
    },
    {
      id: "property-search",
      category: "Berkadia · Property search",
      title: "Finding comparable properties",
      summary: "I built and supported Property Search. Mortgage bankers and investment sales advisors use it to find nearby properties and build a list of comparables for a subject property.",
      technologies: ["OpenSearch", "Node.js", "Salesforce"],
      details: {
        context: "Berkadia · Full-stack engineering",
        question: "Which nearby properties make a useful comparison for a buyer or seller?",
        sections: [
          { title: "The advisor’s task", text: "A banker or advisor starts with a subject property, searches within a radius, and filters by property type. They can save a shortlist of comparables to support a conversation about the subject property’s value." },
          { title: "One record per property", text: "I designed a property-level search index that brings listing, sale, loan, and rental history together. The interface can request a property and its related history in one API call. OpenSearch also supports text searches when the user starts with a name or description." },
          { title: "Keeping the comparison useful", text: "I worked on the integrations that keep property information current and make saved comparison lists available in Salesforce. My responsibility continued after launch through data migrations, reconciliation, and application support." },
        ],
      },
    },
    {
      id: "salesforce-delivery",
      category: "Berkadia · Developer tooling",
      title: "Version-controlled Salesforce releases",
      summary: "I built a Salesforce release pipeline with Salesforce CLI and Azure Pipelines. Salesforce teams across Berkadia adopted it to review changes in Git and automate deployments.",
      technologies: ["Salesforce CLI", "Azure Pipelines", "Git"],
      details: {
        context: "Berkadia · Release engineering",
        question: "How do you keep a reviewed release consistent with a Salesforce environment that can also change directly?",
        sections: [
          { title: "The starting point", text: "Our team deployed Salesforce changes manually. I researched how to use Salesforce CLI in Azure Pipelines and designed a branching and pull-request workflow around Salesforce metadata." },
          { title: "The decision that mattered", text: "A release could succeed and still leave Git out of date if someone had added a field directly in Salesforce. I automated a post-release comparison so the team could review those differences and bring the repository back into sync." },
          { title: "Adoption", text: "The pipeline became a release workflow used by Salesforce teams across Berkadia. Developers could review a proposed change, validate it before deployment, and reconcile the deployed configuration afterward." },
        ],
      },
    },
  ],

  experience: [
    {
      organization: ORGANIZATIONS.berkadia,
      summary: "Commercial real estate services for multifamily and commercial property clients.",
      location: "Hyderabad, India",
      roles: [
        {
          title: "Senior Software Engineer II",
          period: "Feb 2026 – Present",
          scope: "I build and optimize prompts for Berkadia’s internal document extraction engine.",
          workMode: "Hybrid",
          highlights: [
            "Worked with users to define fields and configured extraction prompts for 7+ PDFs. The work also covers Excel and Word documents.",
            "Compare extracted fields and source citations against gold-standard examples, then refine prompts based on the results.",
            "Prototyped Salesforce access for an internal assistant through MCP, using existing Salesforce permissions. I also deliver Salesforce enhancements and cross-system integrations.",
          ],
        },
        {
          title: "Senior Software Engineer",
          period: "Feb 2024 – Jan 2026",
          scope: "I took responsibility for integrations across Salesforce and full-stack applications, and helped other teams use them.",
          workMode: "Hybrid",
          project: { id: "salesforce-delivery", label: "Read the Salesforce release notes" },
          highlights: [
            "Added automated testing to Salesforce CI/CD and automated post-release comparisons between Salesforce and Git.",
            "Reworked comparable-property identification using Lightning Web Components and Node.js. Built Salesforce integration APIs and a CQRS subscription model, and led a refinance calculation integration from design through production.",
            "Built an Excel add-in for extracting worksheet data and downloadable PDFs generated from Salesforce records using Handlebars and Puppeteer.",
            "Built Grafana dashboards and alerts to investigate Salesforce-to-database delivery issues. Wrote low-level designs and mentored Salesforce developers in full-stack engineering.",
          ],
        },
        {
          title: "Software Engineer",
          period: "Aug 2021 – Jan 2024",
          scope: "I expanded Salesforce data delivery and introduced a version-controlled release workflow.",
          workMode: "Remote",
          project: { id: "transactional-outbox", label: "Read the event delivery notes" },
          highlights: [
            "Built the Salesforce CLI pipeline and pull-request workflow on Azure Pipelines that other Salesforce teams adopted.",
            "Supported migrations and live data delivery across 30+ streams, using Python to reconcile records after cleanups.",
            "Built loan calculation and refinancing modules, and developed Python REST APIs and backend processes for email marketing.",
          ],
        },
        {
          title: "Associate Software Engineer",
          period: "Feb 2019 – Jul 2021",
          scope: "I evaluated OCR engines, then joined a Salesforce team to build property search.",
          workMode: "On-site",
          project: { id: "property-search", label: "Read the Property Search notes" },
          highlights: [
            "Created a test set of digital and scanned PDFs and benchmarked OCR engines, including Tesseract, for conversion to Excel. The team used my findings to select its engines.",
            "Built property search REST APIs in Elasticsearch using aggregations and bulk indexing, and helped synchronize Salesforce records with the search index in real time.",
          ],
        },
      ],
    },
  ],

  expertise: [
    {
      category: "AI & document extraction",
      items: ["Prompt engineering", "Gold-standard evaluation", "Model Context Protocol (MCP)", "Hybrid retrieval (RAG)", "Persistent agent memory", "FastAPI integration", "Multimodal agent orchestration"],
    },
    {
      category: "Full-stack engineering",
      items: ["JavaScript", "Node.js", "TypeScript", "React", "Express.js", "REST APIs", "Python", "Handlebars.js"],
    },
    {
      category: "Salesforce & integration",
      items: ["Salesforce", "Apex", "Lightning Web Components", "Salesforce CLI"],
    },
    {
      category: "Data & search",
      items: ["OpenSearch", "Elasticsearch", "MySQL", "Event sourcing", "CQRS"],
    },
    {
      category: "Cloud & delivery",
      items: ["AWS", "Amazon S3", "Docker", "Kubernetes", "Azure DevOps", "Git", "CI/CD"],
    },
    {
      category: "Observability & practices",
      items: ["Grafana dashboards and alerts", "Kubernetes workload monitoring", "Kibana", "Agile", "HLD & LLD", "Test-driven development", "Mocha", "Datadog"],
    },
  ],

  dailyTools: ["Cursor", "VS Code", "DBeaver", "Postman", "Lens", "Lucid Chart"],

  education: [
    {
      degree: "B.Tech, Computer Science",
      organization: ORGANIZATIONS.gitam,
      location: "Hyderabad, India",
      period: "2015 – 2019",
      grade: "CGPA 8.57",
    },
  ],

  professionalEducation: {
    id: "iit-bombay-agentic-ai",
    name: "Certificate in Agentic AI",
    institution: "IIT Bombay Educational Outreach",
    coordinator: "Prof. Arpit Agarwal",
    period: "13 June to 31 October 2026",
    credentialId: "18fa",
    verifyUrl: "https://www.cep.iitb.ac.in/course/certificate/verify/18fa/",
    curriculum: "Designed AI agents that reason, plan, and use enterprise data, tools, and APIs. The course covered multi-agent workflows, deployment, evaluation, security, and human oversight.",
    projectId: "us-filings",
  },

  certifications: [
    {
      group: "AI & MCP",
      name: "Introduction to Model Context Protocol",
      issuer: "Anthropic",
      issued: "Jul 2025",
      credentialId: "vabeewk55y23",
      verifyUrl: "https://verify.skilljar.com/c/vabeewk55y23",
    },
    {
      group: "AI & MCP",
      name: "Model Context Protocol: Advanced Topics",
      issuer: "Anthropic",
      issued: "Jul 2025",
      credentialId: "nchgwsq9yj9x",
      verifyUrl: "https://verify.skilljar.com/c/nchgwsq9yj9x",
    },
    {
      group: "Salesforce",
      name: "Salesforce Certified Administrator (SCA)",
      issuer: "Salesforce",
      issued: "Jan 2024",
      credentialId: "4036589",
    },
    {
      group: "Salesforce",
      name: "Salesforce Certified Platform Developer I",
      issuer: "Salesforce",
      issued: "Aug 2023",
      credentialId: "3573894",
    },
    {
      group: "Salesforce",
      name: "Salesforce Certified Associate",
      issuer: "Salesforce",
      issued: "May 2023",
      credentialId: "3429118",
    },
    {
      group: "Security",
      name: "Security White Belt",
      issuer: "Security Journey",
      issued: "Feb 2024",
      verifyUrl: "https://my.securityjourney.com/api/certificates/21Is5DVKOvwGEo48oARxcP/berkadia",
    },
    {
      group: "Security",
      name: "Security Yellow Belt",
      issuer: "Security Journey",
      issued: "Feb 2024",
      verifyUrl: "https://my.securityjourney.com/api/certificates/GFuzlOMVv0Gw9AJWtxKeG/berkadia",
    },
    {
      group: "Additional",
      name: "CPR/AED/First Aid",
      issuer: "NIST Institute Private Limited",
      issued: "Jun 2019",
      credentialId: "00396723",
    },
  ],

  professionalAwards: [
    {
      title: "LEAP Achiever Award",
      year: "Jun 2026",
      note: "Ranked among the top five in Berkadia’s leadership development cohort.",
      organization: ORGANIZATIONS.berkadia,
    },
    {
      title: "Berkadia Change Maker",
      year: "Feb 2023",
      note: "Recognized for proactively identifying opportunities for the greater good and inspiring lasting impact.",
      organization: ORGANIZATIONS.berkadia,
    },
    {
      title: "Stellar Performer of the Year, Innovation",
      year: "Dec 2021",
      note: "Recognized for innovation at the 2021 annual awards ceremony.",
      organization: ORGANIZATIONS.berkadia,
    },
  ],

  academicAndVolunteerAwards: [
    {
      title: "University Merit Award for Excellence in Academics and Social Activities",
      year: "Mar 2019",
      note: "Awarded by GITAM University Hyderabad for academic performance and event organization.",
      organization: ORGANIZATIONS.gitam,
    },
    {
      title: "Best NSS Leader",
      year: "Mar 2019",
      note: "Awarded by National Service Scheme GITAM Hyderabad for leading 400 volunteers.",
      organization: ORGANIZATIONS.nss,
    },
  ],

  professionalContributions: [
    {
      role: "JavaScript Trainer",
      description: "Taught JavaScript to a cohort of 16 new hires.",
    },
    {
      role: "Mentor",
      description: "Mentored teammates in full-stack development.",
    },
  ],

  leadership: [
    {
      role: "Member, Innovation Event Organizing Committee",
      description: "Led innovation events across Berkadia.",
      organization: ORGANIZATIONS.berkadia,
    },
    {
      role: "Advisory Committee Member",
      period: "Jul 2018 – Apr 2019",
      organization: ORGANIZATIONS.nss,
    },
    {
      role: "Student Lead",
      period: "Jul 2016 – Jul 2018",
      description:
        "Directed 400 volunteers on tree plantation drives, blood donation and medical camps, anti-drug awareness, and community outreach.",
      organization: ORGANIZATIONS.nss,
    },
    {
      role: "Vice President",
      period: "Jun 2017 – Jul 2018",
      description: "Street Cause, GITAM Division.",
      organization: ORGANIZATIONS.gitam,
    },
    {
      role: "Campus Head, WOW Initiative",
      period: "Jun 2017 – Apr 2018",
      description: "ITC Limited.",
      organization: ORGANIZATIONS.itc,
    },
    {
      role: "Marketing & Publishing Team Member, PR & Media Cell",
      organization: ORGANIZATIONS.gitam,
    },
  ],
};
