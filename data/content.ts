// content.ts

export const siteMeta = {
  name: "Cullum & Co",
  tagline: "I'm Scott Cullum, an independent creative technologist. I join agency creative teams early and build working prototypes they can put in front of a client.",
  url: "https://cullumandco.com",
  email: "scott@cullumandco.com",
  social: {
    linkedin: "https://www.linkedin.com/in/scullum/",
  },
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "#contact" },
];

// ---------- HOME ----------

export const homePage = {
  hero: {
    eyebrow: "Scott Cullum / Creative technology for agencies",
    // `strip` is set on the marigold strip. Together they read as one sentence.
    title: { lead: "Some ideas need to be made before they can be", strip: "understood." },
    intro:
      "Your creative team has an idea. The client wants to see it. I’ll sit down with you, figure out the tricky part and build something we can put in their hands.",
    primary: { label: "Send me the brief", href: `mailto:${siteMeta.email}` },
    secondary: { label: "See the work", href: "#work" },
    print: {
      src: "/images/art/practice-room.webp",
      alt: "Two-color print of a microphone on a stand at an industrial window, with Baltimore rooftops, a low sun and the Shot Tower outside.",
      width: 760,
      height: 504,
      caption: "Practice room / Baltimore",
    },
  },
  howIHelp: {
    heading: "Bring me in early.",
    items: [
      {
        title: "Kick the idea around.",
        body: "We’ll talk through what someone actually does. What happens after the first tap? What should it feel like?",
      },
      {
        title: "Build the part we’re unsure of.",
        body: "I’ll make a working version of the interaction that could make or break the idea. We’ll try it together and see where we can push it.",
      },
      {
        title: "Put it in front of someone.",
        body: "You’ll get a prototype to show your client and a clear account of what works, what we simulated and what it’ll take to ship.",
      },
    ],
  },
  featuredWork: {
    heading: "Selected work",
    projects: [
      {
        slug: "wwf-together",
        credit: "Scott Cullum at AKQA",
        description: "Tilt the iPad and a penguin’s dark back and white belly help it disappear from view.",
        linkLabel: "See how WWF Together moves",
      },
      {
        slug: "verizon-express-store",
        credit: "Scott Cullum at AKQA",
        description: "A wall of synchronized displays and a self-service kiosk, tried at full scale before the store was real.",
        linkLabel: "See how we built the Verizon store",
      },
    ],
    archive: { label: "See all the work", href: "/work" },
  },
};

// ---------- ABOUT ----------

export const aboutPage = {
  hero: {
    label: "About Scott Cullum",
    title: { lead: "I got into code to make my designs", strip: "respond." },
    intro:
      "I started in graphic design and got into programming because I wanted to make the things I was designing move and respond. I’ve worked between the two ever since.",
  },
  scanner: {
    src: "/images/art/two-passes.webp",
    alt: "Print of a hand dragging a handheld scanner over a maple leaf. Behind the scanner the leaf breaks into blocks and streaks.",
    heading: "Two passes, two pictures",
    body: [
      "Drag a handheld scanner across a leaf and your hand ends up in the picture. Go too fast and the image tears. Go again and it tears somewhere else.",
      "That’s how I like to work with new tools. Try something, look closely at what comes back, then change how you’re holding it. AI is one of the tools I use this way. The questions stay the same. Does it respond the way you’d expect? Does it feel good to use?",
    ],
  },
  sections: [
    {
      id: "scott-cullum",
      heading: "Where I learned it",
      body: [
        "My work grew from campaign and commerce sites at Under Armour to apps, platforms and retail experiences at AKQA, then to Head of Technology at Red Antler.",
        "At AKQA, my design partner Liz and I worked out how gestures could tell an animal’s story for WWF Together. The team earned an Apple Design Award. For Verizon Express Store, my creative partner Jim and I learned what was possible by building at full scale, first in the office and then in a warehouse.",
        "At Red Antler, I worked with early-stage companies and lean teams. Prototypes helped everyone see what they were agreeing to.",
      ],
    },
    {
      id: "wwt",
      heading: "What I do at WWT",
      body: [
        "I’m Director of Creative Technology at World Wide Technology. I built a creative technology practice there to bring technologists into early design conversations. It has grown into a collaborative partner across disciplines.",
        "Ignition Zero and Project AIR are WWT programs from that work. They belong to WWT and aren’t part of Cullum & Co.",
      ],
    },
    {
      id: "cullum-and-co",
      heading: "What Cullum & Co. is",
      body: [
        "Cullum & Co. is my independent practice. I join an agency’s creative team while the idea is still taking shape, argue over the details with you and build the prototype myself.",
        "I’m based near Washington, DC, and work remotely with teams across the country.",
      ],
    },
  ],
};

