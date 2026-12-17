// ─────────────────────────────────────────────────────────────
//  The full case studies, shown as exhibits in the museum.
//  Text taken over unchanged from the old portfolio pages; edit it here.
//
//    headline, intro   the exhibit's opening (HTML: <em>, <strong>)
//    facts             the wall label: [label, value] pairs
//    heroCaption       small print under the big picture
//    parts             the rooms of the exhibit, each a list of blocks:
//      cards   short framed notes (title + text)
//      pull    one sentence, said big
//      work    a piece of work: kicker, title, paras, image { src, alt }
//              interests: highlights it for visitors who came for those
//      list    outcomes
//    learned           "What She learned", the closing note
// ─────────────────────────────────────────────────────────────

export const caseDetails = {
  adintelligence: {
    headline: "Raising a data analytics platform's design and strategy <em>maturity</em>.",
    intro: "An <strong>enterprise ad-intelligence platform</strong>, where customers track competitor spend, analyse market allocation and monitor ad airings across very large datasets. A powerful product that had grown feature by feature, with direction set largely on assumption and feedback, with no shared design system underneath. Veronika was brought in to raise its product design and strategy maturity, first through a focused one-month diagnostic, then an ongoing transformation.",
    facts: [["Sector", "Advertising · Media monitoring · Analytics"], ["Platform", "Enterprise SaaS · Desktop-first web application"], ["Scope", "Diagnostic · Research · Design system · Product strategy"], ["Duration", "Oct 2025 – Jul 2026"], ["Type", "Client project"]],
    heroCaption: "The visuals have been adapted to protect client confidentiality. All data shown is illustrative.",
    parts: [
      {
        title: "The challenge",
        blocks: [
          {
            type: 'cards',
            cards: [
              { title: "From assumption-driven decisions to real validation", html: "Product decisions were often based on internal assumptions or feedback from individual clients. The team had no regular way of checking whether those needs were shared by a wider group of users." },
              { title: "No scalable design foundation", html: "The interface had grown without a unifying system, creating inconsistency, friction and slow development." },
              { title: "Same data for different needs", html: "The same product had to serve two main personas: deep-analysis users and quick-answer users. This was a hypothesis that needed testing." },
            ],
          },
          { type: 'pull', html: "How do you design a product for someone who needs an answer in thirty seconds and someone who spends the afternoon digging into the data?" },
        ],
      },
      {
        title: "Some of what Veronika worked on",
        blocks: [
          {
            type: 'work',
            kicker: "Phase 1 · Oct–Nov 2025",
            title: "The first month",
            interests: ["leadership", "ai"],
            paras: [
              "Veronika spent her first month getting to know the product, its users and the team behind it. The assessment covered product strategy, design and opportunities for automation.",
              "She interviewed stakeholders and customers, audited the interface and mapped out user journeys. She also put together initial personas and explored different directions for the product.",
              "Together with the team, she helped define a product North Star for the following year and prioritise the changes needed to get there.",
            ],
            image: { src: "assets/projects/ai-work1.webp", alt: "UX audit, user journeys and recommendations" },
          },
          {
            type: 'work',
            kicker: "Research insights → strategy",
            title: "Understanding how people use the platform",
            interests: ["research", "data"],
            paras: [
              "Veronika and a researcher interviewed customers from both market segments. They spoke to buyers, analysts, executives, sellers and researchers, ranging from people new to the platform to experienced users.",
              "They followed up with a survey to see how common the patterns from the interviews were.",
              "The research confirmed that some people needed to explore the data in depth, while others wanted an answer as quickly as possible. It also revealed users who didn’t quite fit either group.",
              "The team added a new criterion to the way they scored features for the roadmap. <strong>How strongly did users want or need each feature?</strong> When the team rescored the backlog, the priorities for the next six months changed. Some items moved from the icebox onto the roadmap.",
            ],
            image: { src: "assets/projects/ai-work3.webp", alt: "Findings from interviews and the customer survey" },
          },
          {
            type: 'work',
            kicker: "Product design",
            title: "Quick improvements &amp; exploration",
            interests: ["ai", "research"],
            paras: [
              "Alongside the strategy work, she turned quick wins from the audit into concrete UX improvements and sent the tickets straight to development. She also explored next-generation features, including a <em>personalised homepage concept</em> with AI insights. To help users find relevant information sooner, she tested the concept with users before any code was written.",
            ],
            image: { src: "assets/projects/ai-work5.webp", alt: "A personalised homepage with AI-generated insights" },
          },
          {
            type: 'work',
            kicker: "Design foundations",
            title: "Design system &amp; DesignOps from scratch",
            interests: ["design-system"],
            paras: [
              "In phase two, Veronika built the platform's first design system: foundations, tokens and a documented component library. She embedded design into the product development lifecycle with a lightweight <em>DesignOps workflow</em>. It's now in active use by engineering, making development faster and more consistent.",
            ],
            image: { src: "assets/projects/ai-work2.webp", alt: "Design foundations, tokens and components" },
          },
        ],
      },
      {
        title: "Outcomes & impact",
        blocks: [
          {
            type: 'list',
            items: [
              "The team had a shared vision for the following year and a prioritised list of recommendations across product, design and automation.",
              "The team used evidence of user demand to <strong>reprioritise the next six months of work</strong>, bringing previously shelved features onto the roadmap.",
              "The first usability improvements went live, and the team received feedback on new concepts before investing in development.",
              "Developers started using the platform’s first shared component library and design guidelines.",
            ],
          },
        ],
      },
    ],
    learned: "The core challenge here was the tension between massive data volume and immediate discoverability. Taking one enormous dataset and deciding how much information to show at once was tricky.",
  },
  nordic: {
    headline: "Building a UX design practice and a culture of experimentation at a Scandinavian bank.",
    intro: "A digital-first <strong>Scandinavian challenger bank</strong> operating across three Nordic markets. Its main products are mortgages and savings accounts, with a dedicated sub-brand offering financing for customers over 60. Veronika joined as the bank’s first dedicated web UX designer. For the next two and a half years, she was responsible for the user experience across its public websites and online banking portals.",
    facts: [["Sector", "Fintech · Mortgage & savings bank"], ["Platform", "Responsive web · Mobile-first"], ["Scope", "Public websites · Online banking portals"], ["Duration", "Jan 2022 – Jul 2024 · 2.5 years"], ["Type", "Client project"]],
    heroCaption: "The visuals have been adapted to protect client confidentiality. All data shown is illustrative.",
    parts: [
      {
        title: "The challenge",
        blocks: [
          {
            type: 'cards',
            cards: [
              { title: "No shared design system", html: "The bank had an established visual identity, but no design system for its digital products. Existing components lived in the front-end code, with no shared design library to work from." },
              { title: "One bank with several different experiences", html: "The public websites and customer portals looked and behaved so differently that logging into online banking felt like switching to another bank." },
              { title: "What exactly does the bank offer?", html: "The bank had stopped offering personal loans, yet many visitors still came to the website looking for them. The way the bank described its products left people unsure about what they could actually apply for." },
            ],
          },
          { type: 'pull', html: "How do you introduce user research and experimentation into an established organisation as its only UX designer?" },
        ],
      },
      {
        title: "Some of what Veronika worked on",
        blocks: [
          {
            type: 'work',
            title: "Making the bank’s offer clearer",
            interests: ["research", "fintech"],
            paras: [
              "The bank wanted to reach people who might struggle to get financing through traditional banks. Many visitors were still looking for personal loans it no longer offered.",
              "Veronika restructured information-heavy pages and made the distinction between financial products clearer. She worked with content editors, marketing and customer support to keep the messaging consistent.",
            ],
          },
          {
            type: 'work',
            kicker: "Conversion & experimentation",
            title: "Introducing experimentation to the bank",
            interests: ["experiments", "data"],
            paras: [
              "Veronika introduced behavioural analytics and ran the bank’s first A/B tests (starting with the wording on product pages).",
              "She used Microsoft Clarity to understand how people interacted with the website and where they struggled with forms and calculators.",
              "When redesigning the mortgage calculator, she tested an interactive prototype in Useberry before handing it over to development.",
            ],
            image: { src: "assets/projects/nb-work1.webp", alt: "Identifying confusion after submitting an application" },
          },
          {
            type: 'work',
            kicker: "Unifying the portals",
            title: "From filing cabinet to live dashboard",
            interests: ["fintech"],
            paras: [
              "Customers used two separate portals. One allowed them to manage their savings, while the other was essentially a filing cabinet for mortgage documents.",
              "Veronika led the redesign that brought both products into a single online banking portal. Mortgage customers could now see their outstanding balance, review past and upcoming payments and keep track of their repayment bonuses.",
            ],
            image: { src: "assets/projects/nb-work2.webp", alt: "Mortgage overview in the unified banking portal" },
          },
          {
            type: 'work',
            kicker: "Client onboarding",
            title: "Self-service mortgage center",
            interests: ["fintech", "service-design"],
            paras: [
              "To relieve the call centres and give clients control, Veronika designed self-service access to the mortgage application: customers could see <em>current status</em>, upcoming steps, the reasons behind a potential rejection, and exactly which documents the banker still needed to proceed.",
            ],
            image: { src: "assets/projects/nb-work3.webp", alt: "Tracking an application and uploading missing documents" },
          },
          {
            type: 'work',
            kicker: "Focus on accessibility",
            title: "Quiet summer turned into an accessibility backlog",
            interests: ["accessibility"],
            paras: [
              "Nordic summers slowed the roadmap, which freed two months to pursue a project of her choice. She ran a <em>full accessibility audit</em> of the public sites, structured and prioritised the issues with the team into a backlog, and set developers up to clear them gradually over the following six months alongside their main work.",
            ],
            image: { src: "assets/projects/nb-work4.webp", alt: "A prioritised roadmap for accessibility improvements" },
          },
          {
            type: 'work',
            kicker: "Inclusive design",
            title: "Designing for customers over 60",
            interests: ["accessibility", "research"],
            paras: [
              "One of the bank’s sub-brands offered financing specifically for people over 60. Designing its website gave Veronika an opportunity to explore how older adults use digital services.",
              "What makes someone comfortable applying for a financial product online? When do they hesitate? What helps them trust the service?",
              "Her research into digital habits, confidence and mental models informed how she organised the information, wrote the content and designed the interactions.",
            ],
            image: { src: "assets/projects/nb-work5.webp", alt: "Application page for customers over 60" },
          },
          {
            type: 'work',
            title: "A design system put to the test",
            interests: ["design-system"],
            paras: [
              "Veronika built the bank’s first web design system and later led its migration from Adobe XD to Figma. She defined reusable components, visual guidelines and mobile-first page layouts.",
              "When the bank acquired another Scandinavian bank, the team needed to adapt the system to a different brand. The way Veronika had structured the component library made that surprisingly straightforward.",
            ],
          },
          {
            type: 'work',
            kicker: "Closing the loop",
            title: "What customers were actually unhappy about",
            interests: ["research", "facilitation", "leadership"],
            paras: [
              "Veronika regularly tested individual features and collected customer feedback through satisfaction surveys over several months.",
              "She noticed that different departments rarely shared their findings. She created a central place where stakeholders could access both the original responses and a summary of the key findings.",
              "When she presented the results to leadership, a pattern stood out. Much of the frustration customers expressed came from their interactions with bankers and customer support.",
              "Her recommendations extended beyond the website to how the bank communicated with its customers.",
            ],
            image: { src: "assets/projects/nb-work6.webp", alt: "Customer satisfaction survey findings · Illustrative data only" },
          },
        ],
      },
      {
        title: "Outcomes & impact",
        blocks: [
          {
            type: 'list',
            items: [
              "Customers could <strong>manage their savings and mortgages in one place</strong> and track their mortgage applications online.",
              "Customer feedback helped leadership identify service and communication issues that extended beyond the digital product.",
              "Behavioural analytics, A/B testing and prototype testing became part of the team’s product development process.",
              "The development team incorporated accessibility improvements into its regular work over the following six months.",
              "The bank’s first web design system was later adapted for another brand following an acquisition.",
              "The public websites made it clearer which financial products the bank offered and who they were for.",
            ],
          },
        ],
      },
    ],
    learned: "Much of the pushback came from stakeholders without a design background — choosing a colour for taste over contrast, or requesting to fill the negative space because it “looked empty.” She learned to argue from <em>clear, data-driven evidence</em>. She also learned to translate UX insight into business language, showing not just <em>what the problem was, but why it mattered</em>.",
    reflection: "One more useful thing Veronika learned was how easily a service problem can be mistaken for a design problem. A customer might leave a poor rating in an online banking portal because nobody has called them back about their mortgage application, even if the portal itself is well designed. And that’s a different problem to tackle.",
  },
  egov: {
    headline: "Designing digital court services for a national justice system.",
    intro: "A <strong>Middle Eastern government ministry</strong> set out to bring its entire justice system online. Citizens would be able to handle legal matters remotely using their national digital identity. They could even get married online.",
    introMore: "Veronika’s team joined an ongoing programme to lead the UX design and architecture of the portal, working alongside another vendor. Veronika took responsibility for several of its most complex services.",
    facts: [["Sector", "Public sector · GovTech · LegalTech"], ["Platform", "Government web portal for citizens and government staff"], ["Scope", "Service design · Information architecture · Right-to-left design system"], ["Duration", "Oct 2024 – Sep 2025"], ["Type", "Client project"]],
    heroCaption: "Project details have been anonymised.",
    parts: [
      {
        title: "The challenge",
        blocks: [
          {
            type: 'cards',
            cards: [
              { title: "A multi-vendor programme", html: "Different teams were responsible for different parts of the portal. They had to agree on how the services would work together and make sure citizens could move between them without having to learn a new interface each time." },
              { title: "Getting married online", html: "How do you take a legally binding process that traditionally requires people to be physically present and make it possible to complete entirely online? This work was not simply about digitising PDFs. And there was no precedent to borrow from." },
              { title: "Deep systemic complexity", html: "A single court case could involve a citizen, a family member, a translator, a clerk and a judge. Each had different permissions and responsibilities. What one person could do often depended on what someone else had already done." },
              { title: "Designing for Arabic", html: "The entire portal was designed in Arabic. Working with a right-to-left interface meant reconsidering familiar interaction patterns, from navigation and layouts to the way people progressed through a form." },
            ],
          },
          { type: 'pull', html: "Who can do what, in which order, and what happens if someone can’t complete their part?" },
        ],
      },
      {
        title: "Some of what Veronika worked on",
        blocks: [
          {
            type: 'work',
            title: "Mapping judicial services",
            interests: ["service-design", "govtech"],
            paras: [
              "Veronika worked closely with business analysts to map out the services she was responsible for. She combined user journeys with system logic in a single diagram, showing what each person could do, what the system needed to check and how the different journeys intersected.",
            ],
            image: { src: "assets/projects/gov-work2.webp", alt: "Mapping user journeys and system logic across roles" },
          },
          {
            type: 'work',
            interests: ["service-design", "govtech"],
            paras: [
              "Take the online marriage service, for example. Both partners had to verify their identities and submit documents securely. A judge could review and approve the application at a later point.",
              "The design had to account for what each person could see and do at every stage, including the time they spent waiting for someone else to act. The aim was to turn an in-person process into a remote service while preserving its legal weight.",
            ],
            image: { src: "assets/projects/gov-work3.webp", alt: "An online marriage ceremony conducted through the portal" },
          },
          {
            type: 'work',
            title: "A right-to-left design system",
            interests: ["design-system", "govtech"],
            paras: [
              "Together with the other design team, Veronika worked on the portal’s right-to-left design system, including Arabic typography, grids and interactive components.",
              "She also helped define reusable patterns for entire pages and sections so that teams designing new services could build on decisions already made elsewhere in the portal.",
            ],
            image: { src: "assets/projects/gov-work1.webp", alt: "The portal’s right-to-left interface" },
          },
          {
            type: 'work',
            title: "Working across teams and cultures",
            interests: ["facilitation"],
            paras: [
              "Veronika worked with designers, business analysts and product owners from both vendors. The teams came from different cultural backgrounds, so the work called for soft skills as much as design craft. She had to adapt to different communication styles and expectations around business etiquette.",
              "Part of her job was explaining the business value of UX decisions in plain language. What would each decision mean for citizens using the service? How would it affect the work of government staff?",
            ],
          },
        ],
      },
      {
        title: "Outcomes & impact",
        blocks: [
          {
            type: 'list',
            items: [
              "<strong>Brought UX maturity to a high-stakes national programme</strong>. Established rigorous service mapping and user-centred design on a system the public would depend on.",
              "<strong>The team designed several fully remote judicial services</strong>, including a way for couples to get married online using their national digital identities.",
              "<strong>The team designed workflows intended to reduce manual processing</strong> for government staff, accounting for the different roles and permissions involved in each case.",
              "<strong>The design system grew beyond individual components.</strong> Teams could reuse entire page layouts and sections when designing new services.",
            ],
          },
        ],
      },
    ],
    learned: "Designing complex systems for an Arabic-speaking audience is one challenge. Doing it inside a politically sensitive, <em>multi-vendor national programme</em> is another one.",
    reflection: "She learned how much the quality of a design can depend on the relationships between the people working on it, especially when they come from different companies and cultural backgrounds.",
  },
  mingly: {
    headline: "Redesigning a dating platform for people with and without disabilities.",
    intro: "TvojeLáska was a Czech non-profit dating platform with around 3,000 registered users. Two thirds of them had some form of disability. Yet the website itself had a number of accessibility issues.",
    introMore: "Veronika spent nine months working with the founders to rethink the service, give it a new identity and redesign the entire experience. The project became her master’s thesis.<br><br>And TvojeLáska became <strong>Mingly</strong>.",
    facts: [["Sector", "Non-profit · Online dating"], ["Platform", "Responsive web app · Mobile-first"], ["Scope", "User research · Product design · Brand identity · Accessibility · Usability testing"], ["Duration", "Mar – Nov 2023 · 9 months"], ["Type", "Non-profit project · Master’s thesis"]],
    heroCaption: "The research and design process are documented in Veronika’s master’s thesis.",
    parts: [
      {
        title: "The challenge",
        blocks: [
          {
            type: 'cards',
            cards: [
              { title: "An accessibility problem", html: "Small text, insufficient colour contrast and a number of other accessibility issues made the website difficult to use for the very people it was designed for." },
              { title: "Inclusion, not segregation", html: "Many dating platforms designed for people with disabilities limit the pool of potential partners to other people with disabilities. But having a disability says very little about whom someone would like to date.<br><br>Mingly needed to be a place where anyone could meet anyone." },
              { title: "Trust &amp; safety", html: "How can someone tell whether the person they’re talking to is who they say they are? Fake profiles and online fraud were a particular concern for the community." },
              { title: "Keeping a non-profit running", html: "The organisation needed a way to cover the costs of running the platform while keeping it accessible to people who couldn’t afford a paid membership." },
            ],
          },
          { type: 'pull', html: "How do you design a dating app around the needs of people with disabilities without making disability the defining feature of the experience?" },
        ],
      },
      {
        title: "Veronika’s role",
        blocks: [
          {
            type: 'work',
            paras: [
              "Veronika worked directly with the founders and product owners of the non-profit, alongside developers and the marketing team. She also guided a junior designer, deciding which parts of the project they could take on and supporting them along the way.",
              "With considerable freedom over how to approach the project, she was responsible for deciding what to investigate, what to prioritise and how to move the work forward.",
            ],
          },
        ],
      },
      {
        title: "Some of what Veronika worked on",
        blocks: [
          {
            type: 'work',
            title: "Research that reframed the goal",
            interests: ["research"],
            paras: [
              "Veronika audited the existing platform, surveyed its users, studied online dating behaviour and looked at how other dating services approached accessibility.",
              "Most respondents were looking for a serious relationship. They appreciated being able to describe their disability and their preferences in their own profile.",
              "<strong>82% also used other dating apps</strong> to increase their chances of meeting someone.",
              "What would make people choose Mingly when they already had several other dating apps on their phones?",
            ],
            image: { src: "assets/projects/mg-work1.webp", alt: "Registration and profile creation" },
          },
          {
            type: 'work',
            title: "From TvojeLáska to Mingly",
            paras: [
              "With plans to expand beyond the Czech market, the platform needed a name that would work in other languages too.",
              "<em>“Mingle and don’t be single.”</em> That’s where the name Mingly came from. The logo plays with the idea of people crossing paths and growing closer. Sometimes they become friends. Sometimes they fall in love.",
              "There’s another reason the word <em>mingle</em> felt right to Veronika. She wanted people with and without disabilities to meet in the same place.",
              "Veronika developed a new visual identity for Mingly, from the logo and colour palette to typography and tone of voice. Accessibility influenced even the smallest decisions, including which colours could be used together and how easy the typefaces were to read.",
            ],
          },
          {
            type: 'work',
            title: "Deciding what belonged in Mingly",
            interests: ["research"],
            paras: [
              "There were plenty of ideas for what Mingly could become. Veronika used the research findings to develop personas, formulate <em>How Might We</em> questions and explore different ways of meeting people’s needs.",
              "She used MoSCoW and prioritisation matrices to decide which features to focus on, then mapped out the information architecture and individual user flows.",
            ],
          },
          {
            type: 'work',
            title: "An accessible design system",
            interests: ["accessibility", "design-system"],
            paras: [
              "Veronika built a component library in Figma with WCAG 2.2 as her reference for accessibility.",
              "She paid particular attention to colour contrast, text legibility and the size of interactive elements, especially on smaller screens. The issues she’d found in the original website helped inform these decisions.",
            ],
          },
          {
            type: 'work',
            title: "More ways to get to know someone",
            paras: [
              "<strong>Compatibility.</strong> People could explore how much they had in common with a potential partner based on their values and preferences.",
            ],
            image: { src: "assets/projects/mg-work5.webp", alt: "Exploring compatibility with a potential partner" },
          },
          {
            type: 'work',
            paras: [
              "<strong>Community Rooms.</strong> People with shared interests could join group conversations, make friends and get to know each other outside the usual dating format.",
            ],
            image: { src: "assets/projects/mg-work2.webp", alt: "Community Rooms and group conversations" },
          },
          {
            type: 'work',
            paras: [
              "People could also chat privately and send each other voice messages.",
            ],
            image: { src: "assets/projects/mg-work3.webp", alt: "Private messages and voice recordings" },
          },
          {
            type: 'work',
            paras: [
              "<strong>Trust &amp; safety.</strong> Veronika designed ways to verify an identity and report suspicious accounts.",
              "<strong>Personal development.</strong> The platform also offered space for online courses, a podcast and individual coaching.",
            ],
          },
          {
            type: 'work',
            title: "What changed after usability testing?",
            interests: ["research", "accessibility"],
            paras: [
              "Veronika tested an interactive Figma prototype with <strong>eight people with a range of physical and mental disabilities.</strong>",
              "Some of their feedback led her to reconsider decisions she’d made earlier in the project.",
              "<strong>Membership.</strong> Three different packages became two straightforward options. Basic was free and Premium cost CZK 99 a month. Individual coaching became a separate service that people could pay for whenever they needed it.",
              "<strong>Home page.</strong> Veronika replaced the original card layout with a set of tiles, making it easier to scan the available features at a glance.",
            ],
            image: { src: "assets/projects/mg-work4.webp", alt: "Personal dashboard and potential matches" },
          },
          {
            type: 'work',
            paras: [
              "<strong>Profile photos.</strong> Instead of opening a separate gallery, people could swipe through photos directly on someone’s profile, an interaction they were already familiar with from other dating apps.",
              "Once she’d incorporated the feedback into the mobile design, she adapted the experience for desktop.",
            ],
          },
        ],
      },
      {
        title: "Outcomes & impact",
        blocks: [
          {
            type: 'list',
            items: [
              "<strong>Clearer navigation.</strong> Participants described the redesigned platform as easier to navigate and more intuitive to use.",
              "<strong>Improved accessibility.</strong> The redesign addressed the contrast and legibility issues identified in the original accessibility audit.",
              "<strong>A shared dating platform.</strong> People with and without disabilities could meet in the same community. A disability was something a person could describe in their profile without it determining whom they could meet.",
              "<strong>Feeling safer online.</strong> Participants particularly appreciated the option to verify their identity and report fake profiles. They also welcomed the community features and personal development content.",
            ],
          },
        ],
      },
    ],
    learned: "Accessibility isn't a checklist, nor a layer added at the end – it's a complex mindset. It shapes the research, the brand, the service design and its every flow from the start.",
    reflection: "For Veronika, this was also the first time working in a small non-profit team with few fixed deadlines. She had to set her own priorities, decide what needed her attention next and keep the project moving.",
  },
};
