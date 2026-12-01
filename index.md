---
layout: home

hero:
  name: "Lodestone"
  text: "Product Documentation"
  tagline: Capture insights, build plans, and communicate clearly.
  image:
    src: /logo-light.png
    alt: Lodestone
  actions:
    - theme: brand
      text: Introduction
      link: /00-introduction-to-lodestone
    - theme: alt
      text: Backlog →
      link: /backlog-01-overview-and-concepts

# The front page groups the module cards under the five key jobs. This list is the
# one place they live: a new module needs an entry here, under its job (or Other).
# Rendered by .vitepress/theme/components/JobGroups.vue (see the <JobGroups /> tag below).
markdownStyles: false
jobGroups:
  - job: "Collect data"
    modules:
      - title: "Discovery"
        description: "Combine customer, usage, and competitive evidence into backlog opportunities."
        link: "/discovery-01-overview-and-concepts"
      - title: "Extracts"
        description: "Surface product ideas automatically from meeting transcripts and uploaded documents using AI."
        link: "/extracts-01-overview-and-concepts"
      - title: "Competitive Intelligence"
        description: "AI-generated competitor tracking and market analysis to inform your product decisions."
        link: "/competitive-intel-01-overview-and-concepts"
  - job: "Process data"
    modules:
      - title: "Backlog"
        description: "Create and prioritize Features, Epics, and Bugs with RICE scoring and custom evaluation fields."
        link: "/backlog-01-overview-and-concepts"
      - title: "Documents"
        description: "Written artifacts — PRDs, briefs, and specs — generated and refined alongside your features."
        link: "/documents-01-overview-and-concepts"
      - title: "Financial Forecast"
        description: "NPV, ROI, and IRR modeling for individual features to build a financial case for your plan."
        link: "/financial-forecast-01-overview-and-concepts"
  - job: "Make plans"
    modules:
      - title: "Strategy"
        description: "Long-term investment decisions with forced tradeoffs across three strategic dimensions."
        link: "/strategy-01-overview-and-concepts"
      - title: "Goals & Objectives"
        description: "Define OKR-style objectives and link them to features and roadmap items."
        link: "/goals-01-overview-and-concepts"
      - title: "Buy-A-Feature"
        description: "Feature auctions — stakeholder bidding sessions that surface true priorities through structured debate."
        link: "/feature-auctions-01-overview-and-concepts"
      - title: "Roadmaps"
        description: "Narrative plans that communicate WHAT you are building and WHY it matters to stakeholders."
        link: "/roadmaps-01-overview-and-concepts"
  - job: "Align plans"
    modules:
      - title: "ARC"
        description: "Anticipated Reactions Coach — simulate how stakeholder personas will react to a plan before you present it."
        link: "/arc-01-overview-and-concepts"
      - title: "Comms"
        description: "Comms Packages — send curated packages of roadmaps, releases, strategies, and more to stakeholders on a schedule."
        link: "/comms-01-overview-and-concepts"
  - job: "Execute plans"
    modules:
      - title: "Releases"
        description: "Track WHEN things ship with progress views, release notes, and delivery status."
        link: "/releases-01-overview-and-concepts"
      - title: "Bento Grids"
        description: "Visual release summaries designed for sharing with stakeholders and customer-facing teams."
        link: "/bento-grids-01-overview-and-concepts"
  - job: "Other"
    secondary: true
    modules:
      - title: "Home"
        description: "The Command Deck (Dashboard) — your live workspace overview organized by the full product lifecycle."
        link: "/dashboard-01-overview-and-concepts"
      - title: "Copilot"
        description: "The built-in AI assistant — ask questions, take actions, and build plans in natural language."
        link: "/copilot-01-overview-and-concepts"
      - title: "Integrations"
        description: "Sync delivery work with JIRA and Asana, bring in customer signal from Fireflies, Gong, Fathom, Granola, tl;dv, Zendesk, and Freshdesk, and connect Salesforce, Amplitude, and PostHog."
        link: "/integrations-01-overview-and-concepts"
      - title: "Settings"
        description: "Manage your organization, team members, roles, billing, and workspace configuration."
        link: "/settings-01-overview-and-concepts"
      - title: "API"
        description: "Programmatic access to your Lodestone data for custom integrations and automation."
        link: "/api-01-overview-and-concepts"
---

<JobGroups />