// ---------- SERVICES ----------

// Section ids are public deep links from earlier versions of this page. Keep them.
export const servicesPage = {
  hero: {
    label: "Services / A first project",
    title: { lead: "What’s the part you can’t quite", strip: "picture?" },
    intro:
      "Bring me a live brief. We’ll find the one question the idea depends on, and I’ll build something you can use to answer it.",
  },
  agreement: {
    id: "direction-and-decisions",
    label: "Before we start",
    heading: "We agree on four things.",
    items: [
      { title: "One question", body: "What do we need to see working before anyone can say yes to the idea?" },
      { title: "The scope", body: "What I’ll build, what we’ll fake and what we’ll leave alone." },
      { title: "A fixed fee", body: "One price for the project, settled before I start." },
      { title: "A handoff date", body: "A day the prototype is in your hands, set around your client meeting." },
    ],
  },
  example: {
    label: "Illustrative brief / Mobile ordering",
    note: "This is a made-up example, not client work.",
    heading: "Reorder lunch with one tap.",
    body: [
      "Say your client wants customers to reorder lunch with one tap. Easy enough. What if the side they had last time is sold out?",
      "I’d build that moment. We’d put it on a phone, try a few ways to swap the side and see if the order still feels easy.",
    ],
    facts: [
      { label: "The question", value: "Can we swap a sold-out side without losing the one-tap feeling?" },
      { label: "What I’d build", value: "The reorder and a few versions of the swap, running on a phone." },
      { label: "What we’d simulate", value: "The menu, the stock and the payment." },
    ],
  },
  handoff: {
    id: "prototyping-and-technical-leadership",
    label: "At the handoff",
    heading: "Here’s what you’ll have.",
    items: [
      { title: "A working prototype", body: "Something your client can pick up and try." },
      { title: "A walkthrough", body: "I’ll take your team through how it behaves and why, so you can present it." },
      { title: "The limitations", body: "A plain list of what works, what we simulated and what we didn’t test." },
      { title: "Next steps", body: "What it’ll take to ship, written for the people who’d build it." },
    ],
  },
  together: {
    id: "helping-teams-work-better",
    label: "Working together",
    heading: "Your client. Your team. I’m in the room.",
    body: [
      "You keep the client relationship. I join your creative team while the idea is taking shape, question the details and build the prototype myself.",
      "The project ends at the handoff. If it raises another question worth building, we’ll treat that as a new brief.",
    ],
    cta: { label: "See the work", href: "/work" },
  },
};

// ---------- WORK ----------

export const workPage = {
  hero: {
    label: "Work",
    title: "Things I helped make.",
    intro:
      "Client work from AKQA, my work at World Wide Technology and a few experiments of my own. Each project names where it was made and what I did.",
  },
  // Independent experiments stay apart from commissioned and employer work.
  groups: [
    { company: "AKQA", heading: "Client work at AKQA", label: "AKQA" },
    { company: "World Wide Technology", heading: "At World Wide Technology", label: "WWT / Professional experience" },
    { company: "Cullum & Co", heading: "Independent experiments", label: "Cullum & Co. / Self-initiated" },
  ],
  projects: [
    {
      slug: "cadence",
      name: "Cadence",
      company: "Cullum & Co",
      tagline:
        "An open-source context layer that helps coding agents adapt to how you're working.",
      image: "/images/work/cadence/cadence.webp",
      imageAlt: "Cadence website with the headline “Agents that read the room.” beside a small music-reading panel.",
      externalUrl: "https://cullumco.github.io/cadence/",
      externalLabel: "Visit the Cadence site →",
      sections: [
        {
          heading: "",
          body: [
            "A prompt can leave out how you want to work: whether you're exploring a decision, trying to ship, or returning after a break. I'm building Cadence to give coding agents that context, using signals from the work around the prompt.",
            "I developed it in the open through Cullum & Co, with an alpha implemented as a macOS-first Claude Code plugin. It adds an inspectable context block to each prompt, describing pace, tone, posture, and proactivity while leaving your words intact.",
          ],
        },
        {
          heading: "Making the context visible",
          body: [
            "Time, git state, prompt rhythm, music, Focus mode, and a self-reported state inform four independent dials. You can inspect what the agent receives, and your explicit instructions take precedence.",
            "The aim is to let the agent adjust its response to the situation. A question about retry logic might call for a concrete implementation when you're shipping, or a slower discussion of trade-offs when you're exploring. That is the behavior the context layer is designed to support.",
          ],
        },
      ],
    },
    {
      slug: "kettel",
      name: "Kettel",
      company: "Cullum & Co",
      tagline:
        "A shared planning workspace for strategy, design, and engineering teams working with coding agents.",
      image: "/images/work/kettel/kettel.webp",
      imageAlt: "Kettel website with a shared plan annotated by strategy, creative and technology.",
      externalUrl: "https://kettel.cullum.co",
      externalLabel: "Visit the Kettel site →",
      sections: [
        {
          heading: "",
          body: [
            "When a team's work moves into one person's conversation with a coding agent, the thinking behind it can become hard for everyone else to see or shape. Kettel gives strategy, design, and engineering a shared place to develop the plan before implementation.",
            "Kettel is a product from my practice, Cullum & Co, developed in the open. Its central artifact is a structured Markdown plan in the team's git repository, with an owner for each section and attributed annotations. The plan can be handed to a coding agent without giving it access to Kettel.",
          ],
        },
        {
          heading: "Keeping the thinking with the handoff",
          body: [
            "Strategy contributes intent, design contributes direction, and engineering contributes the technical approach. A linked notebook holds research, customer quotes, and technical experiments so the agent can follow the relationships behind the plan.",
            "The plan file, notebook, and agent integration are open source. The handoff is self-contained for tools such as Claude Code, Cursor, and Windsurf, so the team's reasoning can travel with the work.",
          ],
        },
      ],
    },
    {
      slug: "ignition-zero-project-air",
      name: "Ignition Zero & Project AIR",
      company: "World Wide Technology",
      tagline:
        "Two programs I created at WWT for product exploration and custom AI solution development.",
      image: "/images/work/ignition/ignition-zero-project-air.avif",
      imageAlt: "Sparks and a flame against a dark background.",
      sections: [
        {
          heading: "",
          body: [
            "At World Wide Technology, I created Ignition Zero and Project AIR for clients with different starting points. Some needed to test a product idea; others needed a custom AI model, workflow, or proof of concept.",
            "I separated those needs into two programs. Ignition Zero uses early prototypes to support product decisions. Project AIR brings engineering, data, and technology partners together around feasibility and solution development.",
          ],
        },
        {
          heading: "Ignition Zero",
          body: [
            "A short intake and close collaboration between design and engineering give the team a starting point for exploration. AI-assisted engineering supports prototypes of multiple directions in parallel, with feedback used to narrow the options. Stakeholders can review something working before committing to a direction.",
          ],
        },
        {
          heading: "Project AIR",
          body: [
            "Project AIR provides a framework for developing custom models, workflows, and proofs of concept. Engineering, data, and partner expertise inform what is feasible and how a client could adopt the solution. The scope can include a working proof of concept or an adoption roadmap.",
          ],
        },
      ],
    },
    {
      slug: "real-time-ai-translation",
      name: "Real-Time AI Translation for a Defense Agency",
      company: "World Wide Technology",
      tagline:
        "An offline translation prototype demonstrated in three weeks for a defense agency.",
      image: "/images/work/defense/real-time-ai-translation.jpg",
      imageAlt: "Dark vehicle interior with a laptop and communications equipment.",
      externalUrl: "https://www.wwt.com/case-study/real-time-ai-translation-expands-tactical-intelligence-for-defense-agency",
      sections: [
        {
          heading: "",
          body: [
            "A defense agency needed to translate large volumes of open-source intelligence, but cloud services could not meet its security constraints. I led the design of an offline prototype combining speech recognition, document translation, and automated information retrieval.",
            "The team demonstrated real-time translation in three weeks. The working prototype reduced manual translation from hours to minutes and operated without internet connectivity.",
          ],
        },
        {
          heading: "Working within the security and language constraints",
          body: [
            "The prototype ran in an air-gapped environment inside a secure AI proving ground. The team refined regional language models to preserve dialect and cultural nuance, and optimized GPU inference for real-time output. Those constraints shaped both the architecture and the translation workflow.",
          ],
        },
      ],
    },
    {
      slug: "wwf-together",
      name: "WWF Together",
      company: "AKQA",
      tagline: "How do you make someone feel close to an animal they’ll never meet? We started with their hands.",
      description:
        "How Scott Cullum and his design partner Liz used tilt and flap gestures to tell animal stories in WWF Together, AKQA’s Apple Design Award-winning iPad app.",
      image: "/images/work/wwf/wwf-together.webp",
      imageAlt: "Three iPads showing WWF Together, surrounded by origami pandas and other animals.",
      videoUrl: "https://www.youtube.com/embed/pCkjfC5se7c",
      sections: [
        {
          heading: "",
          body: [
            "At AKQA, my design partner Liz and I worked out how a gesture could tell an animal’s story. Each animal got its own idea, and the iPad itself became part of it.",
          ],
        },
        {
          heading: "How does a penguin hide?",
          body: [
            "Tilt the iPad and you can see how a penguin’s dark back and white belly help it disappear from view, from above and from below.",
            "For the monarch butterfly, we asked people to flap the iPad. Try doing that with a straight face.",
          ],
        },
        {
          heading: "Holding the bar together",
          body: [
            "External developers built the app with us. When I joined, quality and deadlines were slipping. Liz and I set a bar for how each interaction should feel, and I worked with the developers to turn our feedback into something they could act on.",
            "The team shipped the app and earned an Apple Design Award.",
          ],
        },
      ],
    },
    {
      slug: "verizon-express-store",
      name: "Verizon Express Store",
      company: "AKQA",
      tagline: "We built a store in the office. Then we built it again in a warehouse.",
      description:
        "How an AKQA team prototyped Verizon Express Store at full scale. Scott Cullum worked on the BrightSign back wall and supported the kiosk and display sync.",
      image: "/images/work/verizon/verizon-express-store.webp",
      imageAlt: "Verizon Express store with a wall-sized display, a pickup counter and self-service screens.",
      videoUrl: "https://player.vimeo.com/video/521468161?title=0&byline=0&portrait=0",
      sections: [
        {
          heading: "",
          body: [
            "Verizon wanted to test a smaller, faster store where people could help themselves. Jim, my creative partner at AKQA, kept pushing us to try things at full scale. That’s how we learned what was possible.",
          ],
        },
        {
          heading: "What I worked on",
          body: [
            "I worked on the back wall, a large display driven by BrightSign players. I also supported the team on the kiosk and on keeping the displays in sync.",
          ],
        },
        {
          heading: "Why we built it twice",
          body: [
            "A screen on a desk can’t tell you how a store feels to walk into. So we built one in the office, then built it again in a warehouse, and worked it out standing up.",
            "The prototype eventually went into a live store pilot.",
          ],
        },
      ],
    },
    {
      slug: "audiusa",
      name: "AudiUSA.com",
      company: "AKQA",
      tagline:
        "Front-end leadership for a platform redesign that made model-year updates easier to deliver.",
      image: "/images/work/audi/audiusa.webp",
      imageAlt: "AudiUSA.com on a phone, tablet and laptop, each showing a red Audi.",
      videoUrl: "https://player.vimeo.com/video/350079404?title=0&byline=0&portrait=0",
      sections: [
        {
          heading: "",
          body: [
            "Audi's U.S. website was slow and difficult to update. The content system struggled with complex vehicle data, and the front end limited the experience the brand wanted. I led AKQA's front-end team across architecture, workflows, and design prototyping for the redesign.",
            "We delivered a more stable, flexible platform and a faster model-year update process. My focus was a reusable component base and a development process that worked across the client and agency teams.",
          ],
        },
        {
          heading: "Making the redesign easier to maintain",
          body: [
            "I used design prototypes to explore the experience while defining reusable components for implementation. The delivery process had to connect teams in San Francisco, Washington, DC, and within Audi, so architecture and workflow decisions were part of the same effort.",
          ],
        },
      ],
    },
    {
      slug: "aarp-now",
      name: "AARP Now",
      company: "AKQA",
      tagline:
        "A mobile product vision organized around the value of AARP membership.",
      image: "/images/work/aarp/aarp-now.webp",
      imageAlt: "Three phones showing AARP Now events, news and member offers.",
      videoUrl: "https://www.youtube.com/embed/2KvnUApNEcs",
      sections: [
        {
          heading: "",
          body: [
            "AARP members struggled to navigate core mobile features and see the value of membership. I joined AKQA's team to refine the product concept, working on user needs, the member-value narrative, and the proposition behind the app.",
            "After the initial pitch raised questions from AARP's leadership, we spent the following weeks revising the vision with client stakeholders. We reexamined what the app should do for members and produced a more focused set of flows and feature priorities to guide the MVP.",
          ],
        },
      ],
    },
    {
      slug: "watchdogs-digital-shadow",
      name: "Ubisoft Watch_Dogs: Digital Shadow",
      company: "AKQA",
      tagline:
        "A data-driven social campaign that turned Facebook's open graph into a narrative about personal exposure.",
      image: "/images/work/watchdogs/watchdogs-digital-shadow.webp",
      imageAlt: "Digital Shadow title over a grid of personal photos and the line “We know who you care about.”",
      videoUrl: "https://www.youtube.com/embed/Dvn5aegzcts",
      sections: [
        {
          heading: "",
          body: [
            "Ubisoft wanted to bring the surveillance themes of Watch_Dogs into the real world. I joined AKQA's concept team, shaping the narrative, refining how we interpreted data, and building prototypes that let the client judge the tone, flow, and boundaries of the experience.",
            "As the budget narrowed, the work moved from several launch moments to one execution: Digital Shadow. It became the lead social campaign for the Watch_Dogs launch, using people's Facebook data to make personal exposure tangible.",
          ],
        },
        {
          heading: "Turning available data into a personal story",
          body: [
            "At the time, Facebook's Open Graph exposed connections and behavioral signals that could support the experience. We used those signals to describe who interacted with your posts, which relationships looked unbalanced, and how those patterns could be used in social engineering.",
            "The prototypes helped us connect that personal audit to the game's narrative and the campaign's user journey. The experience drew on data available through the platform at the time; it did not depend on hacking users.",
          ],
        },
      ],
    },
  ],
};

// ---------- TIMELINE ----------

export const timelinePage = {
  hero: {
    title: "Experience",
    subtitle: "More than two decades building, leading, and shaping the space between design, engineering, and strategy.",
  },
  timeline: [
    {
      period: "2023–Present",
      company: "World Wide Technology",
      companyUrl: "https://www.wwt.com",
      role: "Director of Creative Technology",
      location: "St Louis, Missouri · Remote",
      description: [
        "I lead a team focused on applying emerging technology, especially AI, to enterprise work. We build prototypes and tools, develop technical proposals, and help teams evaluate possible approaches.",
        "I introduced Project AIR, a program for custom AI solutions, and Ignition Zero, a framework for AI-assisted product exploration.",
      ],
      highlights: [
        "Applied AI (LLMs, coding agents, architecture patterns)",
        "Prototyping as a strategy tool",
        "Technical framing for enterprise sales",
        "Designing and leading cross-functional teams",
        "Making complex systems legible and actionable",
      ],
    },
    {
      period: "2021–2023",
      company: "Red Antler",
      companyUrl: "https://www.redantler.com",
      role: "Head of Technology",
      location: "Brooklyn, New York · Remote",
      description: [
        "Brought a creative technologist's lens to a brand-first agency. My role was part builder, part translator—helping early-stage companies make smart technical bets while expanding the agency's POV on what technology could do.",
        "I led engineering efforts across a portfolio of DTC and SaaS brands, from fast-turn marketing sites to scalable platform builds. I also introduced standards, tooling, and delivery patterns to support growth without sacrificing craft.",
        "When resources were limited, I pushed for smarter use of no-code and modular systems. When expectations were unclear, I built prototypes that helped teams align. And when clients didn't know what they needed yet—I helped them figure it out.",
      ],
      highlights: [
        "Technical strategy for brand and product work",
        "Engineering leadership in lean environments",
        "Modular systems and JAMstack architecture",
        "No-code/low-code enablement",
        "Prototypes to sell, scope, and steer",
      ],
      clients: ["Figure", "Shopify Ventures", "Expressable"],
    },
    {
      period: "2009–2021",
      company: "AKQA",
      companyUrl: "https://www.akqa.com",
      role: "Developer to Director of Creative Technology",
      location: "San Francisco, CA and Washington, DC · On-site",
      description: [
        "Twelve years of building, leading, and evolving what creative technology meant inside one of the industry's most awarded agencies. I started as a front-end developer and eventually led emerging tech efforts across multiple offices—prototyping new interactions, onboarding major accounts, and mentoring teams through both polish and chaos.",
        "My work ranged from early mobile web to Alexa skills, from pitch sprints to production launches. I helped shape the relationship between technology and creativity—ensuring our ideas worked as well as they looked.",
      ],
      highlights: [
        "Worked on the BrightSign back wall for Verizon's Express retail pilot, and supported the kiosk and display sync",
        "Shaped gesture interactions for WWF Together, which earned the team an Apple Design Award",
        "Created a dungeon-quest Alexa skill for Bethesda's E3 showcase",
        "Supported Audi of America through a major platform transition as they named AKQA AOR",
      ],
      focus: [
        "Creative development and front-end architecture",
        "Prototyping across platforms (mobile, voice, retail)",
        "Technical leadership across global teams",
        "Scoping and delivery for brand-centric innovation work",
        "Building client trust through craft and clarity",
      ],
    },
    {
      period: "2006–2009",
      company: "Under Armour",
      companyUrl: "https://www.underarmour.com",
      role: "Manager - Interactive Technology",
      location: "Baltimore, Maryland · On-site",
      description: [
        "Joined as e-commerce became a core growth engine. I led development for campaign sites and boutique commerce tools, supporting key brand moments like the launch of Under Armour's footwear category and the relaunch of its women's line.",
        "I worked across marketing, product, and engineering to scale UnderArmour.com through three major iterations—helping grow DTC revenue from $4M to over $100M. Along the way, I helped shape how the brand delivered digital content at speed without compromising quality.",
      ],
      highlights: [
        "Front-end development for campaign and commerce experiences",
        "Cross-functional delivery with brand, marketing, and product teams",
        "Scalable architecture for high-traffic retail",
        "Fast-turn production for new product launches",
        "Elevating technical craft inside a brand-led organization",
      ],
    },
    {
      period: "2004–2006",
      company: "Congruent Media",
      role: "Lead Designer",
      location: "Baltimore, Maryland · On-site",
      description: [],
      highlights: [],
    },
    {
      period: "2003–2004",
      company: "North Charles Street Design Organization",
      companyUrl: "https://www.ncsdo.com",
      role: "Web Developer",
      location: "Baltimore, Maryland · On-site",
      description: ["Contract position focused on web development."],
      highlights: [],
    },
    {
      period: "1999–2002",
      company: "Radicus Internet",
      role: "Web Designer",
      location: "Baltimore, Maryland Area",
      description: [],
      highlights: [],
    },
    {
      period: "1998–2004",
      company: "Headcold Laboratories",
      role: "Partner",
      location: "Baltimore, Maryland Area",
      description: ["Freelance partnership focused on early web design and development."],
      highlights: [],
    },
  ],
  education: {
    school: "University of Maryland Baltimore County",
    period: "1997–2001",
  },
};

// ---------- FOOTER ----------

export const footer = {
  heading: "Send me the brief.",
  invitation: "A sketch works, too. Tell me what you’re trying to make and the part you’re still figuring out.",
  email: siteMeta.email,
  linkedinLabel: "LinkedIn",
  tagline: "Scott Cullum / Creative technologist",
};
