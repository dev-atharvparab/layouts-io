/* layouts.io v7.0 — Production-Grade 60 Blueprints (real FAQs · stories · named swatches · item specs · 60/60 unique) */
window.LAYOUTS_ARCHETYPES = {
  "A": {
    "code": "A",
    "name": "Stepped 3-Up",
    "ref": "R1C1",
    "notch": "br + tl",
    "cols": "1fr 1.08fr"
  },
  "B": {
    "code": "B",
    "name": "Twin-Notch Stack",
    "ref": "R1C2",
    "notch": "tr + br",
    "cols": "12-col stack"
  },
  "C": {
    "code": "C",
    "name": "Dual-Notch Hero",
    "ref": "R1C3",
    "notch": "tr + br",
    "cols": "full + 2 cutouts"
  },
  "D": {
    "code": "D",
    "name": "Editorial Cutout",
    "ref": "R1C4",
    "notch": "tr + br",
    "cols": "split + dark band"
  },
  "E": {
    "code": "E",
    "name": "Ticket Overlap",
    "ref": "R1C5",
    "notch": "bl + br",
    "cols": "3-up + pass"
  },
  "F": {
    "code": "F",
    "name": "Toolbar Dashboard",
    "ref": "R1C6",
    "notch": "tr + bl",
    "cols": "split + 8-rail"
  },
  "G": {
    "code": "G",
    "name": "Fanned Card Deck",
    "ref": "R2C1",
    "notch": "br + tr",
    "cols": "fan + phone"
  },
  "H": {
    "code": "H",
    "name": "Staggered Gallery",
    "ref": "R2C2",
    "notch": "tl + br",
    "cols": "hero + 4 staggered"
  },
  "I": {
    "code": "I",
    "name": "Window Frame",
    "ref": "R2C3",
    "notch": "tl + br",
    "cols": "single framed"
  },
  "J": {
    "code": "J",
    "name": "Cockpit Dial",
    "ref": "R2C4",
    "notch": "tr + br",
    "cols": "rail + dial"
  },
  "K": {
    "code": "K",
    "name": "Asymmetric Trio",
    "ref": "R2C5",
    "notch": "br + bl",
    "cols": "2-row + 3 tall"
  },
  "L": {
    "code": "L",
    "name": "Web + Mobile Pair",
    "ref": "R2C6",
    "notch": "tr + br",
    "cols": "desktop + mobile"
  }
};

window.LAYOUTS_DATA = [
  {
    "id": 1,
    "cat": "SaaS & AI",
    "arch": "F",
    "name": "AI Copilot Workspace",
    "slug": "ai-copilot-workspace",
    "tone": "light",
    "rShell": 26,
    "rCard": 18,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Command bar + 8-tool quick rail",
    "sections": [
      "Detached Pill Bar",
      "Split Prompt Hero",
      "8-Tool Quick Rail",
      "3-Panel Live Workspace",
      "Usage Metrics Bento",
      "Pricing Tier Trio",
      "FAQ Accordion",
      "Rounded Footer"
    ],
    "blocks": [
      {
        "title": "Detached Pill Bar",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Split Prompt Hero",
        "type": "hero-arch",
        "variant": "F",
        "cols": "split + 8-rail",
        "mobileCols": "1fr",
        "height": 282,
        "notch": "tr + bl"
      },
      {
        "title": "8-Tool Quick Rail",
        "type": "rail-8",
        "variant": "icons",
        "cols": "repeat(8, 1fr)",
        "mobileCols": "repeat(4, 1fr)",
        "height": 50,
        "notch": "none"
      },
      {
        "title": "3-Panel Live Workspace",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "Usage Metrics Bento",
        "type": "kpi-matrix",
        "variant": "spark",
        "cols": "1.3fr 0.7fr",
        "mobileCols": "1fr",
        "height": 146,
        "notch": "bl"
      },
      {
        "title": "Pricing Tier Trio",
        "type": "pricing-trio",
        "variant": "trio",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 172,
        "notch": "tl"
      },
      {
        "title": "FAQ Accordion",
        "type": "rows-list",
        "variant": "faq",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 140,
        "notch": "none"
      },
      {
        "title": "Rounded Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Draft, run, and ship inside one workspace.",
      "lead": "Connect prompts, docs, and tools without tab sprawl.",
      "cta": "Open Workspace",
      "nav": [
        "Product",
        "Tools",
        "Pricing",
        "Docs"
      ],
      "stats": [
        [
          "14 ms",
          "Response"
        ],
        [
          "42",
          "Integrations"
        ]
      ],
      "metrics": [
        [
          "99.98%",
          "Uptime"
        ],
        [
          "3.4×",
          "Faster QA"
        ],
        [
          "24k",
          "Active Teams"
        ],
        [
          "SOC 2",
          "Certified"
        ]
      ],
      "items": [
        "Command Bar",
        "Agent Chains",
        "Prompt History",
        "Eval Runs"
      ],
      "tabs": [
        "Command Bar",
        "Agent Chains",
        "Prompt History",
        "Eval Runs"
      ],
      "table": [
        [
          "Command Bar",
          "14 ms · Response",
          "Included"
        ],
        [
          "Agent Chains",
          "3.4× · Faster QA",
          "$24/mo"
        ],
        [
          "Prompt History",
          "24k · Active Teams",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Command Bar",
          "Step 01"
        ],
        [
          "Agent Chains",
          "Step 02"
        ],
        [
          "Prompt History",
          "Step 03"
        ],
        [
          "Eval Runs",
          "Step 04"
        ]
      ],
      "logos": [
        "Linear",
        "Raycast",
        "Vercel",
        "Stripe",
        "Loom",
        "Figma"
      ],
      "swatches": [
        "#141418",
        "#3A3A44",
        "#7A7A86",
        "#D8D6D0",
        "#F7F6F3"
      ],
      "address": "548 Market St, San Francisco",
      "quote": "Replaced three internal scripts on day one.",
      "plan": "Pro · $24/mo",
      "faq": [
        [
          "How fast can our team onboard?",
          "Connect your SSO or API key in under five minutes with ready-made templates."
        ],
        [
          "Where is production data hosted?",
          "Encrypted in US-East and EU-Central regions with SOC 2 Type II controls."
        ],
        [
          "Can we switch or cancel plans anytime?",
          "Yes — upgrade, downgrade, or export all workspace data with zero lock-in."
        ]
      ],
      "story": {
        "tag": "Architecture",
        "heading": "Built for calm speed at scale.",
        "body": "AI Copilot Workspace pairs fast keyboard-first navigation with transparent usage limits so teams spend time shipping, not configuring dashboards."
      },
      "swatchNames": [
        "Obsidian",
        "Graphite",
        "Slate",
        "Fog",
        "Paper"
      ],
      "itemMeta": [
        {
          "name": "Command Bar",
          "sub": "14 ms · Response",
          "tag": "01 / SaaS"
        },
        {
          "name": "Agent Chains",
          "sub": "42 · Integrations",
          "tag": "02 / SaaS"
        },
        {
          "name": "Prompt History",
          "sub": "14 ms · Response",
          "tag": "03 / SaaS"
        },
        {
          "name": "Eval Runs",
          "sub": "42 · Integrations",
          "tag": "04 / SaaS"
        }
      ]
    },
    "art": "saas"
  },
  {
    "id": 2,
    "cat": "SaaS & AI",
    "arch": "L",
    "name": "Analytics Dual-Frame",
    "slug": "analytics-dual-frame",
    "tone": "light",
    "rShell": 24,
    "rCard": 18,
    "rNotch": 18,
    "gap": 12,
    "cols": 12,
    "widget": "Mirrored web KPI canvas + mobile view",
    "sections": [
      "Floating Pill Nav",
      "Desktop + Mobile Hero",
      "Live KPI Grid",
      "Cohort Retention Band",
      "Integrations Strip",
      "Customer Quotes",
      "Plan Selector",
      "Footer Shell"
    ],
    "blocks": [
      {
        "title": "Floating Pill Nav",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Desktop + Mobile Hero",
        "type": "hero-arch",
        "variant": "L",
        "cols": "desktop + mobile",
        "mobileCols": "1fr",
        "height": 296,
        "notch": "both"
      },
      {
        "title": "Live KPI Grid",
        "type": "kpi-matrix",
        "variant": "spark",
        "cols": "1.3fr 0.7fr",
        "mobileCols": "1fr",
        "height": 146,
        "notch": "bl"
      },
      {
        "title": "Cohort Retention Band",
        "type": "waveform-chart",
        "variant": "curve",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 146,
        "notch": "br"
      },
      {
        "title": "Integrations Strip",
        "type": "logo-strip",
        "variant": "mono",
        "cols": "repeat(6, 1fr)",
        "mobileCols": "repeat(3, 1fr)",
        "height": 78,
        "notch": "none"
      },
      {
        "title": "Customer Quotes",
        "type": "quote-bento",
        "variant": "lead",
        "cols": "1.35fr 0.65fr",
        "mobileCols": "1fr",
        "height": 134,
        "notch": "bl"
      },
      {
        "title": "Plan Selector",
        "type": "tabs-pills",
        "variant": "segmented",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 156,
        "notch": "tr"
      },
      {
        "title": "Footer Shell",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Live metrics that explain themselves.",
      "lead": "Track revenue, retention, and cohorts across web and mobile.",
      "cta": "Book Demo",
      "nav": [
        "Dashboards",
        "Cohorts",
        "Integrations",
        "Pricing"
      ],
      "stats": [
        [
          "1.8M",
          "Events/Min"
        ],
        [
          "<2 s",
          "Query Time"
        ]
      ],
      "metrics": [
        [
          "94%",
          "NRR Avg"
        ],
        [
          "62",
          "Connectors"
        ],
        [
          "180 ms",
          "Sync Lag"
        ],
        [
          "11k",
          "Analysts"
        ]
      ],
      "items": [
        "Revenue Pulse",
        "Cohort Grid",
        "Funnel Diff",
        "Alert Rules"
      ],
      "tabs": [
        "Revenue Pulse",
        "Cohort Grid",
        "Funnel Diff",
        "Alert Rules"
      ],
      "table": [
        [
          "Revenue Pulse",
          "1.8M · Events/Min",
          "Included"
        ],
        [
          "Cohort Grid",
          "62 · Connectors",
          "$49/mo"
        ],
        [
          "Funnel Diff",
          "180 ms · Sync Lag",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Revenue Pulse",
          "Step 01"
        ],
        [
          "Cohort Grid",
          "Step 02"
        ],
        [
          "Funnel Diff",
          "Step 03"
        ],
        [
          "Alert Rules",
          "Step 04"
        ]
      ],
      "logos": [
        "Linear",
        "Raycast",
        "Vercel",
        "Stripe",
        "Loom",
        "Figma"
      ],
      "swatches": [
        "#141418",
        "#3A3A44",
        "#7A7A86",
        "#D8D6D0",
        "#F7F6F3"
      ],
      "address": "210 King St, Seattle",
      "quote": "Finally a BI layer engineers actually open.",
      "plan": "Growth · $49/mo",
      "faq": [
        [
          "How fast can our team onboard?",
          "Connect your SSO or API key in under five minutes with ready-made templates."
        ],
        [
          "Where is production data hosted?",
          "Encrypted in US-East and EU-Central regions with SOC 2 Type II controls."
        ],
        [
          "Can we switch or cancel plans anytime?",
          "Yes — upgrade, downgrade, or export all workspace data with zero lock-in."
        ]
      ],
      "story": {
        "tag": "Architecture",
        "heading": "Built for calm speed at scale.",
        "body": "Analytics Dual-Frame pairs fast keyboard-first navigation with transparent usage limits so teams spend time shipping, not configuring dashboards."
      },
      "swatchNames": [
        "Obsidian",
        "Graphite",
        "Slate",
        "Fog",
        "Paper"
      ],
      "itemMeta": [
        {
          "name": "Revenue Pulse",
          "sub": "1.8M · Events/Min",
          "tag": "01 / SaaS"
        },
        {
          "name": "Cohort Grid",
          "sub": "<2 s · Query Time",
          "tag": "02 / SaaS"
        },
        {
          "name": "Funnel Diff",
          "sub": "1.8M · Events/Min",
          "tag": "03 / SaaS"
        },
        {
          "name": "Alert Rules",
          "sub": "<2 s · Query Time",
          "tag": "04 / SaaS"
        }
      ]
    },
    "art": "saas"
  },
  {
    "id": 3,
    "cat": "SaaS & AI",
    "arch": "J",
    "name": "Developer API Docs",
    "slug": "developer-api-docs",
    "tone": "dark",
    "rShell": 22,
    "rCard": 16,
    "rNotch": 18,
    "gap": 12,
    "cols": 12,
    "widget": "Left endpoint rail + latency dial",
    "sections": [
      "Icon Rail Nav",
      "Code Split Hero",
      "Endpoint Tree",
      "Latency Gauge Card",
      "SDK 4-Up Strip",
      "Status Matrix",
      "Changelog List",
      "Compact Footer"
    ],
    "blocks": [
      {
        "title": "Icon Rail Nav",
        "type": "nav-pill",
        "variant": "rail",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Code Split Hero",
        "type": "hero-arch",
        "variant": "J",
        "cols": "rail + dial",
        "mobileCols": "1fr",
        "height": 300,
        "notch": "tr"
      },
      {
        "title": "Endpoint Tree",
        "type": "widget-builder",
        "variant": "tree",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 156,
        "notch": "none"
      },
      {
        "title": "Latency Gauge Card",
        "type": "dial-module",
        "variant": "cockpit",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 156,
        "notch": "tr"
      },
      {
        "title": "SDK 4-Up Strip",
        "type": "grid-4",
        "variant": "equal",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "repeat(2, 1fr)",
        "height": 146,
        "notch": "tr"
      },
      {
        "title": "Status Matrix",
        "type": "table-matrix",
        "variant": "spec",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 158,
        "notch": "none"
      },
      {
        "title": "Changelog List",
        "type": "rows-list",
        "variant": "index",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 140,
        "notch": "none"
      },
      {
        "title": "Compact Footer",
        "type": "footer-3col",
        "variant": "compact",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Predictable APIs built for production.",
      "lead": "Explore endpoints, inspect latency, and test webhooks live.",
      "cta": "Get API Key",
      "nav": [
        "Endpoints",
        "SDKs",
        "Status",
        "Changelog"
      ],
      "stats": [
        [
          "11 ms",
          "P95 Latency"
        ],
        [
          "99.99%",
          "API SLA"
        ]
      ],
      "metrics": [
        [
          "40+",
          "Endpoints"
        ],
        [
          "6",
          "Official SDKs"
        ],
        [
          "24/7",
          "Edge Monitor"
        ],
        [
          "v2.4",
          "Current"
        ]
      ],
      "items": [
        "REST & Webhooks",
        "Token Scopes",
        "Idempotency",
        "CLI Tester"
      ],
      "tabs": [
        "REST & Webhooks",
        "Token Scopes",
        "Idempotency",
        "CLI Tester"
      ],
      "table": [
        [
          "REST & Webhooks",
          "11 ms · P95 Latency",
          "Included"
        ],
        [
          "Token Scopes",
          "6 · Official SDKs",
          "$79/mo"
        ],
        [
          "Idempotency",
          "24/7 · Edge Monitor",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "REST & Webhooks",
          "Step 01"
        ],
        [
          "Token Scopes",
          "Step 02"
        ],
        [
          "Idempotency",
          "Step 03"
        ],
        [
          "CLI Tester",
          "Step 04"
        ]
      ],
      "logos": [
        "Linear",
        "Raycast",
        "Vercel",
        "Stripe",
        "Loom",
        "Figma"
      ],
      "swatches": [
        "#141418",
        "#3A3A44",
        "#7A7A86",
        "#D8D6D0",
        "#F7F6F3"
      ],
      "address": "88 Brannan St, San Francisco",
      "quote": "Cut our payment integration time in half.",
      "plan": "Scale · $79/mo",
      "faq": [
        [
          "How fast can our team onboard?",
          "Connect your SSO or API key in under five minutes with ready-made templates."
        ],
        [
          "Where is production data hosted?",
          "Encrypted in US-East and EU-Central regions with SOC 2 Type II controls."
        ],
        [
          "Can we switch or cancel plans anytime?",
          "Yes — upgrade, downgrade, or export all workspace data with zero lock-in."
        ]
      ],
      "story": {
        "tag": "Architecture",
        "heading": "Built for calm speed at scale.",
        "body": "Developer API Docs pairs fast keyboard-first navigation with transparent usage limits so teams spend time shipping, not configuring dashboards."
      },
      "swatchNames": [
        "Obsidian",
        "Graphite",
        "Slate",
        "Fog",
        "Paper"
      ],
      "itemMeta": [
        {
          "name": "REST & Webhooks",
          "sub": "11 ms · P95 Latency",
          "tag": "01 / SaaS"
        },
        {
          "name": "Token Scopes",
          "sub": "99.99% · API SLA",
          "tag": "02 / SaaS"
        },
        {
          "name": "Idempotency",
          "sub": "11 ms · P95 Latency",
          "tag": "03 / SaaS"
        },
        {
          "name": "CLI Tester",
          "sub": "99.99% · API SLA",
          "tag": "04 / SaaS"
        }
      ]
    },
    "art": "saas"
  },
  {
    "id": 4,
    "cat": "SaaS & AI",
    "arch": "B",
    "name": "Pricing Matrix Bento",
    "slug": "pricing-matrix-bento",
    "tone": "light",
    "rShell": 26,
    "rCard": 20,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Twin billing toggle + inset comparison",
    "sections": [
      "Pill Topbar",
      "Twin-Stat Hero",
      "3-Up Feature Cards",
      "Billing Toggle Matrix",
      "Enterprise Cutout",
      "Security Badges",
      "FAQ Grid",
      "Closing Portal",
      "Rounded Footer"
    ],
    "blocks": [
      {
        "title": "Pill Topbar",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Twin-Stat Hero",
        "type": "hero-arch",
        "variant": "B",
        "cols": "12-col stack",
        "mobileCols": "1fr",
        "height": 302,
        "notch": "bl + br"
      },
      {
        "title": "3-Up Feature Cards",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "Billing Toggle Matrix",
        "type": "table-matrix",
        "variant": "toggle",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 158,
        "notch": "none"
      },
      {
        "title": "Enterprise Cutout",
        "type": "split-media",
        "variant": "normal",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 152,
        "notch": "br"
      },
      {
        "title": "Security Badges",
        "type": "logo-strip",
        "variant": "mono",
        "cols": "repeat(6, 1fr)",
        "mobileCols": "repeat(3, 1fr)",
        "height": 78,
        "notch": "none"
      },
      {
        "title": "FAQ Grid",
        "type": "rows-list",
        "variant": "faq",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 140,
        "notch": "none"
      },
      {
        "title": "Closing Portal",
        "type": "cta-portal",
        "variant": "inverted",
        "cols": "1.4fr 0.6fr",
        "mobileCols": "1fr",
        "height": 132,
        "notch": "br"
      },
      {
        "title": "Rounded Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Transparent pricing without fine print.",
      "lead": "Compare monthly and annual plans with live seat scaling.",
      "cta": "Start Free",
      "nav": [
        "Plans",
        "Compare",
        "Security",
        "FAQ"
      ],
      "stats": [
        [
          "$0",
          "Starter"
        ],
        [
          "-20%",
          "Annual Save"
        ]
      ],
      "metrics": [
        [
          "100k",
          "Included Ops"
        ],
        [
          "SSO",
          "Enterprise"
        ],
        [
          "15 min",
          "SLA Target"
        ],
        [
          "EU/US",
          "Data Host"
        ]
      ],
      "items": [
        "Seat Billing",
        "Usage Caps",
        "Audit Logs",
        "Dedicated CSM"
      ],
      "tabs": [
        "Seat Billing",
        "Usage Caps",
        "Audit Logs",
        "Dedicated CSM"
      ],
      "table": [
        [
          "Seat Billing",
          "$0 · Starter",
          "Included"
        ],
        [
          "Usage Caps",
          "SSO · Enterprise",
          "$39/mo"
        ],
        [
          "Audit Logs",
          "15 min · SLA Target",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Seat Billing",
          "Step 01"
        ],
        [
          "Usage Caps",
          "Step 02"
        ],
        [
          "Audit Logs",
          "Step 03"
        ],
        [
          "Dedicated CSM",
          "Step 04"
        ]
      ],
      "logos": [
        "Linear",
        "Raycast",
        "Vercel",
        "Stripe",
        "Loom",
        "Figma"
      ],
      "swatches": [
        "#141418",
        "#3A3A44",
        "#7A7A86",
        "#D8D6D0",
        "#F7F6F3"
      ],
      "address": "120 Broadway, New York",
      "quote": "Zero surprise overages across two years.",
      "plan": "Team · $39/mo",
      "faq": [
        [
          "How fast can our team onboard?",
          "Connect your SSO or API key in under five minutes with ready-made templates."
        ],
        [
          "Where is production data hosted?",
          "Encrypted in US-East and EU-Central regions with SOC 2 Type II controls."
        ],
        [
          "Can we switch or cancel plans anytime?",
          "Yes — upgrade, downgrade, or export all workspace data with zero lock-in."
        ]
      ],
      "story": {
        "tag": "Architecture",
        "heading": "Built for calm speed at scale.",
        "body": "Pricing Matrix Bento pairs fast keyboard-first navigation with transparent usage limits so teams spend time shipping, not configuring dashboards."
      },
      "swatchNames": [
        "Obsidian",
        "Graphite",
        "Slate",
        "Fog",
        "Paper"
      ],
      "itemMeta": [
        {
          "name": "Seat Billing",
          "sub": "$0 · Starter",
          "tag": "01 / SaaS"
        },
        {
          "name": "Usage Caps",
          "sub": "-20% · Annual Save",
          "tag": "02 / SaaS"
        },
        {
          "name": "Audit Logs",
          "sub": "$0 · Starter",
          "tag": "03 / SaaS"
        },
        {
          "name": "Dedicated CSM",
          "sub": "-20% · Annual Save",
          "tag": "04 / SaaS"
        }
      ]
    },
    "art": "saas"
  },
  {
    "id": 5,
    "cat": "SaaS & AI",
    "arch": "G",
    "name": "Workflow Automation",
    "slug": "workflow-automation",
    "tone": "light",
    "rShell": 26,
    "rCard": 18,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "3 fanned node cards + trigger mobile preview",
    "sections": [
      "6-Pill Nav Rail",
      "Fanned Node Hero",
      "Trigger Matrix",
      "Connector Rail",
      "Live Run Log",
      "Case Study Split",
      "CTA Band",
      "Footer Card"
    ],
    "blocks": [
      {
        "title": "6-Pill Nav Rail",
        "type": "nav-pill",
        "variant": "pills6",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Fanned Node Hero",
        "type": "hero-arch",
        "variant": "G",
        "cols": "fan + phone",
        "mobileCols": "1fr",
        "height": 286,
        "notch": "br"
      },
      {
        "title": "Trigger Matrix",
        "type": "bracket-tree",
        "variant": "nodes",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 156,
        "notch": "none"
      },
      {
        "title": "Connector Rail",
        "type": "rail-8",
        "variant": "icons",
        "cols": "repeat(8, 1fr)",
        "mobileCols": "repeat(4, 1fr)",
        "height": 50,
        "notch": "none"
      },
      {
        "title": "Live Run Log",
        "type": "rows-list",
        "variant": "index",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 140,
        "notch": "none"
      },
      {
        "title": "Case Study Split",
        "type": "split-media",
        "variant": "normal",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 152,
        "notch": "br"
      },
      {
        "title": "CTA Band",
        "type": "cta-portal",
        "variant": "inverted",
        "cols": "1.4fr 0.6fr",
        "mobileCols": "1fr",
        "height": 132,
        "notch": "br"
      },
      {
        "title": "Footer Card",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Connect triggers and automate handoffs.",
      "lead": "Visual node workflows that sync CRM, billing, and Slack.",
      "cta": "Build Flow",
      "nav": [
        "Templates",
        "Triggers",
        "Logs",
        "Pricing"
      ],
      "stats": [
        [
          "280+",
          "App Nodes"
        ],
        [
          "0.4 s",
          "Run Start"
        ]
      ],
      "metrics": [
        [
          "1.2M",
          "Daily Runs"
        ],
        [
          "99.9%",
          "Success"
        ],
        [
          "18",
          "Built-in Retries"
        ],
        [
          "4 min",
          "Avg Setup"
        ]
      ],
      "items": [
        "Webhook Trigger",
        "Branch Logic",
        "Retry Queue",
        "Live Replay"
      ],
      "tabs": [
        "Webhook Trigger",
        "Branch Logic",
        "Retry Queue",
        "Live Replay"
      ],
      "table": [
        [
          "Webhook Trigger",
          "280+ · App Nodes",
          "Included"
        ],
        [
          "Branch Logic",
          "99.9% · Success",
          "$32/mo"
        ],
        [
          "Retry Queue",
          "18 · Built-in Retries",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Webhook Trigger",
          "Step 01"
        ],
        [
          "Branch Logic",
          "Step 02"
        ],
        [
          "Retry Queue",
          "Step 03"
        ],
        [
          "Live Replay",
          "Step 04"
        ]
      ],
      "logos": [
        "Linear",
        "Raycast",
        "Vercel",
        "Stripe",
        "Loom",
        "Figma"
      ],
      "swatches": [
        "#141418",
        "#3A3A44",
        "#7A7A86",
        "#D8D6D0",
        "#F7F6F3"
      ],
      "address": "440 Congress Ave, Austin",
      "quote": "Automated 600 manual invoices every Friday.",
      "plan": "Ops · $32/mo",
      "faq": [
        [
          "How fast can our team onboard?",
          "Connect your SSO or API key in under five minutes with ready-made templates."
        ],
        [
          "Where is production data hosted?",
          "Encrypted in US-East and EU-Central regions with SOC 2 Type II controls."
        ],
        [
          "Can we switch or cancel plans anytime?",
          "Yes — upgrade, downgrade, or export all workspace data with zero lock-in."
        ]
      ],
      "story": {
        "tag": "Architecture",
        "heading": "Built for calm speed at scale.",
        "body": "Workflow Automation pairs fast keyboard-first navigation with transparent usage limits so teams spend time shipping, not configuring dashboards."
      },
      "swatchNames": [
        "Obsidian",
        "Graphite",
        "Slate",
        "Fog",
        "Paper"
      ],
      "itemMeta": [
        {
          "name": "Webhook Trigger",
          "sub": "280+ · App Nodes",
          "tag": "01 / SaaS"
        },
        {
          "name": "Branch Logic",
          "sub": "0.4 s · Run Start",
          "tag": "02 / SaaS"
        },
        {
          "name": "Retry Queue",
          "sub": "280+ · App Nodes",
          "tag": "03 / SaaS"
        },
        {
          "name": "Live Replay",
          "sub": "0.4 s · Run Start",
          "tag": "04 / SaaS"
        }
      ]
    },
    "art": "saas"
  },
  {
    "id": 6,
    "cat": "SaaS & AI",
    "arch": "C",
    "name": "AI Video Creator Tool",
    "slug": "ai-video-creator-tool",
    "tone": "dark",
    "rShell": 28,
    "rCard": 20,
    "rNotch": 22,
    "gap": 14,
    "cols": 12,
    "widget": "Top-right FPS/4K notch + clip preview",
    "sections": [
      "Glass Pill Nav",
      "Dual-Notch Video Hero",
      "Timeline Strip",
      "Render Preset Bento",
      "Template Filmstrip",
      "Creator Stories",
      "Credit Slider",
      "Closing CTA",
      "Rounded Footer"
    ],
    "blocks": [
      {
        "title": "Glass Pill Nav",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Dual-Notch Video Hero",
        "type": "hero-arch",
        "variant": "C",
        "cols": "full + 2 cutouts",
        "mobileCols": "1fr",
        "height": 308,
        "notch": "tr + br"
      },
      {
        "title": "Timeline Strip",
        "type": "timeline-steps",
        "variant": "steps",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "1fr",
        "height": 132,
        "notch": "none"
      },
      {
        "title": "Render Preset Bento",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "Template Filmstrip",
        "type": "filmstrip-h",
        "variant": "strip",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "scroll-snap-x",
        "height": 152,
        "notch": "tr"
      },
      {
        "title": "Creator Stories",
        "type": "quote-bento",
        "variant": "lead",
        "cols": "1.35fr 0.65fr",
        "mobileCols": "1fr",
        "height": 134,
        "notch": "bl"
      },
      {
        "title": "Credit Slider",
        "type": "widget-builder",
        "variant": "slider",
        "cols": "1.15fr 0.85fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Closing CTA",
        "type": "cta-portal",
        "variant": "inverted",
        "cols": "1.4fr 0.6fr",
        "mobileCols": "1fr",
        "height": 132,
        "notch": "br"
      },
      {
        "title": "Rounded Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Edit 4K timelines at prompt speed.",
      "lead": "Generate cuts, sync captions, and export crisp social masters.",
      "cta": "Launch Editor",
      "nav": [
        "Studio",
        "Presets",
        "Templates",
        "Credits"
      ],
      "stats": [
        [
          "4K 60",
          "Export Max"
        ],
        [
          "12×",
          "Render Speed"
        ]
      ],
      "metrics": [
        [
          "98%",
          "Caption Acc."
        ],
        [
          "40+",
          "LUT Looks"
        ],
        [
          "16:9 / 9:16",
          "Auto Crop"
        ],
        [
          "600k",
          "Creators"
        ]
      ],
      "items": [
        "Text-to-Clip",
        "Auto Captions",
        "Color Grade",
        "Batch Export"
      ],
      "tabs": [
        "Text-to-Clip",
        "Auto Captions",
        "Color Grade",
        "Batch Export"
      ],
      "table": [
        [
          "Text-to-Clip",
          "4K 60 · Export Max",
          "Included"
        ],
        [
          "Auto Captions",
          "40+ · LUT Looks",
          "$29/mo"
        ],
        [
          "Color Grade",
          "16:9 / 9:16 · Auto Crop",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Text-to-Clip",
          "Step 01"
        ],
        [
          "Auto Captions",
          "Step 02"
        ],
        [
          "Color Grade",
          "Step 03"
        ],
        [
          "Batch Export",
          "Step 04"
        ]
      ],
      "logos": [
        "Linear",
        "Raycast",
        "Vercel",
        "Stripe",
        "Loom",
        "Figma"
      ],
      "swatches": [
        "#141418",
        "#3A3A44",
        "#7A7A86",
        "#D8D6D0",
        "#F7F6F3"
      ],
      "address": "6300 Wilshire Blvd, LA",
      "quote": "What took a full afternoon now takes ten minutes.",
      "plan": "Creator · $29/mo",
      "faq": [
        [
          "How fast can our team onboard?",
          "Connect your SSO or API key in under five minutes with ready-made templates."
        ],
        [
          "Where is production data hosted?",
          "Encrypted in US-East and EU-Central regions with SOC 2 Type II controls."
        ],
        [
          "Can we switch or cancel plans anytime?",
          "Yes — upgrade, downgrade, or export all workspace data with zero lock-in."
        ]
      ],
      "story": {
        "tag": "Architecture",
        "heading": "Built for calm speed at scale.",
        "body": "AI Video Creator Tool pairs fast keyboard-first navigation with transparent usage limits so teams spend time shipping, not configuring dashboards."
      },
      "swatchNames": [
        "Obsidian",
        "Graphite",
        "Slate",
        "Fog",
        "Paper"
      ],
      "itemMeta": [
        {
          "name": "Text-to-Clip",
          "sub": "4K 60 · Export Max",
          "tag": "01 / SaaS"
        },
        {
          "name": "Auto Captions",
          "sub": "12× · Render Speed",
          "tag": "02 / SaaS"
        },
        {
          "name": "Color Grade",
          "sub": "4K 60 · Export Max",
          "tag": "03 / SaaS"
        },
        {
          "name": "Batch Export",
          "sub": "12× · Render Speed",
          "tag": "04 / SaaS"
        }
      ]
    },
    "art": "saas"
  },
  {
    "id": 7,
    "cat": "E-Commerce & D2C",
    "arch": "H",
    "name": "Minimal Apparel Lookbook",
    "slug": "minimal-apparel-lookbook",
    "tone": "light",
    "rShell": 26,
    "rCard": 20,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "4 staggered drop cards with quick-bag ↗",
    "sections": [
      "Logo Notch Nav",
      "Editorial Hero",
      "4 Staggered Drop Cards",
      "Fabric Spec Split",
      "Size Guide Drawer",
      "Lookbook Filmstrip",
      "Reviews Bento",
      "Footer Shell"
    ],
    "blocks": [
      {
        "title": "Logo Notch Nav",
        "type": "nav-pill",
        "variant": "mark",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "tl"
      },
      {
        "title": "Editorial Hero",
        "type": "hero-arch",
        "variant": "H",
        "cols": "hero + 4 staggered",
        "mobileCols": "1fr",
        "height": 292,
        "notch": "tl + br"
      },
      {
        "title": "4 Staggered Drop Cards",
        "type": "grid-4",
        "variant": "staggered",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "repeat(2, 1fr)",
        "height": 146,
        "notch": "tr"
      },
      {
        "title": "Fabric Spec Split",
        "type": "split-media",
        "variant": "normal",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 152,
        "notch": "br"
      },
      {
        "title": "Size Guide Drawer",
        "type": "drawer-cta",
        "variant": "form",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Lookbook Filmstrip",
        "type": "filmstrip-h",
        "variant": "strip",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "scroll-snap-x",
        "height": 152,
        "notch": "tr"
      },
      {
        "title": "Reviews Bento",
        "type": "quote-bento",
        "variant": "lead",
        "cols": "1.35fr 0.65fr",
        "mobileCols": "1fr",
        "height": 134,
        "notch": "bl"
      },
      {
        "title": "Footer Shell",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Heavyweight basics cut for daily wear.",
      "lead": "Japanese loopwheel cotton and tailored silhouettes in small runs.",
      "cta": "Shop Drop",
      "nav": [
        "New Drop",
        "Outerwear",
        "Fabric",
        "Sizing"
      ],
      "stats": [
        [
          "380 gsm",
          "Cotton"
        ],
        [
          "400 pcs",
          "Batch Size"
        ]
      ],
      "metrics": [
        [
          "4.9 ★",
          "Fit Rating"
        ],
        [
          "48h",
          "Dispatch"
        ],
        [
          "30 days",
          "Free Exchange"
        ],
        [
          "14",
          "Core Styles"
        ]
      ],
      "items": [
        "Boxy Tee",
        "Canvas Chore",
        "Pleated Trouser",
        "Merino Knit"
      ],
      "tabs": [
        "Boxy Tee",
        "Canvas Chore",
        "Pleated Trouser",
        "Merino Knit"
      ],
      "table": [
        [
          "Boxy Tee",
          "380 gsm · Cotton",
          "Included"
        ],
        [
          "Canvas Chore",
          "48h · Dispatch",
          "$240"
        ],
        [
          "Pleated Trouser",
          "30 days · Free Exchange",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Boxy Tee",
          "Step 01"
        ],
        [
          "Canvas Chore",
          "Step 02"
        ],
        [
          "Pleated Trouser",
          "Step 03"
        ],
        [
          "Merino Knit",
          "Step 04"
        ]
      ],
      "logos": [
        "Vogue",
        "Monocle",
        "Kinfolk",
        "Dazed",
        "Wallpaper*",
        "GQ"
      ],
      "swatches": [
        "#1E1C1A",
        "#5B5046",
        "#9E8D7B",
        "#D8CEC2",
        "#F4EFE8"
      ],
      "address": "112 Mercer St, New York",
      "quote": "The collar still sits flat after forty washes.",
      "plan": "Archive Bundle · $240",
      "faq": [
        [
          "Are pieces safe for everyday use?",
          "Every batch is finished with durable, tested materials backed by our 30-day guarantee."
        ],
        [
          "How fast are orders dispatched?",
          "In-stock items pack securely in plastic-free cartons and ship within 48 hours."
        ],
        [
          "When do numbered batches restock?",
          "Fresh runs release weekly; join the drop alert above for early access links."
        ]
      ],
      "story": {
        "tag": "Craft & Material",
        "heading": "Small batches, finished by hand.",
        "body": "Each run of Minimal Apparel Lookbook is produced in numbered quantities with raw honest materials designed to patina cleanly through daily use."
      },
      "swatchNames": [
        "Obsidian Ash",
        "Warm Umber",
        "Raw Clay",
        "Bone Glaze",
        "Kiln Chalk"
      ],
      "itemMeta": [
        {
          "name": "Boxy Tee",
          "sub": "380 gsm · Cotton",
          "tag": "01 / E-Commerce"
        },
        {
          "name": "Canvas Chore",
          "sub": "400 pcs · Batch Size",
          "tag": "02 / E-Commerce"
        },
        {
          "name": "Pleated Trouser",
          "sub": "380 gsm · Cotton",
          "tag": "03 / E-Commerce"
        },
        {
          "name": "Merino Knit",
          "sub": "400 pcs · Batch Size",
          "tag": "04 / E-Commerce"
        }
      ]
    },
    "art": "object"
  },
  {
    "id": 8,
    "cat": "E-Commerce & D2C",
    "arch": "K",
    "name": "Skincare Routine Shelf",
    "slug": "skincare-routine-shelf",
    "tone": "light",
    "rShell": 26,
    "rCard": 18,
    "rNotch": 18,
    "gap": 14,
    "cols": 12,
    "widget": "AM/PM 3-step shelf selector",
    "sections": [
      "Pill Nav",
      "Split Formula Hero",
      "3-Tile Ingredient Bar",
      "Routine Step Trio",
      "Clinical Stats Card",
      "Customer Gallery",
      "Bundle Builder",
      "Footer Card"
    ],
    "blocks": [
      {
        "title": "Pill Nav",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Split Formula Hero",
        "type": "hero-arch",
        "variant": "K",
        "cols": "2-row + 3 tall",
        "mobileCols": "1fr",
        "height": 296,
        "notch": "br"
      },
      {
        "title": "3-Tile Ingredient Bar",
        "type": "swatch-strip",
        "variant": "trio",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 112,
        "notch": "none"
      },
      {
        "title": "Routine Step Trio",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "Clinical Stats Card",
        "type": "kpi-matrix",
        "variant": "spark",
        "cols": "1.3fr 0.7fr",
        "mobileCols": "1fr",
        "height": 146,
        "notch": "bl"
      },
      {
        "title": "Customer Gallery",
        "type": "filmstrip-h",
        "variant": "strip",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "scroll-snap-x",
        "height": 152,
        "notch": "tr"
      },
      {
        "title": "Bundle Builder",
        "type": "widget-builder",
        "variant": "bundle",
        "cols": "1.15fr 0.85fr",
        "mobileCols": "1fr",
        "height": 152,
        "notch": "br"
      },
      {
        "title": "Footer Card",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Barrier-first skincare, calmly formulated.",
      "lead": "Fragrance-free AM and PM routines tested on sensitive skin.",
      "cta": "Build Routine",
      "nav": [
        "AM Routine",
        "PM Routine",
        "Actives",
        "Results"
      ],
      "stats": [
        [
          "0%",
          "Fragrance"
        ],
        [
          "pH 5.2",
          "Balanced"
        ]
      ],
      "metrics": [
        [
          "96%",
          "Calmer Skin"
        ],
        [
          "6 wks",
          "Clinical Trial"
        ],
        [
          "4 steps",
          "Full Shelf"
        ],
        [
          "Derm",
          "Approved"
        ]
      ],
      "items": [
        "Gel Cleanser",
        "Niacinamide 5%",
        "Peptide Cream",
        "Mineral SPF 50"
      ],
      "tabs": [
        "Gel Cleanser",
        "Niacinamide 5%",
        "Peptide Cream",
        "Mineral SPF 50"
      ],
      "table": [
        [
          "Gel Cleanser",
          "0% · Fragrance",
          "Included"
        ],
        [
          "Niacinamide 5%",
          "6 wks · Clinical Trial",
          "$84"
        ],
        [
          "Peptide Cream",
          "4 steps · Full Shelf",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Gel Cleanser",
          "Step 01"
        ],
        [
          "Niacinamide 5%",
          "Step 02"
        ],
        [
          "Peptide Cream",
          "Step 03"
        ],
        [
          "Mineral SPF 50",
          "Step 04"
        ]
      ],
      "logos": [
        "Vogue",
        "Monocle",
        "Kinfolk",
        "Dazed",
        "Wallpaper*",
        "GQ"
      ],
      "swatches": [
        "#1E1C1A",
        "#5B5046",
        "#9E8D7B",
        "#D8CEC2",
        "#F4EFE8"
      ],
      "address": "74 Melrose Pl, Los Angeles",
      "quote": "Cleared my redness without stinging once.",
      "plan": "3-Step Kit · $84",
      "faq": [
        [
          "Are pieces safe for everyday use?",
          "Every batch is finished with durable, tested materials backed by our 30-day guarantee."
        ],
        [
          "How fast are orders dispatched?",
          "In-stock items pack securely in plastic-free cartons and ship within 48 hours."
        ],
        [
          "When do numbered batches restock?",
          "Fresh runs release weekly; join the drop alert above for early access links."
        ]
      ],
      "story": {
        "tag": "Craft & Material",
        "heading": "Small batches, finished by hand.",
        "body": "Each run of Skincare Routine Shelf is produced in numbered quantities with raw honest materials designed to patina cleanly through daily use."
      },
      "swatchNames": [
        "Obsidian Ash",
        "Warm Umber",
        "Raw Clay",
        "Bone Glaze",
        "Kiln Chalk"
      ],
      "itemMeta": [
        {
          "name": "Gel Cleanser",
          "sub": "0% · Fragrance",
          "tag": "01 / E-Commerce"
        },
        {
          "name": "Niacinamide 5%",
          "sub": "pH 5.2 · Balanced",
          "tag": "02 / E-Commerce"
        },
        {
          "name": "Peptide Cream",
          "sub": "0% · Fragrance",
          "tag": "03 / E-Commerce"
        },
        {
          "name": "Mineral SPF 50",
          "sub": "pH 5.2 · Balanced",
          "tag": "04 / E-Commerce"
        }
      ]
    },
    "art": "object"
  },
  {
    "id": 9,
    "cat": "E-Commerce & D2C",
    "arch": "J",
    "name": "Audio Hardware Dial",
    "slug": "audio-hardware-dial",
    "tone": "dark",
    "rShell": 24,
    "rCard": 18,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Rotary gain/EQ circular dial",
    "sections": [
      "Icon Rail Nav",
      "Hardware Stage Hero",
      "Rotary EQ Dial Module",
      "Acoustic Spec Bento",
      "Frequency Curve",
      "Exploded View Strip",
      "Pre-Order Card",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Icon Rail Nav",
        "type": "nav-pill",
        "variant": "rail",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Hardware Stage Hero",
        "type": "hero-arch",
        "variant": "J",
        "cols": "rail + dial",
        "mobileCols": "1fr",
        "height": 300,
        "notch": "tr"
      },
      {
        "title": "Rotary EQ Dial Module",
        "type": "dial-module",
        "variant": "cockpit",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 156,
        "notch": "tr"
      },
      {
        "title": "Acoustic Spec Bento",
        "type": "table-matrix",
        "variant": "spec",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 158,
        "notch": "none"
      },
      {
        "title": "Frequency Curve",
        "type": "waveform-chart",
        "variant": "curve",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 146,
        "notch": "br"
      },
      {
        "title": "Exploded View Strip",
        "type": "filmstrip-h",
        "variant": "strip",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "scroll-snap-x",
        "height": 152,
        "notch": "tr"
      },
      {
        "title": "Pre-Order Card",
        "type": "drawer-cta",
        "variant": "form",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Reference acoustics built for your desk.",
      "lead": "Machined aluminum monitors with rotary EQ and balanced XLR.",
      "cta": "Reserve Pair",
      "nav": [
        "Monitors",
        "DAC Amp",
        "Specs",
        "Listen"
      ],
      "stats": [
        [
          "38 Hz",
          "Low End"
        ],
        [
          "108 dB",
          "Max SPL"
        ]
      ],
      "metrics": [
        [
          "±1.5 dB",
          "Flat Curve"
        ],
        [
          "32-bit",
          "DAC Engine"
        ],
        [
          "0.002%",
          "THD+N"
        ],
        [
          "5 yr",
          "Warranty"
        ]
      ],
      "items": [
        "Nearfield Pair",
        "Rotary EQ Dial",
        "Balanced XLR",
        "Iso Stands"
      ],
      "tabs": [
        "Nearfield Pair",
        "Rotary EQ Dial",
        "Balanced XLR",
        "Iso Stands"
      ],
      "table": [
        [
          "Nearfield Pair",
          "38 Hz · Low End",
          "Included"
        ],
        [
          "Rotary EQ Dial",
          "32-bit · DAC Engine",
          "$680"
        ],
        [
          "Balanced XLR",
          "0.002% · THD+N",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Nearfield Pair",
          "Step 01"
        ],
        [
          "Rotary EQ Dial",
          "Step 02"
        ],
        [
          "Balanced XLR",
          "Step 03"
        ],
        [
          "Iso Stands",
          "Step 04"
        ]
      ],
      "logos": [
        "Vogue",
        "Monocle",
        "Kinfolk",
        "Dazed",
        "Wallpaper*",
        "GQ"
      ],
      "swatches": [
        "#1E1C1A",
        "#5B5046",
        "#9E8D7B",
        "#D8CEC2",
        "#F4EFE8"
      ],
      "address": "19 Denmark St, London",
      "quote": "Details in familiar mixes suddenly stepped forward.",
      "plan": "Studio Pair · $680",
      "faq": [
        [
          "Are pieces safe for everyday use?",
          "Every batch is finished with durable, tested materials backed by our 30-day guarantee."
        ],
        [
          "How fast are orders dispatched?",
          "In-stock items pack securely in plastic-free cartons and ship within 48 hours."
        ],
        [
          "When do numbered batches restock?",
          "Fresh runs release weekly; join the drop alert above for early access links."
        ]
      ],
      "story": {
        "tag": "Craft & Material",
        "heading": "Small batches, finished by hand.",
        "body": "Each run of Audio Hardware Dial is produced in numbered quantities with raw honest materials designed to patina cleanly through daily use."
      },
      "swatchNames": [
        "Obsidian Ash",
        "Warm Umber",
        "Raw Clay",
        "Bone Glaze",
        "Kiln Chalk"
      ],
      "itemMeta": [
        {
          "name": "Nearfield Pair",
          "sub": "38 Hz · Low End",
          "tag": "01 / E-Commerce"
        },
        {
          "name": "Rotary EQ Dial",
          "sub": "108 dB · Max SPL",
          "tag": "02 / E-Commerce"
        },
        {
          "name": "Balanced XLR",
          "sub": "38 Hz · Low End",
          "tag": "03 / E-Commerce"
        },
        {
          "name": "Iso Stands",
          "sub": "108 dB · Max SPL",
          "tag": "04 / E-Commerce"
        }
      ]
    },
    "art": "object"
  },
  {
    "id": 10,
    "cat": "E-Commerce & D2C",
    "arch": "H",
    "name": "Ceramic Drop Gallery",
    "slug": "ceramic-drop-gallery",
    "tone": "light",
    "rShell": 26,
    "rCard": 20,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Batch-number circle cutout tags",
    "sections": [
      "Minimal Pill Nav",
      "Kiln Hero Window",
      "4 Staggered Vessels",
      "Glaze Swatch Strip",
      "Maker Story Card",
      "Drop Alert Signup",
      "Care Guide FAQ",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Minimal Pill Nav",
        "type": "nav-pill",
        "variant": "minimal",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Kiln Hero Window",
        "type": "hero-arch",
        "variant": "H",
        "cols": "hero + 4 staggered",
        "mobileCols": "1fr",
        "height": 292,
        "notch": "tl + br"
      },
      {
        "title": "4 Staggered Vessels",
        "type": "grid-4",
        "variant": "staggered",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "repeat(2, 1fr)",
        "height": 146,
        "notch": "tr"
      },
      {
        "title": "Glaze Swatch Strip",
        "type": "swatch-strip",
        "variant": "five",
        "cols": "repeat(5, 1fr)",
        "mobileCols": "repeat(3, 1fr)",
        "height": 112,
        "notch": "none"
      },
      {
        "title": "Maker Story Card",
        "type": "split-media",
        "variant": "normal",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 152,
        "notch": "br"
      },
      {
        "title": "Drop Alert Signup",
        "type": "drawer-cta",
        "variant": "inline",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Care Guide FAQ",
        "type": "rows-list",
        "variant": "faq",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 140,
        "notch": "none"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Wheel-thrown stoneware, kiln-fired weekly.",
      "lead": "Numbered batches finished in matte ash, iron, and raw clay.",
      "cta": "Join Drop",
      "nav": [
        "Vessels",
        "Glazes",
        "Process",
        "Care"
      ],
      "stats": [
        [
          "1,260°C",
          "Kiln Fire"
        ],
        [
          "24 pcs",
          "Per Batch"
        ]
      ],
      "metrics": [
        [
          "100%",
          "Lead Free"
        ],
        [
          "Dishwasher",
          "Safe"
        ],
        [
          "48h",
          "Packed Secure"
        ],
        [
          "05",
          "Glaze Finishes"
        ]
      ],
      "items": [
        "Pour Bowl",
        "Tall Carafe",
        "Espresso Cup",
        "Serving Platter"
      ],
      "tabs": [
        "Pour Bowl",
        "Tall Carafe",
        "Espresso Cup",
        "Serving Platter"
      ],
      "table": [
        [
          "Pour Bowl",
          "1,260°C · Kiln Fire",
          "Included"
        ],
        [
          "Tall Carafe",
          "Dishwasher · Safe",
          "$165"
        ],
        [
          "Espresso Cup",
          "48h · Packed Secure",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Pour Bowl",
          "Step 01"
        ],
        [
          "Tall Carafe",
          "Step 02"
        ],
        [
          "Espresso Cup",
          "Step 03"
        ],
        [
          "Serving Platter",
          "Step 04"
        ]
      ],
      "logos": [
        "Vogue",
        "Monocle",
        "Kinfolk",
        "Dazed",
        "Wallpaper*",
        "GQ"
      ],
      "swatches": [
        "#1E1C1A",
        "#5B5046",
        "#9E8D7B",
        "#D8CEC2",
        "#F4EFE8"
      ],
      "address": "318 NW Couch St, Portland",
      "quote": "Every piece feels balanced in both hands.",
      "plan": "Table Set · $165",
      "faq": [
        [
          "Are vessels dishwasher and microwave safe?",
          "Yes — fired to 1,260°C with vitrified, lead-free glazes made for daily tables."
        ],
        [
          "How are fragile kiln batches packed?",
          "Double-walled cartons with molded pulp inserts ship insured within 48 hours."
        ],
        [
          "When does the next numbered drop open?",
          "Fresh batches go live every Friday at 10:00 PT; join the alert list above."
        ]
      ],
      "story": {
        "tag": "Studio Process",
        "heading": "Thrown on the wheel, numbered by hand.",
        "body": "Every batch of twenty-four stoneware pieces is wedged, trimmed, and wood-ash glazed in Portland before a 14-hour reduction firing."
      },
      "swatchNames": [
        "Obsidian Ash",
        "Warm Umber",
        "Raw Clay",
        "Bone Glaze",
        "Kiln Chalk"
      ],
      "itemMeta": [
        {
          "name": "Pour Bowl",
          "sub": "Ø 18 cm · Matte Ash",
          "tag": "$68"
        },
        {
          "name": "Tall Carafe",
          "sub": "1.1 L · Warm Umber",
          "tag": "$112"
        },
        {
          "name": "Espresso Cup",
          "sub": "90 ml · Raw Clay",
          "tag": "$34"
        },
        {
          "name": "Serving Platter",
          "sub": "Ø 32 cm · Bone Glaze",
          "tag": "$148"
        }
      ]
    },
    "art": "object"
  },
  {
    "id": 11,
    "cat": "E-Commerce & D2C",
    "arch": "D",
    "name": "Perfume Atelier Cutout",
    "slug": "perfume-atelier-cutout",
    "tone": "light",
    "rShell": 26,
    "rCard": 20,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Top/Heart/Base note pyramid notch",
    "sections": [
      "Window Pill Nav",
      "Editorial Scent Hero",
      "Dark Notes Divider",
      "50/50 Bottle Split",
      "Discovery Set Card",
      "Ingredients Grid",
      "Journal Strip",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Window Pill Nav",
        "type": "nav-pill",
        "variant": "masthead",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Editorial Scent Hero",
        "type": "hero-arch",
        "variant": "D",
        "cols": "split + dark band",
        "mobileCols": "1fr",
        "height": 294,
        "notch": "tr + bl"
      },
      {
        "title": "Dark Notes Divider",
        "type": "dark-band",
        "variant": "invert",
        "cols": "1.4fr 0.6fr",
        "mobileCols": "1fr",
        "height": 96,
        "notch": "none"
      },
      {
        "title": "50/50 Bottle Split",
        "type": "split-50",
        "variant": "even",
        "cols": "1fr 1fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "none"
      },
      {
        "title": "Discovery Set Card",
        "type": "widget-builder",
        "variant": "bundle",
        "cols": "1.15fr 0.85fr",
        "mobileCols": "1fr",
        "height": 152,
        "notch": "br"
      },
      {
        "title": "Ingredients Grid",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "Journal Strip",
        "type": "filmstrip-h",
        "variant": "strip",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "scroll-snap-x",
        "height": 152,
        "notch": "tr"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Botanical scents layered like architecture.",
      "lead": "Cold-macerated oils bottled in small numbered runs in Grasse.",
      "cta": "Order Discovery",
      "nav": [
        "Scents",
        "Notes",
        "Atelier",
        "Journal"
      ],
      "stats": [
        [
          "24%",
          "Oil Extrait"
        ],
        [
          "8 wks",
          "Maceration"
        ]
      ],
      "metrics": [
        [
          "6×2 ml",
          "Sample Box"
        ],
        [
          "14h",
          "Skin Wear"
        ],
        [
          "Vegan",
          "Base"
        ],
        [
          "Refill",
          "Glass Ready"
        ]
      ],
      "items": [
        "Bergamot Mist",
        "Orris Root",
        "Smoked Vetiver",
        "Cedar Musk"
      ],
      "tabs": [
        "Bergamot Mist",
        "Orris Root",
        "Smoked Vetiver",
        "Cedar Musk"
      ],
      "table": [
        [
          "Bergamot Mist",
          "24% · Oil Extrait",
          "Included"
        ],
        [
          "Orris Root",
          "14h · Skin Wear",
          "$42"
        ],
        [
          "Smoked Vetiver",
          "Vegan · Base",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Bergamot Mist",
          "Step 01"
        ],
        [
          "Orris Root",
          "Step 02"
        ],
        [
          "Smoked Vetiver",
          "Step 03"
        ],
        [
          "Cedar Musk",
          "Step 04"
        ]
      ],
      "logos": [
        "Vogue",
        "Monocle",
        "Kinfolk",
        "Dazed",
        "Wallpaper*",
        "GQ"
      ],
      "swatches": [
        "#1E1C1A",
        "#5B5046",
        "#9E8D7B",
        "#D8CEC2",
        "#F4EFE8"
      ],
      "address": "14 Rue de Turenne, Paris",
      "quote": "Complex without ever announcing itself too loudly.",
      "plan": "Discovery Set · $42",
      "faq": [
        [
          "Are pieces safe for everyday use?",
          "Every batch is finished with durable, tested materials backed by our 30-day guarantee."
        ],
        [
          "How fast are orders dispatched?",
          "In-stock items pack securely in plastic-free cartons and ship within 48 hours."
        ],
        [
          "When do numbered batches restock?",
          "Fresh runs release weekly; join the drop alert above for early access links."
        ]
      ],
      "story": {
        "tag": "Craft & Material",
        "heading": "Small batches, finished by hand.",
        "body": "Each run of Perfume Atelier Cutout is produced in numbered quantities with raw honest materials designed to patina cleanly through daily use."
      },
      "swatchNames": [
        "Obsidian Ash",
        "Warm Umber",
        "Raw Clay",
        "Bone Glaze",
        "Kiln Chalk"
      ],
      "itemMeta": [
        {
          "name": "Bergamot Mist",
          "sub": "24% · Oil Extrait",
          "tag": "01 / E-Commerce"
        },
        {
          "name": "Orris Root",
          "sub": "8 wks · Maceration",
          "tag": "02 / E-Commerce"
        },
        {
          "name": "Smoked Vetiver",
          "sub": "24% · Oil Extrait",
          "tag": "03 / E-Commerce"
        },
        {
          "name": "Cedar Musk",
          "sub": "8 wks · Maceration",
          "tag": "04 / E-Commerce"
        }
      ]
    },
    "art": "object"
  },
  {
    "id": 12,
    "cat": "E-Commerce & D2C",
    "arch": "G",
    "name": "Running Footwear Deck",
    "slug": "running-footwear-deck",
    "tone": "light",
    "rShell": 26,
    "rCard": 18,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "3 fanned shoe colorways + pace mobile card",
    "sections": [
      "6-Pill Category Nav",
      "Fanned Shoe Hero",
      "Foam Stack Metrics",
      "Compare Trio",
      "Athlete Filmstrip",
      "Drop Calendar",
      "Cart Drawer",
      "Footer"
    ],
    "blocks": [
      {
        "title": "6-Pill Category Nav",
        "type": "nav-pill",
        "variant": "pills6",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Fanned Shoe Hero",
        "type": "hero-arch",
        "variant": "G",
        "cols": "fan + phone",
        "mobileCols": "1fr",
        "height": 286,
        "notch": "br"
      },
      {
        "title": "Foam Stack Metrics",
        "type": "kpi-matrix",
        "variant": "spark",
        "cols": "1.3fr 0.7fr",
        "mobileCols": "1fr",
        "height": 146,
        "notch": "bl"
      },
      {
        "title": "Compare Trio",
        "type": "table-matrix",
        "variant": "spec",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 158,
        "notch": "none"
      },
      {
        "title": "Athlete Filmstrip",
        "type": "filmstrip-h",
        "variant": "strip",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "scroll-snap-x",
        "height": 152,
        "notch": "tr"
      },
      {
        "title": "Drop Calendar",
        "type": "timeline-steps",
        "variant": "calendar",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "1fr",
        "height": 132,
        "notch": "none"
      },
      {
        "title": "Cart Drawer",
        "type": "drawer-cta",
        "variant": "form",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Nitrogen-infused foam engineered for distance.",
      "lead": "Lightweight daily trainers tuned across tempo and marathon paces.",
      "cta": "Shop Colorways",
      "nav": [
        "Road",
        "Tempo",
        "Trail",
        "Calendar"
      ],
      "stats": [
        [
          "198 g",
          "Men US 9"
        ],
        [
          "36 mm",
          "Heel Stack"
        ]
      ],
      "metrics": [
        [
          "8 mm",
          "Drop"
        ],
        [
          "82%",
          "Energy Return"
        ],
        [
          "500 km",
          "Outsole Life"
        ],
        [
          "3",
          "Colorways"
        ]
      ],
      "items": [
        "Bone Chalk",
        "Obsidian Run",
        "Slate Tempo",
        "Race Carbon"
      ],
      "tabs": [
        "Bone Chalk",
        "Obsidian Run",
        "Slate Tempo",
        "Race Carbon"
      ],
      "table": [
        [
          "Bone Chalk",
          "198 g · Men US 9",
          "Included"
        ],
        [
          "Obsidian Run",
          "82% · Energy Return",
          "$178"
        ],
        [
          "Slate Tempo",
          "500 km · Outsole Life",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Bone Chalk",
          "Step 01"
        ],
        [
          "Obsidian Run",
          "Step 02"
        ],
        [
          "Slate Tempo",
          "Step 03"
        ],
        [
          "Race Carbon",
          "Step 04"
        ]
      ],
      "logos": [
        "Vogue",
        "Monocle",
        "Kinfolk",
        "Dazed",
        "Wallpaper*",
        "GQ"
      ],
      "swatches": [
        "#1E1C1A",
        "#5B5046",
        "#9E8D7B",
        "#D8CEC2",
        "#F4EFE8"
      ],
      "address": "800 Boylston St, Boston",
      "quote": "Bouncy on long Sundays, stable through corners.",
      "plan": "Runner Pack · $178",
      "faq": [
        [
          "Are pieces safe for everyday use?",
          "Every batch is finished with durable, tested materials backed by our 30-day guarantee."
        ],
        [
          "How fast are orders dispatched?",
          "In-stock items pack securely in plastic-free cartons and ship within 48 hours."
        ],
        [
          "When do numbered batches restock?",
          "Fresh runs release weekly; join the drop alert above for early access links."
        ]
      ],
      "story": {
        "tag": "Craft & Material",
        "heading": "Small batches, finished by hand.",
        "body": "Each run of Running Footwear Deck is produced in numbered quantities with raw honest materials designed to patina cleanly through daily use."
      },
      "swatchNames": [
        "Obsidian Ash",
        "Warm Umber",
        "Raw Clay",
        "Bone Glaze",
        "Kiln Chalk"
      ],
      "itemMeta": [
        {
          "name": "Bone Chalk",
          "sub": "198 g · Men US 9",
          "tag": "01 / E-Commerce"
        },
        {
          "name": "Obsidian Run",
          "sub": "36 mm · Heel Stack",
          "tag": "02 / E-Commerce"
        },
        {
          "name": "Slate Tempo",
          "sub": "198 g · Men US 9",
          "tag": "03 / E-Commerce"
        },
        {
          "name": "Race Carbon",
          "sub": "36 mm · Heel Stack",
          "tag": "04 / E-Commerce"
        }
      ]
    },
    "art": "object"
  },
  {
    "id": 13,
    "cat": "Fitness & Wellness",
    "arch": "C",
    "name": "Strength Club Dual-Notch",
    "slug": "strength-club-dual-notch",
    "tone": "light",
    "rShell": 28,
    "rCard": 20,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Live barbell plate loader + 12-wk curve",
    "sections": [
      "Floating Pill Nav",
      "Dual-Notch Hero",
      "Philosophy Bento + 2x2",
      "Kinetic Ribbon",
      "Pinned 3-Beat Method",
      "Programme Pill Tabs",
      "Barbell Plate Loader",
      "Horizontal Filmstrip",
      "Rounded Footer"
    ],
    "blocks": [
      {
        "title": "Floating Pill Nav",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Dual-Notch Hero",
        "type": "hero-arch",
        "variant": "C",
        "cols": "full + 2 cutouts",
        "mobileCols": "1fr",
        "height": 308,
        "notch": "tr + br"
      },
      {
        "title": "Philosophy Bento + 2x2",
        "type": "bento-2x2",
        "variant": "lead-left",
        "cols": "1.15fr 0.85fr",
        "mobileCols": "1fr",
        "height": 184,
        "notch": "br"
      },
      {
        "title": "Kinetic Ribbon",
        "type": "rail-8",
        "variant": "ribbon",
        "cols": "repeat(8, 1fr)",
        "mobileCols": "repeat(4, 1fr)",
        "height": 50,
        "notch": "none"
      },
      {
        "title": "Pinned 3-Beat Method",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "Programme Pill Tabs",
        "type": "tabs-pills",
        "variant": "segmented",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 156,
        "notch": "tr"
      },
      {
        "title": "Barbell Plate Loader",
        "type": "widget-builder",
        "variant": "barbell",
        "cols": "1.15fr 0.85fr",
        "mobileCols": "1fr",
        "height": 162,
        "notch": "br"
      },
      {
        "title": "Horizontal Filmstrip",
        "type": "filmstrip-h",
        "variant": "strip",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "scroll-snap-x",
        "height": 152,
        "notch": "tr"
      },
      {
        "title": "Rounded Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Strength without the noise.",
      "lead": "Written plans, coached small cohorts, and measurable progression.",
      "cta": "Book Free Trial",
      "nav": [
        "Programmes",
        "Method",
        "Facility",
        "Pricing"
      ],
      "stats": [
        [
          "+2.5 kg",
          "Weekly Load"
        ],
        [
          "12 wks",
          "Macro Cycle"
        ]
      ],
      "metrics": [
        [
          "Max 6",
          "Per Coach"
        ],
        [
          "+18%",
          "Avg Lift Gain"
        ],
        [
          "94%",
          "Member Retain"
        ],
        [
          "45 min",
          "Express Slot"
        ]
      ],
      "items": [
        "Foundation",
        "Barbell",
        "Express 45",
        "1:1 Coaching"
      ],
      "tabs": [
        "Foundation",
        "Barbell",
        "Express 45",
        "1:1 Coaching"
      ],
      "table": [
        [
          "Foundation",
          "+2.5 kg · Weekly Load",
          "Included"
        ],
        [
          "Barbell",
          "+18% · Avg Lift Gain",
          "$129/mo"
        ],
        [
          "Express 45",
          "94% · Member Retain",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Foundation",
          "Step 01"
        ],
        [
          "Barbell",
          "Step 02"
        ],
        [
          "Express 45",
          "Step 03"
        ],
        [
          "1:1 Coaching",
          "Step 04"
        ]
      ],
      "logos": [
        "Eleiko",
        "Rogue",
        "Concept2",
        "Whoop",
        "Polar",
        "Nike"
      ],
      "swatches": [
        "#111114",
        "#2E2E35",
        "#6B6B73",
        "#CFCBC2",
        "#F6F5F2"
      ],
      "address": "142 Foundry Lane, Austin",
      "quote": "First time in years every single lift is logged and moving.",
      "plan": "Club · $129/mo",
      "faq": [
        [
          "Do I need prior experience to start?",
          "No — every cohort opens with a movement screen and scaled progression tiers."
        ],
        [
          "How big are coached groups?",
          "Small-room caps keep cues sharp, form safe, and every session moving on time."
        ],
        [
          "Can I pause my membership while traveling?",
          "Yes — freeze or adjust your billing cycle directly from your member link anytime."
        ]
      ],
      "story": {
        "tag": "Coaching Ethos",
        "heading": "Consistent programming beats noise.",
        "body": "Strength Club Dual-Notch keeps every session structured, tracked, and unhurried so progress compounds week after week without burnout."
      },
      "swatchNames": [
        "Iron",
        "Slate",
        "Chalk Mid",
        "Sand",
        "Alabaster"
      ],
      "itemMeta": [
        {
          "name": "Foundation",
          "sub": "+2.5 kg · Weekly Load",
          "tag": "01 / Fitness"
        },
        {
          "name": "Barbell",
          "sub": "12 wks · Macro Cycle",
          "tag": "02 / Fitness"
        },
        {
          "name": "Express 45",
          "sub": "+2.5 kg · Weekly Load",
          "tag": "03 / Fitness"
        },
        {
          "name": "1:1 Coaching",
          "sub": "12 wks · Macro Cycle",
          "tag": "04 / Fitness"
        }
      ]
    },
    "art": "motion"
  },
  {
    "id": 14,
    "cat": "Fitness & Wellness",
    "arch": "G",
    "name": "Pilates Fanned Studio",
    "slug": "pilates-fanned-studio",
    "tone": "light",
    "rShell": 28,
    "rCard": 22,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Weekly credit pack picker + phone schedule",
    "sections": [
      "Pill Topbar",
      "Fanned Studio Hero",
      "Class Rhythm Strip",
      "Reformer Spec Bento",
      "Coach Cards",
      "Pack Pricing Trio",
      "Booking Drawer",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Pill Topbar",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Fanned Studio Hero",
        "type": "hero-arch",
        "variant": "G",
        "cols": "fan + phone",
        "mobileCols": "1fr",
        "height": 286,
        "notch": "br"
      },
      {
        "title": "Class Rhythm Strip",
        "type": "timeline-steps",
        "variant": "calendar",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "1fr",
        "height": 132,
        "notch": "none"
      },
      {
        "title": "Reformer Spec Bento",
        "type": "bento-2x2",
        "variant": "lead-left",
        "cols": "1.15fr 0.85fr",
        "mobileCols": "1fr",
        "height": 176,
        "notch": "br"
      },
      {
        "title": "Coach Cards",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "Pack Pricing Trio",
        "type": "pricing-trio",
        "variant": "trio",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 172,
        "notch": "tl"
      },
      {
        "title": "Booking Drawer",
        "type": "drawer-cta",
        "variant": "form",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Controlled movement, rebuilt daily.",
      "lead": "Small-room reformer sessions designed for posture and deep core.",
      "cta": "Book Class",
      "nav": [
        "Reformer",
        "Tower",
        "Coaches",
        "Packs"
      ],
      "stats": [
        [
          "8 beds",
          "Per Room"
        ],
        [
          "50 min",
          "Class Length"
        ]
      ],
      "metrics": [
        [
          "12",
          "Weekly Slots"
        ],
        [
          "4:1",
          "Cue Ratio"
        ],
        [
          "Grippy",
          "Custom Beds"
        ],
        [
          "All",
          "Levels"
        ]
      ],
      "items": [
        "Core Align",
        "Tower Stretch",
        "Athletic Jump",
        "Private Duet"
      ],
      "tabs": [
        "Core Align",
        "Tower Stretch",
        "Athletic Jump",
        "Private Duet"
      ],
      "table": [
        [
          "Core Align",
          "8 beds · Per Room",
          "Included"
        ],
        [
          "Tower Stretch",
          "4:1 · Cue Ratio",
          "$280"
        ],
        [
          "Athletic Jump",
          "Grippy · Custom Beds",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Core Align",
          "Step 01"
        ],
        [
          "Tower Stretch",
          "Step 02"
        ],
        [
          "Athletic Jump",
          "Step 03"
        ],
        [
          "Private Duet",
          "Step 04"
        ]
      ],
      "logos": [
        "Eleiko",
        "Rogue",
        "Concept2",
        "Whoop",
        "Polar",
        "Nike"
      ],
      "swatches": [
        "#111114",
        "#2E2E35",
        "#6B6B73",
        "#CFCBC2",
        "#F6F5F2"
      ],
      "address": "52 Abbot Kinney, Venice",
      "quote": "My lower back stopped aching after week three.",
      "plan": "10-Class Pack · $280",
      "faq": [
        [
          "Do I need prior experience to start?",
          "No — every cohort opens with a movement screen and scaled progression tiers."
        ],
        [
          "How big are coached groups?",
          "Small-room caps keep cues sharp, form safe, and every session moving on time."
        ],
        [
          "Can I pause my membership while traveling?",
          "Yes — freeze or adjust your billing cycle directly from your member link anytime."
        ]
      ],
      "story": {
        "tag": "Coaching Ethos",
        "heading": "Consistent programming beats noise.",
        "body": "Pilates Fanned Studio keeps every session structured, tracked, and unhurried so progress compounds week after week without burnout."
      },
      "swatchNames": [
        "Iron",
        "Slate",
        "Chalk Mid",
        "Sand",
        "Alabaster"
      ],
      "itemMeta": [
        {
          "name": "Core Align",
          "sub": "8 beds · Per Room",
          "tag": "01 / Fitness"
        },
        {
          "name": "Tower Stretch",
          "sub": "50 min · Class Length",
          "tag": "02 / Fitness"
        },
        {
          "name": "Athletic Jump",
          "sub": "8 beds · Per Room",
          "tag": "03 / Fitness"
        },
        {
          "name": "Private Duet",
          "sub": "50 min · Class Length",
          "tag": "04 / Fitness"
        }
      ]
    },
    "art": "motion"
  },
  {
    "id": 15,
    "cat": "Fitness & Wellness",
    "arch": "J",
    "name": "Cycling Wattage Cockpit",
    "slug": "cycling-wattage-cockpit",
    "tone": "dark",
    "rShell": 24,
    "rCard": 18,
    "rNotch": 20,
    "gap": 12,
    "cols": 12,
    "widget": "FTP circular power-zone gauge",
    "sections": [
      "Vertical Icon Rail",
      "Telemetry Stage Hero",
      "Power Zone Dial",
      "Session Schedule",
      "Bike Fit Specs",
      "Cohort Stories",
      "Membership Trio",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Vertical Icon Rail",
        "type": "nav-pill",
        "variant": "rail",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Telemetry Stage Hero",
        "type": "hero-arch",
        "variant": "J",
        "cols": "rail + dial",
        "mobileCols": "1fr",
        "height": 300,
        "notch": "tr"
      },
      {
        "title": "Power Zone Dial",
        "type": "dial-module",
        "variant": "cockpit",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 156,
        "notch": "tr"
      },
      {
        "title": "Session Schedule",
        "type": "timeline-steps",
        "variant": "steps",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "1fr",
        "height": 132,
        "notch": "none"
      },
      {
        "title": "Bike Fit Specs",
        "type": "table-matrix",
        "variant": "spec",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 158,
        "notch": "none"
      },
      {
        "title": "Cohort Stories",
        "type": "quote-bento",
        "variant": "lead",
        "cols": "1.35fr 0.65fr",
        "mobileCols": "1fr",
        "height": 134,
        "notch": "bl"
      },
      {
        "title": "Membership Trio",
        "type": "pricing-trio",
        "variant": "trio",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 172,
        "notch": "tl"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Train by watts, not guesswork.",
      "lead": "Live FTP zones, calibrated smart bikes, and coached intervals.",
      "cta": "Start Trial",
      "nav": [
        "Zones",
        "Schedule",
        "Bike Fit",
        "Members"
      ],
      "stats": [
        [
          "FTP",
          "Live Zones"
        ],
        [
          "±1%",
          "Power Acc."
        ]
      ],
      "metrics": [
        [
          "24",
          "Smart Bikes"
        ],
        [
          "60 min",
          "Threshold"
        ],
        [
          "45 min",
          "Sprint Block"
        ],
        [
          "90 min",
          "Endurance"
        ]
      ],
      "items": [
        "Sweet Spot",
        "VO2 Intervals",
        "Cadence Drill",
        "Recovery Spin"
      ],
      "tabs": [
        "Sweet Spot",
        "VO2 Intervals",
        "Cadence Drill",
        "Recovery Spin"
      ],
      "table": [
        [
          "Sweet Spot",
          "FTP · Live Zones",
          "Included"
        ],
        [
          "VO2 Intervals",
          "60 min · Threshold",
          "$149/mo"
        ],
        [
          "Cadence Drill",
          "45 min · Sprint Block",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Sweet Spot",
          "Step 01"
        ],
        [
          "VO2 Intervals",
          "Step 02"
        ],
        [
          "Cadence Drill",
          "Step 03"
        ],
        [
          "Recovery Spin",
          "Step 04"
        ]
      ],
      "logos": [
        "Eleiko",
        "Rogue",
        "Concept2",
        "Whoop",
        "Polar",
        "Nike"
      ],
      "swatches": [
        "#111114",
        "#2E2E35",
        "#6B6B73",
        "#CFCBC2",
        "#F6F5F2"
      ],
      "address": "901 Pearl St, Boulder",
      "quote": "Pacing numbers finally clicked during real climbs.",
      "plan": "Unlimited · $149/mo",
      "faq": [
        [
          "Do I need prior experience to start?",
          "No — every cohort opens with a movement screen and scaled progression tiers."
        ],
        [
          "How big are coached groups?",
          "Small-room caps keep cues sharp, form safe, and every session moving on time."
        ],
        [
          "Can I pause my membership while traveling?",
          "Yes — freeze or adjust your billing cycle directly from your member link anytime."
        ]
      ],
      "story": {
        "tag": "Coaching Ethos",
        "heading": "Consistent programming beats noise.",
        "body": "Cycling Wattage Cockpit keeps every session structured, tracked, and unhurried so progress compounds week after week without burnout."
      },
      "swatchNames": [
        "Iron",
        "Slate",
        "Chalk Mid",
        "Sand",
        "Alabaster"
      ],
      "itemMeta": [
        {
          "name": "Sweet Spot",
          "sub": "FTP · Live Zones",
          "tag": "01 / Fitness"
        },
        {
          "name": "VO2 Intervals",
          "sub": "±1% · Power Acc.",
          "tag": "02 / Fitness"
        },
        {
          "name": "Cadence Drill",
          "sub": "FTP · Live Zones",
          "tag": "03 / Fitness"
        },
        {
          "name": "Recovery Spin",
          "sub": "±1% · Power Acc.",
          "tag": "04 / Fitness"
        }
      ]
    },
    "art": "motion"
  },
  {
    "id": 16,
    "cat": "Fitness & Wellness",
    "arch": "A",
    "name": "Luxury Spa Thermal",
    "slug": "luxury-spa-thermal",
    "tone": "light",
    "rShell": 28,
    "rCard": 20,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Thermal circuit duration slider",
    "sections": [
      "Quiet Pill Nav",
      "3-Up Stepped Steam Hero",
      "Circuit Timeline",
      "Treatment Split",
      "Suite Gallery",
      "Voucher Pass Card",
      "FAQ Accordion",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Quiet Pill Nav",
        "type": "nav-pill",
        "variant": "minimal",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "3-Up Stepped Steam Hero",
        "type": "hero-arch",
        "variant": "A",
        "cols": "1fr 1.08fr",
        "mobileCols": "1fr",
        "height": 288,
        "notch": "br"
      },
      {
        "title": "Circuit Timeline",
        "type": "timeline-steps",
        "variant": "steps",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "1fr",
        "height": 132,
        "notch": "none"
      },
      {
        "title": "Treatment Split",
        "type": "split-media",
        "variant": "flip",
        "cols": "0.9fr 1.1fr",
        "mobileCols": "1fr",
        "height": 152,
        "notch": "bl"
      },
      {
        "title": "Suite Gallery",
        "type": "filmstrip-h",
        "variant": "strip",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "scroll-snap-x",
        "height": 152,
        "notch": "tr"
      },
      {
        "title": "Voucher Pass Card",
        "type": "pass-overlap",
        "variant": "tilted",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 162,
        "notch": "br"
      },
      {
        "title": "FAQ Accordion",
        "type": "rows-list",
        "variant": "faq",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 140,
        "notch": "none"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Contrast therapy crafted for deep rest.",
      "lead": "Cedar saunas, cold plunge basins, and quiet herbal steam rooms.",
      "cta": "Book Circuit",
      "nav": [
        "Circuit",
        "Treatments",
        "Suites",
        "Vouchers"
      ],
      "stats": [
        [
          "88°C",
          "Dry Sauna"
        ],
        [
          "6°C",
          "Cold Plunge"
        ]
      ],
      "metrics": [
        [
          "90 min",
          "Full Pass"
        ],
        [
          "10",
          "Quiet Suites"
        ],
        [
          "100%",
          "Filtered Salt"
        ],
        [
          "24h",
          "Re-book Flex"
        ]
      ],
      "items": [
        "Thermal Loop",
        "Cedar Steam",
        "Sound Bath",
        "Private Suite"
      ],
      "tabs": [
        "Thermal Loop",
        "Cedar Steam",
        "Sound Bath",
        "Private Suite"
      ],
      "table": [
        [
          "Thermal Loop",
          "88°C · Dry Sauna",
          "Included"
        ],
        [
          "Cedar Steam",
          "10 · Quiet Suites",
          "$85"
        ],
        [
          "Sound Bath",
          "100% · Filtered Salt",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Thermal Loop",
          "Step 01"
        ],
        [
          "Cedar Steam",
          "Step 02"
        ],
        [
          "Sound Bath",
          "Step 03"
        ],
        [
          "Private Suite",
          "Step 04"
        ]
      ],
      "logos": [
        "Eleiko",
        "Rogue",
        "Concept2",
        "Whoop",
        "Polar",
        "Nike"
      ],
      "swatches": [
        "#111114",
        "#2E2E35",
        "#6B6B73",
        "#CFCBC2",
        "#F6F5F2"
      ],
      "address": "410 NW 11th Ave, Portland",
      "quote": "Walked out feeling like my nervous system reset.",
      "plan": "Thermal Pass · $85",
      "faq": [
        [
          "Do I need prior experience to start?",
          "No — every cohort opens with a movement screen and scaled progression tiers."
        ],
        [
          "How big are coached groups?",
          "Small-room caps keep cues sharp, form safe, and every session moving on time."
        ],
        [
          "Can I pause my membership while traveling?",
          "Yes — freeze or adjust your billing cycle directly from your member link anytime."
        ]
      ],
      "story": {
        "tag": "Coaching Ethos",
        "heading": "Consistent programming beats noise.",
        "body": "Luxury Spa Thermal keeps every session structured, tracked, and unhurried so progress compounds week after week without burnout."
      },
      "swatchNames": [
        "Iron",
        "Slate",
        "Chalk Mid",
        "Sand",
        "Alabaster"
      ],
      "itemMeta": [
        {
          "name": "Thermal Loop",
          "sub": "88°C · Dry Sauna",
          "tag": "01 / Fitness"
        },
        {
          "name": "Cedar Steam",
          "sub": "6°C · Cold Plunge",
          "tag": "02 / Fitness"
        },
        {
          "name": "Sound Bath",
          "sub": "88°C · Dry Sauna",
          "tag": "03 / Fitness"
        },
        {
          "name": "Private Suite",
          "sub": "6°C · Cold Plunge",
          "tag": "04 / Fitness"
        }
      ]
    },
    "art": "motion"
  },
  {
    "id": 17,
    "cat": "Fitness & Wellness",
    "arch": "D",
    "name": "Yoga Retreat Split",
    "slug": "yoga-retreat-split",
    "tone": "light",
    "rShell": 26,
    "rCard": 20,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Retreat date & room availability toggle",
    "sections": [
      "Window Header",
      "Serene Split Hero",
      "Dark Schedule Band",
      "50/50 Villa & Shala",
      "Daily Flow Bento",
      "Teacher Quotes",
      "Reserve Card",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Window Header",
        "type": "nav-pill",
        "variant": "masthead",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Serene Split Hero",
        "type": "hero-arch",
        "variant": "D",
        "cols": "split + dark band",
        "mobileCols": "1fr",
        "height": 294,
        "notch": "tr + bl"
      },
      {
        "title": "Dark Schedule Band",
        "type": "timeline-steps",
        "variant": "steps",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "1fr",
        "height": 132,
        "notch": "none"
      },
      {
        "title": "50/50 Villa & Shala",
        "type": "split-50",
        "variant": "even",
        "cols": "1fr 1fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "none"
      },
      {
        "title": "Daily Flow Bento",
        "type": "bento-2x2",
        "variant": "lead-left",
        "cols": "1.15fr 0.85fr",
        "mobileCols": "1fr",
        "height": 174,
        "notch": "br"
      },
      {
        "title": "Teacher Quotes",
        "type": "quote-bento",
        "variant": "lead",
        "cols": "1.35fr 0.65fr",
        "mobileCols": "1fr",
        "height": 134,
        "notch": "bl"
      },
      {
        "title": "Reserve Card",
        "type": "pass-overlap",
        "variant": "tilted",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 162,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Unplug for seven days of quiet practice.",
      "lead": "Morning breathwork, plant-forward meals, and sea-facing shalas.",
      "cta": "Reserve Spot",
      "nav": [
        "Schedule",
        "Villas",
        "Teachers",
        "Reserve"
      ],
      "stats": [
        [
          "16",
          "Guests Max"
        ],
        [
          "7 days",
          "Full Retreat"
        ]
      ],
      "metrics": [
        [
          "2× daily",
          "Asana Lab"
        ],
        [
          "3",
          "Chef Meals"
        ],
        [
          "300 m",
          "To Shore"
        ],
        [
          "Airport",
          "Transfers"
        ]
      ],
      "items": [
        "Ocean Villa",
        "Garden Suite",
        "Open Shala",
        "Guided Rest"
      ],
      "tabs": [
        "Ocean Villa",
        "Garden Suite",
        "Open Shala",
        "Guided Rest"
      ],
      "table": [
        [
          "Ocean Villa",
          "16 · Guests Max",
          "Included"
        ],
        [
          "Garden Suite",
          "3 · Chef Meals",
          "$1,650"
        ],
        [
          "Open Shala",
          "300 m · To Shore",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Ocean Villa",
          "Step 01"
        ],
        [
          "Garden Suite",
          "Step 02"
        ],
        [
          "Open Shala",
          "Step 03"
        ],
        [
          "Guided Rest",
          "Step 04"
        ]
      ],
      "logos": [
        "Eleiko",
        "Rogue",
        "Concept2",
        "Whoop",
        "Polar",
        "Nike"
      ],
      "swatches": [
        "#111114",
        "#2E2E35",
        "#6B6B73",
        "#CFCBC2",
        "#F6F5F2"
      ],
      "address": "Uluwatu Cliff Rd, Bali",
      "quote": "Came tired and left with routines that stuck at home.",
      "plan": "Retreat · $1,650",
      "faq": [
        [
          "Do I need prior experience to start?",
          "No — every cohort opens with a movement screen and scaled progression tiers."
        ],
        [
          "How big are coached groups?",
          "Small-room caps keep cues sharp, form safe, and every session moving on time."
        ],
        [
          "Can I pause my membership while traveling?",
          "Yes — freeze or adjust your billing cycle directly from your member link anytime."
        ]
      ],
      "story": {
        "tag": "Coaching Ethos",
        "heading": "Consistent programming beats noise.",
        "body": "Yoga Retreat Split keeps every session structured, tracked, and unhurried so progress compounds week after week without burnout."
      },
      "swatchNames": [
        "Iron",
        "Slate",
        "Chalk Mid",
        "Sand",
        "Alabaster"
      ],
      "itemMeta": [
        {
          "name": "Ocean Villa",
          "sub": "16 · Guests Max",
          "tag": "01 / Fitness"
        },
        {
          "name": "Garden Suite",
          "sub": "7 days · Full Retreat",
          "tag": "02 / Fitness"
        },
        {
          "name": "Open Shala",
          "sub": "16 · Guests Max",
          "tag": "03 / Fitness"
        },
        {
          "name": "Guided Rest",
          "sub": "7 days · Full Retreat",
          "tag": "04 / Fitness"
        }
      ]
    },
    "art": "motion"
  },
  {
    "id": 18,
    "cat": "Fitness & Wellness",
    "arch": "B",
    "name": "Recovery & Cold Plunge",
    "slug": "recovery-cold-plunge",
    "tone": "dark",
    "rShell": 24,
    "rCard": 18,
    "rNotch": 18,
    "gap": 14,
    "cols": 12,
    "widget": "Temp/time protocol twin chips",
    "sections": [
      "Pill Nav",
      "Twin-Chip Plunge Hero",
      "3-Up Modalities",
      "Protocol Matrix",
      "Timer Preview",
      "Membership Cards",
      "Safety FAQ",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Pill Nav",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Twin-Chip Plunge Hero",
        "type": "hero-arch",
        "variant": "B",
        "cols": "12-col stack",
        "mobileCols": "1fr",
        "height": 302,
        "notch": "bl + br"
      },
      {
        "title": "3-Up Modalities",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "Protocol Matrix",
        "type": "table-matrix",
        "variant": "spec",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 158,
        "notch": "none"
      },
      {
        "title": "Timer Preview",
        "type": "widget-builder",
        "variant": "timer",
        "cols": "1.15fr 0.85fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Membership Cards",
        "type": "pricing-trio",
        "variant": "trio",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 172,
        "notch": "tl"
      },
      {
        "title": "Safety FAQ",
        "type": "rows-list",
        "variant": "faq",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 140,
        "notch": "none"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Deliberate cold, sauna, and rapid recovery.",
      "lead": "Structured contrast protocols guided by temperature and timer.",
      "cta": "Join Club",
      "nav": [
        "Cold Plunge",
        "Sauna",
        "Protocol",
        "FAQ"
      ],
      "stats": [
        [
          "4°C",
          "Ice Basin"
        ],
        [
          "92°C",
          "Infrared"
        ]
      ],
      "metrics": [
        [
          "3 min",
          "Target Dip"
        ],
        [
          "15 min",
          "Heat Round"
        ],
        [
          "NormaTec",
          "Compression"
        ],
        [
          "06–22",
          "Daily Hours"
        ]
      ],
      "items": [
        "Contrast Lab",
        "Ice Basin",
        "Red Light Bed",
        "Breath Coach"
      ],
      "tabs": [
        "Contrast Lab",
        "Ice Basin",
        "Red Light Bed",
        "Breath Coach"
      ],
      "table": [
        [
          "Contrast Lab",
          "4°C · Ice Basin",
          "Included"
        ],
        [
          "Ice Basin",
          "15 min · Heat Round",
          "$119/mo"
        ],
        [
          "Red Light Bed",
          "NormaTec · Compression",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Contrast Lab",
          "Step 01"
        ],
        [
          "Ice Basin",
          "Step 02"
        ],
        [
          "Red Light Bed",
          "Step 03"
        ],
        [
          "Breath Coach",
          "Step 04"
        ]
      ],
      "logos": [
        "Eleiko",
        "Rogue",
        "Concept2",
        "Whoop",
        "Polar",
        "Nike"
      ],
      "swatches": [
        "#111114",
        "#2E2E35",
        "#6B6B73",
        "#CFCBC2",
        "#F6F5F2"
      ],
      "address": "285 NW 2nd Ave, Miami",
      "quote": "Post-long-run soreness dropped dramatically.",
      "plan": "Recovery · $119/mo",
      "faq": [
        [
          "Do I need prior experience to start?",
          "No — every cohort opens with a movement screen and scaled progression tiers."
        ],
        [
          "How big are coached groups?",
          "Small-room caps keep cues sharp, form safe, and every session moving on time."
        ],
        [
          "Can I pause my membership while traveling?",
          "Yes — freeze or adjust your billing cycle directly from your member link anytime."
        ]
      ],
      "story": {
        "tag": "Coaching Ethos",
        "heading": "Consistent programming beats noise.",
        "body": "Recovery & Cold Plunge keeps every session structured, tracked, and unhurried so progress compounds week after week without burnout."
      },
      "swatchNames": [
        "Iron",
        "Slate",
        "Chalk Mid",
        "Sand",
        "Alabaster"
      ],
      "itemMeta": [
        {
          "name": "Contrast Lab",
          "sub": "4°C · Ice Basin",
          "tag": "01 / Fitness"
        },
        {
          "name": "Ice Basin",
          "sub": "92°C · Infrared",
          "tag": "02 / Fitness"
        },
        {
          "name": "Red Light Bed",
          "sub": "4°C · Ice Basin",
          "tag": "03 / Fitness"
        },
        {
          "name": "Breath Coach",
          "sub": "92°C · Infrared",
          "tag": "04 / Fitness"
        }
      ]
    },
    "art": "motion"
  },
  {
    "id": 19,
    "cat": "Architecture & Real Estate",
    "arch": "K",
    "name": "Architecture Monograph",
    "slug": "architecture-monograph",
    "tone": "light",
    "rShell": 24,
    "rCard": 18,
    "rNotch": 18,
    "gap": 14,
    "cols": 12,
    "widget": "Area-to-fee timeline estimator",
    "sections": [
      "Clean Pill Nav",
      "Asymmetric Plan Hero",
      "Survey Spec Row",
      "3 Tall Case Studies",
      "Material Palette Strip",
      "Team Grid",
      "Press Mentions",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Clean Pill Nav",
        "type": "nav-pill",
        "variant": "minimal",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Asymmetric Plan Hero",
        "type": "hero-arch",
        "variant": "K",
        "cols": "2-row + 3 tall",
        "mobileCols": "1fr",
        "height": 296,
        "notch": "br"
      },
      {
        "title": "Survey Spec Row",
        "type": "table-matrix",
        "variant": "spec",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 158,
        "notch": "none"
      },
      {
        "title": "3 Tall Case Studies",
        "type": "grid-staggered-3",
        "variant": "monograph",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 162,
        "notch": "tr"
      },
      {
        "title": "Material Palette Strip",
        "type": "swatch-strip",
        "variant": "five",
        "cols": "repeat(5, 1fr)",
        "mobileCols": "repeat(3, 1fr)",
        "height": 112,
        "notch": "none"
      },
      {
        "title": "Team Grid",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "Press Mentions",
        "type": "logo-strip",
        "variant": "mono",
        "cols": "repeat(6, 1fr)",
        "mobileCols": "repeat(3, 1fr)",
        "height": 78,
        "notch": "none"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Quiet structures shaped by daylight.",
      "lead": "Residential, cultural, and civic architecture from site study to build.",
      "cta": "View Monograph",
      "nav": [
        "Projects",
        "Studio",
        "Materials",
        "Contact"
      ],
      "stats": [
        [
          "42",
          "Built Works"
        ],
        [
          "18 yrs",
          "Practice"
        ]
      ],
      "metrics": [
        [
          "14k m²",
          "Active Area"
        ],
        [
          "9",
          "Awards"
        ],
        [
          "LEED",
          "Passive First"
        ],
        [
          "3",
          "Partner Leads"
        ]
      ],
      "items": [
        "Courtyard House",
        "Timber Pavilion",
        "Stone Library",
        "Urban Loft"
      ],
      "tabs": [
        "Courtyard House",
        "Timber Pavilion",
        "Stone Library",
        "Urban Loft"
      ],
      "table": [
        [
          "Courtyard House",
          "42 · Built Works",
          "Included"
        ],
        [
          "Timber Pavilion",
          "9 · Awards",
          "Custom"
        ],
        [
          "Stone Library",
          "LEED · Passive First",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Courtyard House",
          "Step 01"
        ],
        [
          "Timber Pavilion",
          "Step 02"
        ],
        [
          "Stone Library",
          "Step 03"
        ],
        [
          "Urban Loft",
          "Step 04"
        ]
      ],
      "logos": [
        "ArchDaily",
        "Dezeen",
        "AD",
        "Dwell",
        "Rethinking",
        "RIBA"
      ],
      "swatches": [
        "#262421",
        "#6D655C",
        "#A89F94",
        "#D8D2C8",
        "#F3EFE8"
      ],
      "address": "17 Redchurch St, London",
      "quote": "They listened for a month before drawing one line.",
      "plan": "Feasibility · Custom",
      "faq": [
        [
          "How are project timelines structured?",
          "Clear milestones move from site study and schematic massing through permit and build."
        ],
        [
          "Can we schedule a private walkthrough?",
          "Yes — weekday and weekend appointments include full CAD floorplan dossiers."
        ],
        [
          "Are material samples provided upfront?",
          "Every brief receives a curated physical palette board before finalizing drawings."
        ]
      ],
      "story": {
        "tag": "Studio Notes",
        "heading": "Spaces shaped by natural light.",
        "body": "Architecture Monograph balances structural clarity with tactile stone, wood, and generous daylighting calibrated to the surrounding site."
      },
      "swatchNames": [
        "Basalt",
        "Timber",
        "Travertine",
        "Limestone",
        "Plaster"
      ],
      "itemMeta": [
        {
          "name": "Courtyard House",
          "sub": "42 · Built Works",
          "tag": "01 / Architecture"
        },
        {
          "name": "Timber Pavilion",
          "sub": "18 yrs · Practice",
          "tag": "02 / Architecture"
        },
        {
          "name": "Stone Library",
          "sub": "42 · Built Works",
          "tag": "03 / Architecture"
        },
        {
          "name": "Urban Loft",
          "sub": "18 yrs · Practice",
          "tag": "04 / Architecture"
        }
      ]
    },
    "art": "plan"
  },
  {
    "id": 20,
    "cat": "Architecture & Real Estate",
    "arch": "D",
    "name": "Residential Tower Split",
    "slug": "residential-tower-split",
    "tone": "light",
    "rShell": 26,
    "rCard": 20,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Floor-plan tier + EMI calculator",
    "sections": [
      "Window Pill Nav",
      "Tower Cutout Hero",
      "Dark Amenity Band",
      "50/50 Floorplan Cards",
      "Location Map Card",
      "Virtual Tour Strip",
      "Inquiry Pass",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Window Pill Nav",
        "type": "nav-pill",
        "variant": "masthead",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Tower Cutout Hero",
        "type": "hero-arch",
        "variant": "D",
        "cols": "split + dark band",
        "mobileCols": "1fr",
        "height": 294,
        "notch": "tr + bl"
      },
      {
        "title": "Dark Amenity Band",
        "type": "dark-band",
        "variant": "invert",
        "cols": "1.4fr 0.6fr",
        "mobileCols": "1fr",
        "height": 96,
        "notch": "none"
      },
      {
        "title": "50/50 Floorplan Cards",
        "type": "pricing-trio",
        "variant": "trio",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 172,
        "notch": "tl"
      },
      {
        "title": "Location Map Card",
        "type": "map-card",
        "variant": "pin",
        "cols": "1.25fr 0.75fr",
        "mobileCols": "1fr",
        "height": 158,
        "notch": "br"
      },
      {
        "title": "Virtual Tour Strip",
        "type": "filmstrip-h",
        "variant": "strip",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "scroll-snap-x",
        "height": 152,
        "notch": "tr"
      },
      {
        "title": "Inquiry Pass",
        "type": "pass-overlap",
        "variant": "tilted",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 162,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Skyline residences framed in travertine.",
      "lead": "Two- and three-bedroom layouts with cross ventilation and terraces.",
      "cta": "Schedule Tour",
      "nav": [
        "Floorplans",
        "Amenities",
        "Location",
        "Inquire"
      ],
      "stats": [
        [
          "38 fl",
          "Tower Height"
        ],
        [
          "2,400 ft²",
          "Penthouse"
        ]
      ],
      "metrics": [
        [
          "148",
          "Residences"
        ],
        [
          "28 m",
          "Lap Pool"
        ],
        [
          "Q4 2027",
          "Handover"
        ],
        [
          "EV",
          "Every Bay"
        ]
      ],
      "items": [
        "2-Bed Corner",
        "3-Bed Terrace",
        "Sky Duplex",
        "Garden Suite"
      ],
      "tabs": [
        "2-Bed Corner",
        "3-Bed Terrace",
        "Sky Duplex",
        "Garden Suite"
      ],
      "table": [
        [
          "2-Bed Corner",
          "38 fl · Tower Height",
          "Included"
        ],
        [
          "3-Bed Terrace",
          "28 m · Lap Pool",
          "From $690k"
        ],
        [
          "Sky Duplex",
          "Q4 2027 · Handover",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "2-Bed Corner",
          "Step 01"
        ],
        [
          "3-Bed Terrace",
          "Step 02"
        ],
        [
          "Sky Duplex",
          "Step 03"
        ],
        [
          "Garden Suite",
          "Step 04"
        ]
      ],
      "logos": [
        "ArchDaily",
        "Dezeen",
        "AD",
        "Dwell",
        "Rethinking",
        "RIBA"
      ],
      "swatches": [
        "#262421",
        "#6D655C",
        "#A89F94",
        "#D8D2C8",
        "#F3EFE8"
      ],
      "address": "88 Harbour Rd, Vancouver",
      "quote": "Floor-to-ceiling glazing without afternoon glare.",
      "plan": "From $690k",
      "faq": [
        [
          "How are project timelines structured?",
          "Clear milestones move from site study and schematic massing through permit and build."
        ],
        [
          "Can we schedule a private walkthrough?",
          "Yes — weekday and weekend appointments include full CAD floorplan dossiers."
        ],
        [
          "Are material samples provided upfront?",
          "Every brief receives a curated physical palette board before finalizing drawings."
        ]
      ],
      "story": {
        "tag": "Studio Notes",
        "heading": "Spaces shaped by natural light.",
        "body": "Residential Tower Split balances structural clarity with tactile stone, wood, and generous daylighting calibrated to the surrounding site."
      },
      "swatchNames": [
        "Basalt",
        "Timber",
        "Travertine",
        "Limestone",
        "Plaster"
      ],
      "itemMeta": [
        {
          "name": "2-Bed Corner",
          "sub": "38 fl · Tower Height",
          "tag": "01 / Architecture"
        },
        {
          "name": "3-Bed Terrace",
          "sub": "2,400 ft² · Penthouse",
          "tag": "02 / Architecture"
        },
        {
          "name": "Sky Duplex",
          "sub": "38 fl · Tower Height",
          "tag": "03 / Architecture"
        },
        {
          "name": "Garden Suite",
          "sub": "2,400 ft² · Penthouse",
          "tag": "04 / Architecture"
        }
      ]
    },
    "art": "plan"
  },
  {
    "id": 21,
    "cat": "Architecture & Real Estate",
    "arch": "K",
    "name": "Interior Design Atelier",
    "slug": "interior-design-atelier",
    "tone": "light",
    "rShell": 26,
    "rCard": 18,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Room-scope swatch & budget picker",
    "sections": [
      "Pill Nav",
      "Material Board Hero",
      "3-Square Swatches",
      "Staggered Rooms",
      "Process Steps",
      "Client Voice",
      "Consult Drawer",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Pill Nav",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Material Board Hero",
        "type": "hero-arch",
        "variant": "K",
        "cols": "2-row + 3 tall",
        "mobileCols": "1fr",
        "height": 296,
        "notch": "br"
      },
      {
        "title": "3-Square Swatches",
        "type": "swatch-strip",
        "variant": "trio",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 112,
        "notch": "none"
      },
      {
        "title": "Staggered Rooms",
        "type": "grid-4",
        "variant": "staggered",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "repeat(2, 1fr)",
        "height": 146,
        "notch": "tr"
      },
      {
        "title": "Process Steps",
        "type": "timeline-steps",
        "variant": "steps",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "1fr",
        "height": 132,
        "notch": "none"
      },
      {
        "title": "Client Voice",
        "type": "quote-bento",
        "variant": "lead",
        "cols": "1.35fr 0.65fr",
        "mobileCols": "1fr",
        "height": 134,
        "notch": "bl"
      },
      {
        "title": "Consult Drawer",
        "type": "drawer-cta",
        "variant": "form",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Interiors built from honest raw materials.",
      "lead": "Lime plaster, white oak, and brass selected to age gracefully.",
      "cta": "Book Consult",
      "nav": [
        "Rooms",
        "Swatches",
        "Process",
        "Voice"
      ],
      "stats": [
        [
          "12 wks",
          "Full Scope"
        ],
        [
          "35+",
          "Maker Mills"
        ]
      ],
      "metrics": [
        [
          "3",
          "Design Rounds"
        ],
        [
          "Trade",
          "Pricing"
        ],
        [
          "Turnkey",
          "Styling"
        ],
        [
          "Fixed",
          "Fee Tiers"
        ]
      ],
      "items": [
        "Living Atelier",
        "Kitchen Mill",
        "Bath Stone",
        "Bespoke Rugs"
      ],
      "tabs": [
        "Living Atelier",
        "Kitchen Mill",
        "Bath Stone",
        "Bespoke Rugs"
      ],
      "table": [
        [
          "Living Atelier",
          "12 wks · Full Scope",
          "Included"
        ],
        [
          "Kitchen Mill",
          "Trade · Pricing",
          "$4.5k"
        ],
        [
          "Bath Stone",
          "Turnkey · Styling",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Living Atelier",
          "Step 01"
        ],
        [
          "Kitchen Mill",
          "Step 02"
        ],
        [
          "Bath Stone",
          "Step 03"
        ],
        [
          "Bespoke Rugs",
          "Step 04"
        ]
      ],
      "logos": [
        "ArchDaily",
        "Dezeen",
        "AD",
        "Dwell",
        "Rethinking",
        "RIBA"
      ],
      "swatches": [
        "#262421",
        "#6D655C",
        "#A89F94",
        "#D8D2C8",
        "#F3EFE8"
      ],
      "address": "64 Crosby St, New York",
      "quote": "Every room flows together without feeling staged.",
      "plan": "Room Scope · $4.5k",
      "faq": [
        [
          "How are project timelines structured?",
          "Clear milestones move from site study and schematic massing through permit and build."
        ],
        [
          "Can we schedule a private walkthrough?",
          "Yes — weekday and weekend appointments include full CAD floorplan dossiers."
        ],
        [
          "Are material samples provided upfront?",
          "Every brief receives a curated physical palette board before finalizing drawings."
        ]
      ],
      "story": {
        "tag": "Studio Notes",
        "heading": "Spaces shaped by natural light.",
        "body": "Interior Design Atelier balances structural clarity with tactile stone, wood, and generous daylighting calibrated to the surrounding site."
      },
      "swatchNames": [
        "Basalt",
        "Timber",
        "Travertine",
        "Limestone",
        "Plaster"
      ],
      "itemMeta": [
        {
          "name": "Living Atelier",
          "sub": "12 wks · Full Scope",
          "tag": "01 / Architecture"
        },
        {
          "name": "Kitchen Mill",
          "sub": "35+ · Maker Mills",
          "tag": "02 / Architecture"
        },
        {
          "name": "Bath Stone",
          "sub": "12 wks · Full Scope",
          "tag": "03 / Architecture"
        },
        {
          "name": "Bespoke Rugs",
          "sub": "35+ · Maker Mills",
          "tag": "04 / Architecture"
        }
      ]
    },
    "art": "plan"
  },
  {
    "id": 22,
    "cat": "Architecture & Real Estate",
    "arch": "A",
    "name": "Landscape Terrain Trio",
    "slug": "landscape-terrain-trio",
    "tone": "light",
    "rShell": 26,
    "rCard": 20,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Plot size & planting zone matrix",
    "sections": [
      "Header Bar",
      "3-Up Garden Hero",
      "Site Survey Bento",
      "Seasonal Planting",
      "Project Filmstrip",
      "Maintenance Plans",
      "FAQ",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Header Bar",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "3-Up Garden Hero",
        "type": "hero-arch",
        "variant": "A",
        "cols": "1fr 1.08fr",
        "mobileCols": "1fr",
        "height": 288,
        "notch": "br"
      },
      {
        "title": "Site Survey Bento",
        "type": "drawer-cta",
        "variant": "form",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Seasonal Planting",
        "type": "timeline-steps",
        "variant": "calendar",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "1fr",
        "height": 132,
        "notch": "none"
      },
      {
        "title": "Project Filmstrip",
        "type": "filmstrip-h",
        "variant": "strip",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "scroll-snap-x",
        "height": 152,
        "notch": "tr"
      },
      {
        "title": "Maintenance Plans",
        "type": "pricing-trio",
        "variant": "trio",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 172,
        "notch": "tl"
      },
      {
        "title": "FAQ",
        "type": "rows-list",
        "variant": "faq",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 140,
        "notch": "none"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Living landscapes built for every season.",
      "lead": "Native plantings, dry-stone walls, and rainwater irrigation grids.",
      "cta": "Book Site Walk",
      "nav": [
        "Gardens",
        "Planting",
        "Plans",
        "FAQ"
      ],
      "stats": [
        [
          "82%",
          "Native Flora"
        ],
        [
          "12 mo",
          "Bloom Cycle"
        ]
      ],
      "metrics": [
        [
          "60%",
          "Less Water"
        ],
        [
          "34",
          "Estates Built"
        ],
        [
          "Soil",
          "Lab Tested"
        ],
        [
          "Care",
          "Quarterly"
        ]
      ],
      "items": [
        "Meadow Plot",
        "Stone Courtyard",
        "Orchard Walk",
        "Pool Terrace"
      ],
      "tabs": [
        "Meadow Plot",
        "Stone Courtyard",
        "Orchard Walk",
        "Pool Terrace"
      ],
      "table": [
        [
          "Meadow Plot",
          "82% · Native Flora",
          "Included"
        ],
        [
          "Stone Courtyard",
          "34 · Estates Built",
          "$3.8k"
        ],
        [
          "Orchard Walk",
          "Soil · Lab Tested",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Meadow Plot",
          "Step 01"
        ],
        [
          "Stone Courtyard",
          "Step 02"
        ],
        [
          "Orchard Walk",
          "Step 03"
        ],
        [
          "Pool Terrace",
          "Step 04"
        ]
      ],
      "logos": [
        "ArchDaily",
        "Dezeen",
        "AD",
        "Dwell",
        "Rethinking",
        "RIBA"
      ],
      "swatches": [
        "#262421",
        "#6D655C",
        "#A89F94",
        "#D8D2C8",
        "#F3EFE8"
      ],
      "address": "415 San Ysidro, Montecito",
      "quote": "Three summers in and it needs half the water.",
      "plan": "Site Plan · $3.8k",
      "faq": [
        [
          "How are project timelines structured?",
          "Clear milestones move from site study and schematic massing through permit and build."
        ],
        [
          "Can we schedule a private walkthrough?",
          "Yes — weekday and weekend appointments include full CAD floorplan dossiers."
        ],
        [
          "Are material samples provided upfront?",
          "Every brief receives a curated physical palette board before finalizing drawings."
        ]
      ],
      "story": {
        "tag": "Studio Notes",
        "heading": "Spaces shaped by natural light.",
        "body": "Landscape Terrain Trio balances structural clarity with tactile stone, wood, and generous daylighting calibrated to the surrounding site."
      },
      "swatchNames": [
        "Basalt",
        "Timber",
        "Travertine",
        "Limestone",
        "Plaster"
      ],
      "itemMeta": [
        {
          "name": "Meadow Plot",
          "sub": "82% · Native Flora",
          "tag": "01 / Architecture"
        },
        {
          "name": "Stone Courtyard",
          "sub": "12 mo · Bloom Cycle",
          "tag": "02 / Architecture"
        },
        {
          "name": "Orchard Walk",
          "sub": "82% · Native Flora",
          "tag": "03 / Architecture"
        },
        {
          "name": "Pool Terrace",
          "sub": "12 mo · Bloom Cycle",
          "tag": "04 / Architecture"
        }
      ]
    },
    "art": "plan"
  },
  {
    "id": 23,
    "cat": "Architecture & Real Estate",
    "arch": "I",
    "name": "Luxury Villa Showcase",
    "slug": "luxury-villa-showcase",
    "tone": "light",
    "rShell": 28,
    "rCard": 20,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Private viewing date notch card",
    "sections": [
      "Mark-Notch Nav",
      "Framed Villa Hero",
      "Key Specs Bar",
      "Gallery Filmstrip",
      "Floor Plan Split",
      "Neighbourhood Grid",
      "Viewing Drawer",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Mark-Notch Nav",
        "type": "nav-pill",
        "variant": "mark",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "tl"
      },
      {
        "title": "Framed Villa Hero",
        "type": "hero-arch",
        "variant": "I",
        "cols": "single framed",
        "mobileCols": "1fr",
        "height": 304,
        "notch": "tl + br"
      },
      {
        "title": "Key Specs Bar",
        "type": "table-matrix",
        "variant": "spec",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 158,
        "notch": "none"
      },
      {
        "title": "Gallery Filmstrip",
        "type": "filmstrip-h",
        "variant": "strip",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "scroll-snap-x",
        "height": 152,
        "notch": "tr"
      },
      {
        "title": "Floor Plan Split",
        "type": "split-media",
        "variant": "flip",
        "cols": "0.9fr 1.1fr",
        "mobileCols": "1fr",
        "height": 152,
        "notch": "bl"
      },
      {
        "title": "Neighbourhood Grid",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "Viewing Drawer",
        "type": "drawer-cta",
        "variant": "form",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Private coastal villas framed for stillness.",
      "lead": "Direct ocean access, cantilevered decks, and turnkey concierge.",
      "cta": "Request Viewing",
      "nav": [
        "Residence",
        "Specs",
        "Area",
        "Viewing"
      ],
      "stats": [
        [
          "6,200 ft²",
          "Interior"
        ],
        [
          "4 beds",
          "All Ensuite"
        ]
      ],
      "metrics": [
        [
          "180°",
          "Sea Horizon"
        ],
        [
          "18 m",
          "Infinity Pool"
        ],
        [
          "Solar",
          "Microgrid"
        ],
        [
          "Private",
          "Gate"
        ]
      ],
      "items": [
        "Main Pavilion",
        "Guest Casita",
        "Chef Kitchen",
        "Wine Cellar"
      ],
      "tabs": [
        "Main Pavilion",
        "Guest Casita",
        "Chef Kitchen",
        "Wine Cellar"
      ],
      "table": [
        [
          "Main Pavilion",
          "6,200 ft² · Interior",
          "Included"
        ],
        [
          "Guest Casita",
          "18 m · Infinity Pool",
          "$4.2M"
        ],
        [
          "Chef Kitchen",
          "Solar · Microgrid",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Main Pavilion",
          "Step 01"
        ],
        [
          "Guest Casita",
          "Step 02"
        ],
        [
          "Chef Kitchen",
          "Step 03"
        ],
        [
          "Wine Cellar",
          "Step 04"
        ]
      ],
      "logos": [
        "ArchDaily",
        "Dezeen",
        "AD",
        "Dwell",
        "Rethinking",
        "RIBA"
      ],
      "swatches": [
        "#262421",
        "#6D655C",
        "#A89F94",
        "#D8D2C8",
        "#F3EFE8"
      ],
      "address": "29 Cliffside Dr, Big Sur",
      "quote": "The light shifts across every limestone wall by hour.",
      "plan": "Private · $4.2M",
      "faq": [
        [
          "How are project timelines structured?",
          "Clear milestones move from site study and schematic massing through permit and build."
        ],
        [
          "Can we schedule a private walkthrough?",
          "Yes — weekday and weekend appointments include full CAD floorplan dossiers."
        ],
        [
          "Are material samples provided upfront?",
          "Every brief receives a curated physical palette board before finalizing drawings."
        ]
      ],
      "story": {
        "tag": "Studio Notes",
        "heading": "Spaces shaped by natural light.",
        "body": "Luxury Villa Showcase balances structural clarity with tactile stone, wood, and generous daylighting calibrated to the surrounding site."
      },
      "swatchNames": [
        "Basalt",
        "Timber",
        "Travertine",
        "Limestone",
        "Plaster"
      ],
      "itemMeta": [
        {
          "name": "Main Pavilion",
          "sub": "6,200 ft² · Interior",
          "tag": "01 / Architecture"
        },
        {
          "name": "Guest Casita",
          "sub": "4 beds · All Ensuite",
          "tag": "02 / Architecture"
        },
        {
          "name": "Chef Kitchen",
          "sub": "6,200 ft² · Interior",
          "tag": "03 / Architecture"
        },
        {
          "name": "Wine Cellar",
          "sub": "4 beds · All Ensuite",
          "tag": "04 / Architecture"
        }
      ]
    },
    "art": "plan"
  },
  {
    "id": 24,
    "cat": "Architecture & Real Estate",
    "arch": "E",
    "name": "Coworking Desk Pass",
    "slug": "coworking-desk-pass",
    "tone": "light",
    "rShell": 26,
    "rCard": 18,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Tilted keycard day-pass selector",
    "sections": [
      "Pill Nav",
      "3-Tile Space Hero",
      "Dark Pass Overlap",
      "Desk/Cabin Matrix",
      "Amenity Icon Strip",
      "Location Split",
      "Plan Cards",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Pill Nav",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "3-Tile Space Hero",
        "type": "hero-arch",
        "variant": "E",
        "cols": "3-up + pass",
        "mobileCols": "1fr",
        "height": 290,
        "notch": "br"
      },
      {
        "title": "Dark Pass Overlap",
        "type": "pass-overlap",
        "variant": "tilted",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 162,
        "notch": "br"
      },
      {
        "title": "Desk/Cabin Matrix",
        "type": "table-matrix",
        "variant": "spec",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 158,
        "notch": "none"
      },
      {
        "title": "Amenity Icon Strip",
        "type": "swatch-strip",
        "variant": "five",
        "cols": "repeat(5, 1fr)",
        "mobileCols": "repeat(3, 1fr)",
        "height": 112,
        "notch": "none"
      },
      {
        "title": "Location Split",
        "type": "split-media",
        "variant": "flip",
        "cols": "0.9fr 1.1fr",
        "mobileCols": "1fr",
        "height": 152,
        "notch": "bl"
      },
      {
        "title": "Plan Cards",
        "type": "pricing-trio",
        "variant": "trio",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 172,
        "notch": "tl"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Quiet desks built for focused work.",
      "lead": "Day passes, acoustic phone booths, and sunlit meeting suites.",
      "cta": "Book Day Pass",
      "nav": [
        "Day Pass",
        "Cabins",
        "Amenities",
        "Plans"
      ],
      "stats": [
        [
          "1 Gbps",
          "Fiber Sym."
        ],
        [
          "24/7",
          "Keycard"
        ]
      ],
      "metrics": [
        [
          "180",
          "Open Desks"
        ],
        [
          "14",
          "Focus Pods"
        ],
        [
          "Roaster",
          "Filter Bar"
        ],
        [
          "2 blks",
          "To Transit"
        ]
      ],
      "items": [
        "Hot Desk",
        "Dedicated Desk",
        "Team Cabin",
        "Boardroom"
      ],
      "tabs": [
        "Hot Desk",
        "Dedicated Desk",
        "Team Cabin",
        "Boardroom"
      ],
      "table": [
        [
          "Hot Desk",
          "1 Gbps · Fiber Sym.",
          "Included"
        ],
        [
          "Dedicated Desk",
          "14 · Focus Pods",
          "$35/day"
        ],
        [
          "Team Cabin",
          "Roaster · Filter Bar",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Hot Desk",
          "Step 01"
        ],
        [
          "Dedicated Desk",
          "Step 02"
        ],
        [
          "Team Cabin",
          "Step 03"
        ],
        [
          "Boardroom",
          "Step 04"
        ]
      ],
      "logos": [
        "ArchDaily",
        "Dezeen",
        "AD",
        "Dwell",
        "Rethinking",
        "RIBA"
      ],
      "swatches": [
        "#262421",
        "#6D655C",
        "#A89F94",
        "#D8D2C8",
        "#F3EFE8"
      ],
      "address": "200 W Monroe St, Chicago",
      "quote": "Best acoustic privacy of any workspace in town.",
      "plan": "Pass · $35/day",
      "faq": [
        [
          "How are project timelines structured?",
          "Clear milestones move from site study and schematic massing through permit and build."
        ],
        [
          "Can we schedule a private walkthrough?",
          "Yes — weekday and weekend appointments include full CAD floorplan dossiers."
        ],
        [
          "Are material samples provided upfront?",
          "Every brief receives a curated physical palette board before finalizing drawings."
        ]
      ],
      "story": {
        "tag": "Studio Notes",
        "heading": "Spaces shaped by natural light.",
        "body": "Coworking Desk Pass balances structural clarity with tactile stone, wood, and generous daylighting calibrated to the surrounding site."
      },
      "swatchNames": [
        "Basalt",
        "Timber",
        "Travertine",
        "Limestone",
        "Plaster"
      ],
      "itemMeta": [
        {
          "name": "Hot Desk",
          "sub": "1 Gbps · Fiber Sym.",
          "tag": "01 / Architecture"
        },
        {
          "name": "Dedicated Desk",
          "sub": "24/7 · Keycard",
          "tag": "02 / Architecture"
        },
        {
          "name": "Team Cabin",
          "sub": "1 Gbps · Fiber Sym.",
          "tag": "03 / Architecture"
        },
        {
          "name": "Boardroom",
          "sub": "24/7 · Keycard",
          "tag": "04 / Architecture"
        }
      ]
    },
    "art": "plan"
  },
  {
    "id": 25,
    "cat": "Food & Hospitality",
    "arch": "E",
    "name": "Fine Dining Ticket",
    "slug": "fine-dining-ticket",
    "tone": "dark",
    "rShell": 26,
    "rCard": 18,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Tilted tasting reservation pass",
    "sections": [
      "Minimal Pill Nav",
      "3-Course Tile Hero",
      "Tilted Booking Pass",
      "Chef Notes Split",
      "Wine Pairing Bento",
      "Press Quotes",
      "Hours & Map",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Minimal Pill Nav",
        "type": "nav-pill",
        "variant": "minimal",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "3-Course Tile Hero",
        "type": "hero-arch",
        "variant": "E",
        "cols": "3-up + pass",
        "mobileCols": "1fr",
        "height": 290,
        "notch": "br"
      },
      {
        "title": "Tilted Booking Pass",
        "type": "pass-overlap",
        "variant": "tilted",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 162,
        "notch": "br"
      },
      {
        "title": "Chef Notes Split",
        "type": "split-media",
        "variant": "normal",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 152,
        "notch": "br"
      },
      {
        "title": "Wine Pairing Bento",
        "type": "bento-2x2",
        "variant": "lead-left",
        "cols": "1.15fr 0.85fr",
        "mobileCols": "1fr",
        "height": 176,
        "notch": "br"
      },
      {
        "title": "Press Quotes",
        "type": "quote-bento",
        "variant": "lead",
        "cols": "1.35fr 0.65fr",
        "mobileCols": "1fr",
        "height": 134,
        "notch": "bl"
      },
      {
        "title": "Hours & Map",
        "type": "map-card",
        "variant": "hours",
        "cols": "1.25fr 0.75fr",
        "mobileCols": "1fr",
        "height": 158,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Nine courses over live hearth fire.",
      "lead": "Seasonal coastal produce paired with low-intervention European wines.",
      "cta": "Book Table",
      "nav": [
        "Tasting",
        "Wine",
        "Chef Notes",
        "Hours"
      ],
      "stats": [
        [
          "28",
          "Seats Only"
        ],
        [
          "9 courses",
          "Chef Menu"
        ]
      ],
      "metrics": [
        [
          "140+",
          "Cellar Labels"
        ],
        [
          "18:00",
          "First Seating"
        ],
        [
          "Tue–Sun",
          "Open Evenings"
        ],
        [
          "2 hrs",
          "Pacing"
        ]
      ],
      "items": [
        "Crudo Course",
        "Hearth Turbot",
        "Aged Duck",
        "Smoked Honey"
      ],
      "tabs": [
        "Crudo Course",
        "Hearth Turbot",
        "Aged Duck",
        "Smoked Honey"
      ],
      "table": [
        [
          "Crudo Course",
          "28 · Seats Only",
          "Included"
        ],
        [
          "Hearth Turbot",
          "18:00 · First Seating",
          "$185"
        ],
        [
          "Aged Duck",
          "Tue–Sun · Open Evenings",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Crudo Course",
          "Step 01"
        ],
        [
          "Hearth Turbot",
          "Step 02"
        ],
        [
          "Aged Duck",
          "Step 03"
        ],
        [
          "Smoked Honey",
          "Step 04"
        ]
      ],
      "logos": [
        "Michelin",
        "Eater",
        "Bon Appétit",
        "50 Best",
        "Timeout",
        "Forbes"
      ],
      "swatches": [
        "#1B1714",
        "#54463C",
        "#8F7A6A",
        "#D3C5B7",
        "#F6F1EA"
      ],
      "address": "19 Courtyard Alley, SF",
      "quote": "Every plate felt restrained and deeply memorable.",
      "plan": "Tasting · $185",
      "faq": [
        [
          "Do you accommodate dietary notes?",
          "Yes — note allergies during booking and our kitchen prepares seasonal alternatives."
        ],
        [
          "How far ahead should we reserve?",
          "Tables open thirty days prior at noon; walk-in seats are held nightly when available."
        ],
        [
          "Are private gatherings supported?",
          "Dedicated tables and custom tasting menus are available for groups of eight or more."
        ]
      ],
      "story": {
        "tag": "Kitchen Journal",
        "heading": "Seasonal sourcing, unhurried service.",
        "body": "Fine Dining Ticket works directly with regional growers, mills, and cellars to keep every menu tight, fresh, and genuinely memorable."
      },
      "swatchNames": [
        "Charcoal",
        "Espresso",
        "Ochre",
        "Linen",
        "Cream"
      ],
      "itemMeta": [
        {
          "name": "Crudo Course",
          "sub": "28 · Seats Only",
          "tag": "01 / Food"
        },
        {
          "name": "Hearth Turbot",
          "sub": "9 courses · Chef Menu",
          "tag": "02 / Food"
        },
        {
          "name": "Aged Duck",
          "sub": "28 · Seats Only",
          "tag": "03 / Food"
        },
        {
          "name": "Smoked Honey",
          "sub": "9 courses · Chef Menu",
          "tag": "04 / Food"
        }
      ]
    },
    "art": "hearth"
  },
  {
    "id": 26,
    "cat": "Food & Hospitality",
    "arch": "A",
    "name": "Specialty Coffee 3-Up",
    "slug": "specialty-coffee-3up",
    "tone": "light",
    "rShell": 26,
    "rCard": 20,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Pour-over brew ratio calculator",
    "sections": [
      "Pill Nav",
      "3-Up Roast Hero",
      "Origin Spec Grid",
      "Brew Ratio Widget",
      "Subscription Cards",
      "Cafe Photos",
      "Wholesale CTA",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Pill Nav",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "3-Up Roast Hero",
        "type": "hero-arch",
        "variant": "A",
        "cols": "1fr 1.08fr",
        "mobileCols": "1fr",
        "height": 288,
        "notch": "br"
      },
      {
        "title": "Origin Spec Grid",
        "type": "table-matrix",
        "variant": "spec",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 158,
        "notch": "none"
      },
      {
        "title": "Brew Ratio Widget",
        "type": "widget-builder",
        "variant": "brew",
        "cols": "1.15fr 0.85fr",
        "mobileCols": "1fr",
        "height": 156,
        "notch": "br"
      },
      {
        "title": "Subscription Cards",
        "type": "pricing-trio",
        "variant": "trio",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 172,
        "notch": "tl"
      },
      {
        "title": "Cafe Photos",
        "type": "filmstrip-h",
        "variant": "strip",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "scroll-snap-x",
        "height": 152,
        "notch": "tr"
      },
      {
        "title": "Wholesale CTA",
        "type": "cta-portal",
        "variant": "inverted",
        "cols": "1.4fr 0.6fr",
        "mobileCols": "1fr",
        "height": 132,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Single-origin lots roasted every Tuesday.",
      "lead": "Direct-trade coffees dialed for clarity on pour-over and espresso.",
      "cta": "Shop Beans",
      "nav": [
        "Roasts",
        "Brew Guide",
        "Subs",
        "Wholesale"
      ],
      "stats": [
        [
          "210°C",
          "Drop Temp"
        ],
        [
          "24h",
          "Roast-to-Ship"
        ]
      ],
      "metrics": [
        [
          "1:16",
          "V60 Ratio"
        ],
        [
          "88+",
          "Cup Score"
        ],
        [
          "12",
          "Farm Partners"
        ],
        [
          "250 g",
          "Valve Bag"
        ]
      ],
      "items": [
        "Washed Kenya",
        "Natural Ethiopia",
        "Honey Peru",
        "House Espresso"
      ],
      "tabs": [
        "Washed Kenya",
        "Natural Ethiopia",
        "Honey Peru",
        "House Espresso"
      ],
      "table": [
        [
          "Washed Kenya",
          "210°C · Drop Temp",
          "Included"
        ],
        [
          "Natural Ethiopia",
          "88+ · Cup Score",
          "$22/2 wks"
        ],
        [
          "Honey Peru",
          "12 · Farm Partners",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Washed Kenya",
          "Step 01"
        ],
        [
          "Natural Ethiopia",
          "Step 02"
        ],
        [
          "Honey Peru",
          "Step 03"
        ],
        [
          "House Espresso",
          "Step 04"
        ]
      ],
      "logos": [
        "Michelin",
        "Eater",
        "Bon Appétit",
        "50 Best",
        "Timeout",
        "Forbes"
      ],
      "swatches": [
        "#1B1714",
        "#54463C",
        "#8F7A6A",
        "#D3C5B7",
        "#F6F1EA"
      ],
      "address": "75 Valencia St, San Francisco",
      "quote": "Sweet bergamot finish without a hint of bitterness.",
      "plan": "Sub · $22/2 wks",
      "faq": [
        [
          "Do you accommodate dietary notes?",
          "Yes — note allergies during booking and our kitchen prepares seasonal alternatives."
        ],
        [
          "How far ahead should we reserve?",
          "Tables open thirty days prior at noon; walk-in seats are held nightly when available."
        ],
        [
          "Are private gatherings supported?",
          "Dedicated tables and custom tasting menus are available for groups of eight or more."
        ]
      ],
      "story": {
        "tag": "Kitchen Journal",
        "heading": "Seasonal sourcing, unhurried service.",
        "body": "Specialty Coffee 3-Up works directly with regional growers, mills, and cellars to keep every menu tight, fresh, and genuinely memorable."
      },
      "swatchNames": [
        "Charcoal",
        "Espresso",
        "Ochre",
        "Linen",
        "Cream"
      ],
      "itemMeta": [
        {
          "name": "Washed Kenya",
          "sub": "210°C · Drop Temp",
          "tag": "01 / Food"
        },
        {
          "name": "Natural Ethiopia",
          "sub": "24h · Roast-to-Ship",
          "tag": "02 / Food"
        },
        {
          "name": "Honey Peru",
          "sub": "210°C · Drop Temp",
          "tag": "03 / Food"
        },
        {
          "name": "House Espresso",
          "sub": "24h · Roast-to-Ship",
          "tag": "04 / Food"
        }
      ]
    },
    "art": "hearth"
  },
  {
    "id": 27,
    "cat": "Food & Hospitality",
    "arch": "A",
    "name": "Artisan Bakery Window",
    "slug": "artisan-bakery-window",
    "tone": "light",
    "rShell": 28,
    "rCard": 20,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Daily bake drop timer + box builder",
    "sections": [
      "Pill Bar",
      "3-Up Loaf Hero",
      "Bake Drop Schedule",
      "Flour & Craft Bento",
      "Box Builder Card",
      "Shop Filmstrip",
      "FAQ",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Pill Bar",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "3-Up Loaf Hero",
        "type": "hero-arch",
        "variant": "A",
        "cols": "1fr 1.08fr",
        "mobileCols": "1fr",
        "height": 288,
        "notch": "br"
      },
      {
        "title": "Bake Drop Schedule",
        "type": "timeline-steps",
        "variant": "calendar",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "1fr",
        "height": 132,
        "notch": "none"
      },
      {
        "title": "Flour & Craft Bento",
        "type": "bento-2x2",
        "variant": "lead-left",
        "cols": "1.15fr 0.85fr",
        "mobileCols": "1fr",
        "height": 174,
        "notch": "br"
      },
      {
        "title": "Box Builder Card",
        "type": "widget-builder",
        "variant": "bundle",
        "cols": "1.15fr 0.85fr",
        "mobileCols": "1fr",
        "height": 152,
        "notch": "br"
      },
      {
        "title": "Shop Filmstrip",
        "type": "filmstrip-h",
        "variant": "strip",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "scroll-snap-x",
        "height": 152,
        "notch": "tr"
      },
      {
        "title": "FAQ",
        "type": "rows-list",
        "variant": "faq",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 140,
        "notch": "none"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Wild-fermented loaves pulled warm at seven.",
      "lead": "Stone-milled heritage grains shaped by hand every morning.",
      "cta": "Order Loaf Box",
      "nav": [
        "Menu",
        "Bake Times",
        "Flour",
        "FAQ"
      ],
      "stats": [
        [
          "36 hrs",
          "Cold Proof"
        ],
        [
          "07:00",
          "First Bake"
        ]
      ],
      "metrics": [
        [
          "100%",
          "Stone Milled"
        ],
        [
          "6",
          "Daily Loaves"
        ],
        [
          "Natural",
          "Levain"
        ],
        [
          "Zero",
          "Improvers"
        ]
      ],
      "items": [
        "Country Miche",
        "Seeded Rye",
        "Cardamom Bun",
        "Olive Focaccia"
      ],
      "tabs": [
        "Country Miche",
        "Seeded Rye",
        "Cardamom Bun",
        "Olive Focaccia"
      ],
      "table": [
        [
          "Country Miche",
          "36 hrs · Cold Proof",
          "Included"
        ],
        [
          "Seeded Rye",
          "6 · Daily Loaves",
          "$34"
        ],
        [
          "Cardamom Bun",
          "Natural · Levain",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Country Miche",
          "Step 01"
        ],
        [
          "Seeded Rye",
          "Step 02"
        ],
        [
          "Cardamom Bun",
          "Step 03"
        ],
        [
          "Olive Focaccia",
          "Step 04"
        ]
      ],
      "logos": [
        "Michelin",
        "Eater",
        "Bon Appétit",
        "50 Best",
        "Timeout",
        "Forbes"
      ],
      "swatches": [
        "#1B1714",
        "#54463C",
        "#8F7A6A",
        "#D3C5B7",
        "#F6F1EA"
      ],
      "address": "44 Bedford Ave, Brooklyn",
      "quote": "Crust snaps cleanly and stays tender for three days.",
      "plan": "Weekend Box · $34",
      "faq": [
        [
          "Do you accommodate dietary notes?",
          "Yes — note allergies during booking and our kitchen prepares seasonal alternatives."
        ],
        [
          "How far ahead should we reserve?",
          "Tables open thirty days prior at noon; walk-in seats are held nightly when available."
        ],
        [
          "Are private gatherings supported?",
          "Dedicated tables and custom tasting menus are available for groups of eight or more."
        ]
      ],
      "story": {
        "tag": "Kitchen Journal",
        "heading": "Seasonal sourcing, unhurried service.",
        "body": "Artisan Bakery Window works directly with regional growers, mills, and cellars to keep every menu tight, fresh, and genuinely memorable."
      },
      "swatchNames": [
        "Charcoal",
        "Espresso",
        "Ochre",
        "Linen",
        "Cream"
      ],
      "itemMeta": [
        {
          "name": "Country Miche",
          "sub": "36 hrs · Cold Proof",
          "tag": "01 / Food"
        },
        {
          "name": "Seeded Rye",
          "sub": "07:00 · First Bake",
          "tag": "02 / Food"
        },
        {
          "name": "Cardamom Bun",
          "sub": "36 hrs · Cold Proof",
          "tag": "03 / Food"
        },
        {
          "name": "Olive Focaccia",
          "sub": "07:00 · First Bake",
          "tag": "04 / Food"
        }
      ]
    },
    "art": "hearth"
  },
  {
    "id": 28,
    "cat": "Food & Hospitality",
    "arch": "B",
    "name": "Boutique Hotel Keycard",
    "slug": "boutique-hotel-keycard",
    "tone": "light",
    "rShell": 26,
    "rCard": 20,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Twin nightly rate chips + suite peek",
    "sections": [
      "Header Bar",
      "Twin-Notch Suite Hero",
      "3-Up Room Strip",
      "Dining & Spa Split",
      "Local Guide Bento",
      "Guest Reviews",
      "Book Drawer",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Header Bar",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Twin-Notch Suite Hero",
        "type": "hero-arch",
        "variant": "B",
        "cols": "12-col stack",
        "mobileCols": "1fr",
        "height": 302,
        "notch": "bl + br"
      },
      {
        "title": "3-Up Room Strip",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "Dining & Spa Split",
        "type": "split-media",
        "variant": "flip",
        "cols": "0.9fr 1.1fr",
        "mobileCols": "1fr",
        "height": 152,
        "notch": "bl"
      },
      {
        "title": "Local Guide Bento",
        "type": "bento-2x2",
        "variant": "lead-left",
        "cols": "1.15fr 0.85fr",
        "mobileCols": "1fr",
        "height": 174,
        "notch": "br"
      },
      {
        "title": "Guest Reviews",
        "type": "quote-bento",
        "variant": "lead",
        "cols": "1.35fr 0.65fr",
        "mobileCols": "1fr",
        "height": 134,
        "notch": "bl"
      },
      {
        "title": "Book Drawer",
        "type": "drawer-cta",
        "variant": "form",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "A quiet twenty-two-room townhouse stay.",
      "lead": "Custom cedar joinery, record players, and courtyard breakfasts.",
      "cta": "Check Dates",
      "nav": [
        "Suites",
        "Dining",
        "Guide",
        "Reviews"
      ],
      "stats": [
        [
          "22",
          "Suites"
        ],
        [
          "14:00",
          "Late Checkout"
        ]
      ],
      "metrics": [
        [
          "4.9 ★",
          "Guest Score"
        ],
        [
          "Vinyl",
          "Every Room"
        ],
        [
          "Pool",
          "Rooftop"
        ],
        [
          "Bike",
          "Loan Fleet"
        ]
      ],
      "items": [
        "Courtyard King",
        "Balcony Suite",
        "Penthouse Loft",
        "Corner Twin"
      ],
      "tabs": [
        "Courtyard King",
        "Balcony Suite",
        "Penthouse Loft",
        "Corner Twin"
      ],
      "table": [
        [
          "Courtyard King",
          "22 · Suites",
          "Included"
        ],
        [
          "Balcony Suite",
          "Vinyl · Every Room",
          "From $310/night"
        ],
        [
          "Penthouse Loft",
          "Pool · Rooftop",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Courtyard King",
          "Step 01"
        ],
        [
          "Balcony Suite",
          "Step 02"
        ],
        [
          "Penthouse Loft",
          "Step 03"
        ],
        [
          "Corner Twin",
          "Step 04"
        ]
      ],
      "logos": [
        "Michelin",
        "Eater",
        "Bon Appétit",
        "50 Best",
        "Timeout",
        "Forbes"
      ],
      "swatches": [
        "#1B1714",
        "#54463C",
        "#8F7A6A",
        "#D3C5B7",
        "#F6F1EA"
      ],
      "address": "91 Rua da Escola, Lisbon",
      "quote": "Feels more like borrowing a designer friend's home.",
      "plan": "From $310/night",
      "faq": [
        [
          "Do you accommodate dietary notes?",
          "Yes — note allergies during booking and our kitchen prepares seasonal alternatives."
        ],
        [
          "How far ahead should we reserve?",
          "Tables open thirty days prior at noon; walk-in seats are held nightly when available."
        ],
        [
          "Are private gatherings supported?",
          "Dedicated tables and custom tasting menus are available for groups of eight or more."
        ]
      ],
      "story": {
        "tag": "Kitchen Journal",
        "heading": "Seasonal sourcing, unhurried service.",
        "body": "Boutique Hotel Keycard works directly with regional growers, mills, and cellars to keep every menu tight, fresh, and genuinely memorable."
      },
      "swatchNames": [
        "Charcoal",
        "Espresso",
        "Ochre",
        "Linen",
        "Cream"
      ],
      "itemMeta": [
        {
          "name": "Courtyard King",
          "sub": "22 · Suites",
          "tag": "01 / Food"
        },
        {
          "name": "Balcony Suite",
          "sub": "14:00 · Late Checkout",
          "tag": "02 / Food"
        },
        {
          "name": "Penthouse Loft",
          "sub": "22 · Suites",
          "tag": "03 / Food"
        },
        {
          "name": "Corner Twin",
          "sub": "14:00 · Late Checkout",
          "tag": "04 / Food"
        }
      ]
    },
    "art": "hearth"
  },
  {
    "id": 29,
    "cat": "Food & Hospitality",
    "arch": "C",
    "name": "Craft Brewery Taplist",
    "slug": "craft-brewery-taplist",
    "tone": "light",
    "rShell": 26,
    "rCard": 18,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "ABV/IBU flight builder notch",
    "sections": [
      "Pill Nav",
      "Dual-Notch Pour Hero",
      "Live Taplist Rows",
      "Flight Builder Card",
      "Taproom Events",
      "Can Gallery",
      "Store CTA",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Pill Nav",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Dual-Notch Pour Hero",
        "type": "hero-arch",
        "variant": "C",
        "cols": "full + 2 cutouts",
        "mobileCols": "1fr",
        "height": 308,
        "notch": "tr + br"
      },
      {
        "title": "Live Taplist Rows",
        "type": "rows-list",
        "variant": "taplist",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 140,
        "notch": "none"
      },
      {
        "title": "Flight Builder Card",
        "type": "widget-builder",
        "variant": "flight",
        "cols": "1.2fr 0.8fr",
        "mobileCols": "1fr",
        "height": 152,
        "notch": "br"
      },
      {
        "title": "Taproom Events",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "Can Gallery",
        "type": "filmstrip-h",
        "variant": "strip",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "scroll-snap-x",
        "height": 152,
        "notch": "tr"
      },
      {
        "title": "Store CTA",
        "type": "cta-portal",
        "variant": "inverted",
        "cols": "1.4fr 0.6fr",
        "mobileCols": "1fr",
        "height": 132,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Small-batch pours fresh off the tank.",
      "lead": "Unfiltered lagers, dry-hopped IPAs, and barrel-aged seasonal flights.",
      "cta": "Build Flight",
      "nav": [
        "Taplist",
        "Flight",
        "Events",
        "Cans"
      ],
      "stats": [
        [
          "16",
          "Active Taps"
        ],
        [
          "4.8–8.1%",
          "ABV Range"
        ]
      ],
      "metrics": [
        [
          "4×5 oz",
          "Flight Board"
        ],
        [
          "100%",
          "Brewed On-Site"
        ],
        [
          "Fri–Sun",
          "Live Sets"
        ],
        [
          "4-Pack",
          "To-Go Cans"
        ]
      ],
      "items": [
        "House Pils",
        "Hazy IPA",
        "Smoked Stout",
        "Dry Saison"
      ],
      "tabs": [
        "House Pils",
        "Hazy IPA",
        "Smoked Stout",
        "Dry Saison"
      ],
      "table": [
        [
          "House Pils",
          "16 · Active Taps",
          "Included"
        ],
        [
          "Hazy IPA",
          "100% · Brewed On-Site",
          "$16"
        ],
        [
          "Smoked Stout",
          "Fri–Sun · Live Sets",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "House Pils",
          "Step 01"
        ],
        [
          "Hazy IPA",
          "Step 02"
        ],
        [
          "Smoked Stout",
          "Step 03"
        ],
        [
          "Dry Saison",
          "Step 04"
        ]
      ],
      "logos": [
        "Michelin",
        "Eater",
        "Bon Appétit",
        "50 Best",
        "Timeout",
        "Forbes"
      ],
      "swatches": [
        "#1B1714",
        "#54463C",
        "#8F7A6A",
        "#D3C5B7",
        "#F6F1EA"
      ],
      "address": "308 SE 8th Ave, Portland",
      "quote": "Crisp lagers that actually taste like grain and hops.",
      "plan": "Flight · $16",
      "faq": [
        [
          "Do you accommodate dietary notes?",
          "Yes — note allergies during booking and our kitchen prepares seasonal alternatives."
        ],
        [
          "How far ahead should we reserve?",
          "Tables open thirty days prior at noon; walk-in seats are held nightly when available."
        ],
        [
          "Are private gatherings supported?",
          "Dedicated tables and custom tasting menus are available for groups of eight or more."
        ]
      ],
      "story": {
        "tag": "Kitchen Journal",
        "heading": "Seasonal sourcing, unhurried service.",
        "body": "Craft Brewery Taplist works directly with regional growers, mills, and cellars to keep every menu tight, fresh, and genuinely memorable."
      },
      "swatchNames": [
        "Charcoal",
        "Espresso",
        "Ochre",
        "Linen",
        "Cream"
      ],
      "itemMeta": [
        {
          "name": "House Pils",
          "sub": "16 · Active Taps",
          "tag": "01 / Food"
        },
        {
          "name": "Hazy IPA",
          "sub": "4.8–8.1% · ABV Range",
          "tag": "02 / Food"
        },
        {
          "name": "Smoked Stout",
          "sub": "16 · Active Taps",
          "tag": "03 / Food"
        },
        {
          "name": "Dry Saison",
          "sub": "4.8–8.1% · ABV Range",
          "tag": "04 / Food"
        }
      ]
    },
    "art": "hearth"
  },
  {
    "id": 30,
    "cat": "Food & Hospitality",
    "arch": "E",
    "name": "Travel Boarding Pass",
    "slug": "travel-boarding-pass",
    "tone": "light",
    "rShell": 26,
    "rCard": 20,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Tilted custom boarding-pass card",
    "sections": [
      "Pill Nav",
      "3-Tile Destination Hero",
      "Boarding Pass Overlap",
      "Day-by-Day Slider",
      "Stay Highlights",
      "Concierge Story",
      "Plan Cards",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Pill Nav",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "3-Tile Destination Hero",
        "type": "hero-arch",
        "variant": "E",
        "cols": "3-up + pass",
        "mobileCols": "1fr",
        "height": 290,
        "notch": "br"
      },
      {
        "title": "Boarding Pass Overlap",
        "type": "pass-overlap",
        "variant": "tilted",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 162,
        "notch": "br"
      },
      {
        "title": "Day-by-Day Slider",
        "type": "timeline-steps",
        "variant": "steps",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "1fr",
        "height": 132,
        "notch": "none"
      },
      {
        "title": "Stay Highlights",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "Concierge Story",
        "type": "split-media",
        "variant": "flip",
        "cols": "0.9fr 1.1fr",
        "mobileCols": "1fr",
        "height": 152,
        "notch": "bl"
      },
      {
        "title": "Plan Cards",
        "type": "pricing-trio",
        "variant": "trio",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 172,
        "notch": "tl"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Curated routes built around slow travel.",
      "lead": "Boutique rail itineraries with handpicked stays and local tables.",
      "cta": "Plan Trip",
      "nav": [
        "Routes",
        "Stays",
        "Itinerary",
        "Plans"
      ],
      "stats": [
        [
          "9 days",
          "Avg Trip"
        ],
        [
          "12",
          "Regions"
        ]
      ],
      "metrics": [
        [
          "100%",
          "Custom Pace"
        ],
        [
          "24/7",
          "Concierge"
        ],
        [
          "Rail",
          "First Option"
        ],
        [
          "CO₂",
          "Offset"
        ]
      ],
      "items": [
        "Kyoto Rail",
        "Dolomites Loop",
        "Amalfi Slow",
        "Oaxaca Table"
      ],
      "tabs": [
        "Kyoto Rail",
        "Dolomites Loop",
        "Amalfi Slow",
        "Oaxaca Table"
      ],
      "table": [
        [
          "Kyoto Rail",
          "9 days · Avg Trip",
          "Included"
        ],
        [
          "Dolomites Loop",
          "24/7 · Concierge",
          "$290"
        ],
        [
          "Amalfi Slow",
          "Rail · First Option",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Kyoto Rail",
          "Step 01"
        ],
        [
          "Dolomites Loop",
          "Step 02"
        ],
        [
          "Amalfi Slow",
          "Step 03"
        ],
        [
          "Oaxaca Table",
          "Step 04"
        ]
      ],
      "logos": [
        "Michelin",
        "Eater",
        "Bon Appétit",
        "50 Best",
        "Timeout",
        "Forbes"
      ],
      "swatches": [
        "#1B1714",
        "#54463C",
        "#8F7A6A",
        "#D3C5B7",
        "#F6F1EA"
      ],
      "address": "Via Brera 28, Milan",
      "quote": "Zero tourist traps and every transfer felt seamless.",
      "plan": "Planning · $290",
      "faq": [
        [
          "Do you accommodate dietary notes?",
          "Yes — note allergies during booking and our kitchen prepares seasonal alternatives."
        ],
        [
          "How far ahead should we reserve?",
          "Tables open thirty days prior at noon; walk-in seats are held nightly when available."
        ],
        [
          "Are private gatherings supported?",
          "Dedicated tables and custom tasting menus are available for groups of eight or more."
        ]
      ],
      "story": {
        "tag": "Kitchen Journal",
        "heading": "Seasonal sourcing, unhurried service.",
        "body": "Travel Boarding Pass works directly with regional growers, mills, and cellars to keep every menu tight, fresh, and genuinely memorable."
      },
      "swatchNames": [
        "Charcoal",
        "Espresso",
        "Ochre",
        "Linen",
        "Cream"
      ],
      "itemMeta": [
        {
          "name": "Kyoto Rail",
          "sub": "9 days · Avg Trip",
          "tag": "01 / Food"
        },
        {
          "name": "Dolomites Loop",
          "sub": "12 · Regions",
          "tag": "02 / Food"
        },
        {
          "name": "Amalfi Slow",
          "sub": "9 days · Avg Trip",
          "tag": "03 / Food"
        },
        {
          "name": "Oaxaca Table",
          "sub": "12 · Regions",
          "tag": "04 / Food"
        }
      ]
    },
    "art": "hearth"
  },
  {
    "id": 31,
    "cat": "Health & Clinics",
    "arch": "I",
    "name": "Dental Calm Window",
    "slug": "dental-calm-window",
    "tone": "light",
    "rShell": 26,
    "rCard": 20,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Treatment duration slider",
    "sections": [
      "Mark-Notch Nav",
      "Framed Clinic Hero",
      "Care Pillars 2x2",
      "Treatment Table",
      "Doctor Cards",
      "Patient Stories",
      "Booking Drawer",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Mark-Notch Nav",
        "type": "nav-pill",
        "variant": "mark",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "tl"
      },
      {
        "title": "Framed Clinic Hero",
        "type": "hero-arch",
        "variant": "I",
        "cols": "single framed",
        "mobileCols": "1fr",
        "height": 304,
        "notch": "tl + br"
      },
      {
        "title": "Care Pillars 2x2",
        "type": "bento-2x2",
        "variant": "lead-left",
        "cols": "1.15fr 0.85fr",
        "mobileCols": "1fr",
        "height": 184,
        "notch": "br"
      },
      {
        "title": "Treatment Table",
        "type": "table-matrix",
        "variant": "spec",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 158,
        "notch": "none"
      },
      {
        "title": "Doctor Cards",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "Patient Stories",
        "type": "quote-bento",
        "variant": "lead",
        "cols": "1.35fr 0.65fr",
        "mobileCols": "1fr",
        "height": 134,
        "notch": "bl"
      },
      {
        "title": "Booking Drawer",
        "type": "drawer-cta",
        "variant": "form",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Calm, unhurried modern dentistry.",
      "lead": "Digital scans, transparent treatment plans, and zero rushed chairs.",
      "cta": "Book Visit",
      "nav": [
        "Treatments",
        "Doctors",
        "Care",
        "Booking"
      ],
      "stats": [
        [
          "3D",
          "Zero-Goo Scan"
        ],
        [
          "45 min",
          "First Visit"
        ]
      ],
      "metrics": [
        [
          "18+",
          "Years Team"
        ],
        [
          "Same Day",
          "Emergencies"
        ],
        [
          "0%",
          "Financing"
        ],
        [
          "4.9 ★",
          "Patient Rate"
        ]
      ],
      "items": [
        "Checkup + Clean",
        "Ceramic Veneer",
        "Aligners",
        "Implant Care"
      ],
      "tabs": [
        "Checkup + Clean",
        "Ceramic Veneer",
        "Aligners",
        "Implant Care"
      ],
      "table": [
        [
          "Checkup + Clean",
          "3D · Zero-Goo Scan",
          "Included"
        ],
        [
          "Ceramic Veneer",
          "Same Day · Emergencies",
          "$120"
        ],
        [
          "Aligners",
          "0% · Financing",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Checkup + Clean",
          "Step 01"
        ],
        [
          "Ceramic Veneer",
          "Step 02"
        ],
        [
          "Aligners",
          "Step 03"
        ],
        [
          "Implant Care",
          "Step 04"
        ]
      ],
      "logos": [
        "ISO 15189",
        "CAP",
        "NABH",
        "Mayo Ref",
        "Bupa",
        "Cigna"
      ],
      "swatches": [
        "#162024",
        "#4A5A60",
        "#8CA0A6",
        "#D2DCE0",
        "#F3F7F8"
      ],
      "address": "420 Wellness Way, Denver",
      "quote": "First clinic visit where nothing felt rushed or loud.",
      "plan": "New Patient · $120",
      "faq": [
        [
          "How quickly do I receive results?",
          "Digital reports are reviewed by a clinician and delivered securely within 24 hours."
        ],
        [
          "Do you accept major insurance plans?",
          "Most visits support direct billing or itemized receipts for instant reimbursement."
        ],
        [
          "Are same-day appointments open?",
          "Dedicated daily slots are reserved for urgent concerns and follow-up checks."
        ]
      ],
      "story": {
        "tag": "Clinical Care",
        "heading": "Unhurried care built on clarity.",
        "body": "Dental Calm Window replaces rushed waiting rooms with modern diagnostics, transparent pricing, and clear plain-language follow-up."
      },
      "swatchNames": [
        "Deep Teal",
        "Steel",
        "Mist",
        "Glacier",
        "Clinical"
      ],
      "itemMeta": [
        {
          "name": "Checkup + Clean",
          "sub": "3D · Zero-Goo Scan",
          "tag": "01 / Health"
        },
        {
          "name": "Ceramic Veneer",
          "sub": "45 min · First Visit",
          "tag": "02 / Health"
        },
        {
          "name": "Aligners",
          "sub": "3D · Zero-Goo Scan",
          "tag": "03 / Health"
        },
        {
          "name": "Implant Care",
          "sub": "45 min · First Visit",
          "tag": "04 / Health"
        }
      ]
    },
    "art": "pulse"
  },
  {
    "id": 32,
    "cat": "Health & Clinics",
    "arch": "F",
    "name": "Diagnostic Lab Portal",
    "slug": "diagnostic-lab-portal",
    "tone": "light",
    "rShell": 24,
    "rCard": 18,
    "rNotch": 18,
    "gap": 14,
    "cols": 12,
    "widget": "8-panel test rail + pickup slot",
    "sections": [
      "Detached Pill Bar",
      "Split Lab Hero",
      "8-Panel Icon Rail",
      "Home Collection Card",
      "Turnaround Bento",
      "Accreditations",
      "FAQ",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Detached Pill Bar",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Split Lab Hero",
        "type": "hero-arch",
        "variant": "F",
        "cols": "split + 8-rail",
        "mobileCols": "1fr",
        "height": 282,
        "notch": "tr + bl"
      },
      {
        "title": "8-Panel Icon Rail",
        "type": "rail-8",
        "variant": "icons",
        "cols": "repeat(8, 1fr)",
        "mobileCols": "repeat(4, 1fr)",
        "height": 50,
        "notch": "none"
      },
      {
        "title": "Home Collection Card",
        "type": "drawer-cta",
        "variant": "form",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Turnaround Bento",
        "type": "kpi-matrix",
        "variant": "spark",
        "cols": "1.3fr 0.7fr",
        "mobileCols": "1fr",
        "height": 146,
        "notch": "bl"
      },
      {
        "title": "Accreditations",
        "type": "logo-strip",
        "variant": "mono",
        "cols": "repeat(6, 1fr)",
        "mobileCols": "repeat(3, 1fr)",
        "height": 78,
        "notch": "none"
      },
      {
        "title": "FAQ",
        "type": "rows-list",
        "variant": "faq",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 140,
        "notch": "none"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Diagnostic testing with 24-hour clarity.",
      "lead": "Home sample pickup and physician-reviewed digital lab reports.",
      "cta": "Book Pickup",
      "nav": [
        "Panels",
        "Home Visit",
        "Labs",
        "FAQ"
      ],
      "stats": [
        [
          "24 hrs",
          "Report SLA"
        ],
        [
          "80+",
          "Biomarkers"
        ]
      ],
      "metrics": [
        [
          "ISO 15189",
          "Accredited"
        ],
        [
          "06–11",
          "Home Pickup"
        ],
        [
          "PDF + API",
          "Clean Data"
        ],
        [
          "98.4%",
          "Repeat Trust"
        ]
      ],
      "items": [
        "Core Health",
        "Thyroid Panel",
        "Lipid + ApoB",
        "Vitamin Stack"
      ],
      "tabs": [
        "Core Health",
        "Thyroid Panel",
        "Lipid + ApoB",
        "Vitamin Stack"
      ],
      "table": [
        [
          "Core Health",
          "24 hrs · Report SLA",
          "Included"
        ],
        [
          "Thyroid Panel",
          "06–11 · Home Pickup",
          "$160"
        ],
        [
          "Lipid + ApoB",
          "PDF + API · Clean Data",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Core Health",
          "Step 01"
        ],
        [
          "Thyroid Panel",
          "Step 02"
        ],
        [
          "Lipid + ApoB",
          "Step 03"
        ],
        [
          "Vitamin Stack",
          "Step 04"
        ]
      ],
      "logos": [
        "ISO 15189",
        "CAP",
        "NABH",
        "Mayo Ref",
        "Bupa",
        "Cigna"
      ],
      "swatches": [
        "#162024",
        "#4A5A60",
        "#8CA0A6",
        "#D2DCE0",
        "#F3F7F8"
      ],
      "address": "650 Mission St, SF",
      "quote": "Phlebotomist arrived on time; results hit by dinner.",
      "plan": "Full Panel · $160",
      "faq": [
        [
          "How quickly do I receive results?",
          "Digital reports are reviewed by a clinician and delivered securely within 24 hours."
        ],
        [
          "Do you accept major insurance plans?",
          "Most visits support direct billing or itemized receipts for instant reimbursement."
        ],
        [
          "Are same-day appointments open?",
          "Dedicated daily slots are reserved for urgent concerns and follow-up checks."
        ]
      ],
      "story": {
        "tag": "Clinical Care",
        "heading": "Unhurried care built on clarity.",
        "body": "Diagnostic Lab Portal replaces rushed waiting rooms with modern diagnostics, transparent pricing, and clear plain-language follow-up."
      },
      "swatchNames": [
        "Deep Teal",
        "Steel",
        "Mist",
        "Glacier",
        "Clinical"
      ],
      "itemMeta": [
        {
          "name": "Core Health",
          "sub": "24 hrs · Report SLA",
          "tag": "01 / Health"
        },
        {
          "name": "Thyroid Panel",
          "sub": "80+ · Biomarkers",
          "tag": "02 / Health"
        },
        {
          "name": "Lipid + ApoB",
          "sub": "24 hrs · Report SLA",
          "tag": "03 / Health"
        },
        {
          "name": "Vitamin Stack",
          "sub": "80+ · Biomarkers",
          "tag": "04 / Health"
        }
      ]
    },
    "art": "pulse"
  },
  {
    "id": 33,
    "cat": "Health & Clinics",
    "arch": "D",
    "name": "Dermatology Clinic Split",
    "slug": "dermatology-clinic-split",
    "tone": "light",
    "rShell": 26,
    "rCard": 18,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Concern selector & consult card",
    "sections": [
      "Window Header",
      "Clinical Cutout Hero",
      "Dark Results Band",
      "50/50 Aesthetic/Med",
      "Device Specs",
      "Before/After Notes",
      "Book Drawer",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Window Header",
        "type": "nav-pill",
        "variant": "masthead",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Clinical Cutout Hero",
        "type": "hero-arch",
        "variant": "D",
        "cols": "split + dark band",
        "mobileCols": "1fr",
        "height": 294,
        "notch": "tr + bl"
      },
      {
        "title": "Dark Results Band",
        "type": "dark-band",
        "variant": "invert",
        "cols": "1.4fr 0.6fr",
        "mobileCols": "1fr",
        "height": 96,
        "notch": "none"
      },
      {
        "title": "50/50 Aesthetic/Med",
        "type": "split-50",
        "variant": "even",
        "cols": "1fr 1fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "none"
      },
      {
        "title": "Device Specs",
        "type": "table-matrix",
        "variant": "spec",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 158,
        "notch": "none"
      },
      {
        "title": "Before/After Notes",
        "type": "filmstrip-h",
        "variant": "compare",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "scroll-snap-x",
        "height": 152,
        "notch": "tr"
      },
      {
        "title": "Book Drawer",
        "type": "drawer-cta",
        "variant": "form",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Medical dermatology backed by light optics.",
      "lead": "Clear clinical skin plans for acne, pigment, and longevity.",
      "cta": "Book Consult",
      "nav": [
        "Concerns",
        "Devices",
        "Results",
        "Clinic"
      ],
      "stats": [
        [
          "MD",
          "Board Cert."
        ],
        [
          "12",
          "Laser Techs"
        ]
      ],
      "metrics": [
        [
          "15k+",
          "Patients"
        ],
        [
          "Patch",
          "Test First"
        ],
        [
          "Zero",
          "Upsell"
        ],
        [
          "4.9 ★",
          "Care Score"
        ]
      ],
      "items": [
        "Acne Care",
        "Pigment Reset",
        "Mole Mapping",
        "Barrier Peel"
      ],
      "tabs": [
        "Acne Care",
        "Pigment Reset",
        "Mole Mapping",
        "Barrier Peel"
      ],
      "table": [
        [
          "Acne Care",
          "MD · Board Cert.",
          "Included"
        ],
        [
          "Pigment Reset",
          "Patch · Test First",
          "$140"
        ],
        [
          "Mole Mapping",
          "Zero · Upsell",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Acne Care",
          "Step 01"
        ],
        [
          "Pigment Reset",
          "Step 02"
        ],
        [
          "Mole Mapping",
          "Step 03"
        ],
        [
          "Barrier Peel",
          "Step 04"
        ]
      ],
      "logos": [
        "ISO 15189",
        "CAP",
        "NABH",
        "Mayo Ref",
        "Bupa",
        "Cigna"
      ],
      "swatches": [
        "#162024",
        "#4A5A60",
        "#8CA0A6",
        "#D2DCE0",
        "#F3F7F8"
      ],
      "address": "1020 Madison Ave, NYC",
      "quote": "Explained every ingredient before suggesting a procedure.",
      "plan": "Consult · $140",
      "faq": [
        [
          "How quickly do I receive results?",
          "Digital reports are reviewed by a clinician and delivered securely within 24 hours."
        ],
        [
          "Do you accept major insurance plans?",
          "Most visits support direct billing or itemized receipts for instant reimbursement."
        ],
        [
          "Are same-day appointments open?",
          "Dedicated daily slots are reserved for urgent concerns and follow-up checks."
        ]
      ],
      "story": {
        "tag": "Clinical Care",
        "heading": "Unhurried care built on clarity.",
        "body": "Dermatology Clinic Split replaces rushed waiting rooms with modern diagnostics, transparent pricing, and clear plain-language follow-up."
      },
      "swatchNames": [
        "Deep Teal",
        "Steel",
        "Mist",
        "Glacier",
        "Clinical"
      ],
      "itemMeta": [
        {
          "name": "Acne Care",
          "sub": "MD · Board Cert.",
          "tag": "01 / Health"
        },
        {
          "name": "Pigment Reset",
          "sub": "12 · Laser Techs",
          "tag": "02 / Health"
        },
        {
          "name": "Mole Mapping",
          "sub": "MD · Board Cert.",
          "tag": "03 / Health"
        },
        {
          "name": "Barrier Peel",
          "sub": "12 · Laser Techs",
          "tag": "04 / Health"
        }
      ]
    },
    "art": "pulse"
  },
  {
    "id": 34,
    "cat": "Health & Clinics",
    "arch": "D",
    "name": "Mental Health Practice",
    "slug": "mental-health-practice",
    "tone": "light",
    "rShell": 28,
    "rCard": 22,
    "rNotch": 20,
    "gap": 16,
    "cols": 12,
    "widget": "Calm session cadence matcher",
    "sections": [
      "Quiet Nav",
      "Soft Cutout Hero",
      "Care Modes Divider",
      "50/50 1:1 & Group",
      "Therapist Grid",
      "FAQ Accordion",
      "Private Intake",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Quiet Nav",
        "type": "nav-pill",
        "variant": "minimal",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Soft Cutout Hero",
        "type": "hero-arch",
        "variant": "D",
        "cols": "split + dark band",
        "mobileCols": "1fr",
        "height": 294,
        "notch": "tr + bl"
      },
      {
        "title": "Care Modes Divider",
        "type": "dark-band",
        "variant": "invert",
        "cols": "1.4fr 0.6fr",
        "mobileCols": "1fr",
        "height": 96,
        "notch": "none"
      },
      {
        "title": "50/50 1:1 & Group",
        "type": "split-50",
        "variant": "even",
        "cols": "1fr 1fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "none"
      },
      {
        "title": "Therapist Grid",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "FAQ Accordion",
        "type": "rows-list",
        "variant": "faq",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 140,
        "notch": "none"
      },
      {
        "title": "Private Intake",
        "type": "drawer-cta",
        "variant": "form",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Steady therapy matched to your pace.",
      "lead": "Licensed psychologists for 1:1, couples, and structured group care.",
      "cta": "Match Therapist",
      "nav": [
        "1:1 Care",
        "Groups",
        "Team",
        "Intake"
      ],
      "stats": [
        [
          "48 hrs",
          "First Match"
        ],
        [
          "50 min",
          "Session"
        ]
      ],
      "metrics": [
        [
          "22",
          "Clinicians"
        ],
        [
          "HIPAA",
          "Encrypted"
        ],
        [
          "Video / In",
          "Hybrid"
        ],
        [
          "Sliding",
          "Fee Slots"
        ]
      ],
      "items": [
        "Individual",
        "Couples Work",
        "Burnout Group",
        "Adolescent"
      ],
      "tabs": [
        "Individual",
        "Couples Work",
        "Burnout Group",
        "Adolescent"
      ],
      "table": [
        [
          "Individual",
          "48 hrs · First Match",
          "Included"
        ],
        [
          "Couples Work",
          "HIPAA · Encrypted",
          "$135"
        ],
        [
          "Burnout Group",
          "Video / In · Hybrid",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Individual",
          "Step 01"
        ],
        [
          "Couples Work",
          "Step 02"
        ],
        [
          "Burnout Group",
          "Step 03"
        ],
        [
          "Adolescent",
          "Step 04"
        ]
      ],
      "logos": [
        "ISO 15189",
        "CAP",
        "NABH",
        "Mayo Ref",
        "Bupa",
        "Cigna"
      ],
      "swatches": [
        "#162024",
        "#4A5A60",
        "#8CA0A6",
        "#D2DCE0",
        "#F3F7F8"
      ],
      "address": "310 Boylston St, Boston",
      "quote": "Warm, grounded guidance from our very first call.",
      "plan": "Session · $135",
      "faq": [
        [
          "How quickly do I receive results?",
          "Digital reports are reviewed by a clinician and delivered securely within 24 hours."
        ],
        [
          "Do you accept major insurance plans?",
          "Most visits support direct billing or itemized receipts for instant reimbursement."
        ],
        [
          "Are same-day appointments open?",
          "Dedicated daily slots are reserved for urgent concerns and follow-up checks."
        ]
      ],
      "story": {
        "tag": "Clinical Care",
        "heading": "Unhurried care built on clarity.",
        "body": "Mental Health Practice replaces rushed waiting rooms with modern diagnostics, transparent pricing, and clear plain-language follow-up."
      },
      "swatchNames": [
        "Deep Teal",
        "Steel",
        "Mist",
        "Glacier",
        "Clinical"
      ],
      "itemMeta": [
        {
          "name": "Individual",
          "sub": "48 hrs · First Match",
          "tag": "01 / Health"
        },
        {
          "name": "Couples Work",
          "sub": "50 min · Session",
          "tag": "02 / Health"
        },
        {
          "name": "Burnout Group",
          "sub": "48 hrs · First Match",
          "tag": "03 / Health"
        },
        {
          "name": "Adolescent",
          "sub": "50 min · Session",
          "tag": "04 / Health"
        }
      ]
    },
    "art": "pulse"
  },
  {
    "id": 35,
    "cat": "Health & Clinics",
    "arch": "C",
    "name": "Veterinary Emergency",
    "slug": "veterinary-emergency",
    "tone": "light",
    "rShell": 26,
    "rCard": 18,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "24/7 triage notch + urgent call card",
    "sections": [
      "Pill Nav",
      "Dual-Notch Care Hero",
      "Symptom Quick Guide",
      "Services Bento",
      "Vet Team Cards",
      "Hours & Location",
      "Emergency Call",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Pill Nav",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Dual-Notch Care Hero",
        "type": "hero-arch",
        "variant": "C",
        "cols": "full + 2 cutouts",
        "mobileCols": "1fr",
        "height": 308,
        "notch": "tr + br"
      },
      {
        "title": "Symptom Quick Guide",
        "type": "rows-list",
        "variant": "index",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 140,
        "notch": "none"
      },
      {
        "title": "Services Bento",
        "type": "bento-2x2",
        "variant": "lead-left",
        "cols": "1.15fr 0.85fr",
        "mobileCols": "1fr",
        "height": 176,
        "notch": "br"
      },
      {
        "title": "Vet Team Cards",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "Hours & Location",
        "type": "map-card",
        "variant": "hours",
        "cols": "1.25fr 0.75fr",
        "mobileCols": "1fr",
        "height": 158,
        "notch": "br"
      },
      {
        "title": "Emergency Call",
        "type": "cta-portal",
        "variant": "urgent",
        "cols": "1.4fr 0.6fr",
        "mobileCols": "1fr",
        "height": 128,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "24/7 urgent vet care with live triage.",
      "lead": "Walk-in emergency suites, digital X-ray, and compassionate vets.",
      "cta": "Call Triage",
      "nav": [
        "Triage",
        "Services",
        "Vets",
        "Hours"
      ],
      "stats": [
        [
          "24/7",
          "Open Always"
        ],
        [
          "<10 min",
          "Triage Time"
        ]
      ],
      "metrics": [
        [
          "4",
          "ER Suites"
        ],
        [
          "On-Site",
          "Blood Lab"
        ],
        [
          "ICU",
          "Oxygen Care"
        ],
        [
          "Direct",
          "Insurer Bill"
        ]
      ],
      "items": [
        "Urgent Care",
        "Surgery",
        "Imaging Lab",
        "Pain Rehab"
      ],
      "tabs": [
        "Urgent Care",
        "Surgery",
        "Imaging Lab",
        "Pain Rehab"
      ],
      "table": [
        [
          "Urgent Care",
          "24/7 · Open Always",
          "Included"
        ],
        [
          "Surgery",
          "On-Site · Blood Lab",
          "$95"
        ],
        [
          "Imaging Lab",
          "ICU · Oxygen Care",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Urgent Care",
          "Step 01"
        ],
        [
          "Surgery",
          "Step 02"
        ],
        [
          "Imaging Lab",
          "Step 03"
        ],
        [
          "Pain Rehab",
          "Step 04"
        ]
      ],
      "logos": [
        "ISO 15189",
        "CAP",
        "NABH",
        "Mayo Ref",
        "Bupa",
        "Cigna"
      ],
      "swatches": [
        "#162024",
        "#4A5A60",
        "#8CA0A6",
        "#D2DCE0",
        "#F3F7F8"
      ],
      "address": "780 Lincoln Rd, Miami",
      "quote": "Calm team saved our dog during a midnight scare.",
      "plan": "Triage Exam · $95",
      "faq": [
        [
          "How quickly do I receive results?",
          "Digital reports are reviewed by a clinician and delivered securely within 24 hours."
        ],
        [
          "Do you accept major insurance plans?",
          "Most visits support direct billing or itemized receipts for instant reimbursement."
        ],
        [
          "Are same-day appointments open?",
          "Dedicated daily slots are reserved for urgent concerns and follow-up checks."
        ]
      ],
      "story": {
        "tag": "Clinical Care",
        "heading": "Unhurried care built on clarity.",
        "body": "Veterinary Emergency replaces rushed waiting rooms with modern diagnostics, transparent pricing, and clear plain-language follow-up."
      },
      "swatchNames": [
        "Deep Teal",
        "Steel",
        "Mist",
        "Glacier",
        "Clinical"
      ],
      "itemMeta": [
        {
          "name": "Urgent Care",
          "sub": "24/7 · Open Always",
          "tag": "01 / Health"
        },
        {
          "name": "Surgery",
          "sub": "<10 min · Triage Time",
          "tag": "02 / Health"
        },
        {
          "name": "Imaging Lab",
          "sub": "24/7 · Open Always",
          "tag": "03 / Health"
        },
        {
          "name": "Pain Rehab",
          "sub": "<10 min · Triage Time",
          "tag": "04 / Health"
        }
      ]
    },
    "art": "pulse"
  },
  {
    "id": 36,
    "cat": "Health & Clinics",
    "arch": "L",
    "name": "Dental Aligners D2C",
    "slug": "dental-aligners-d2c",
    "tone": "light",
    "rShell": 26,
    "rCard": 18,
    "rNotch": 18,
    "gap": 14,
    "cols": 12,
    "widget": "Web timeline + mobile tray tracker",
    "sections": [
      "Pill Nav",
      "Web + Mobile Hero",
      "Scan Kit Steps",
      "Monthly Plan Cards",
      "Smile Gallery",
      "Orthodontist Review",
      "FAQ",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Pill Nav",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Web + Mobile Hero",
        "type": "hero-arch",
        "variant": "L",
        "cols": "desktop + mobile",
        "mobileCols": "1fr",
        "height": 296,
        "notch": "both"
      },
      {
        "title": "Scan Kit Steps",
        "type": "timeline-steps",
        "variant": "steps",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "1fr",
        "height": 132,
        "notch": "none"
      },
      {
        "title": "Monthly Plan Cards",
        "type": "pricing-trio",
        "variant": "trio",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 172,
        "notch": "tl"
      },
      {
        "title": "Smile Gallery",
        "type": "filmstrip-h",
        "variant": "strip",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "scroll-snap-x",
        "height": 152,
        "notch": "tr"
      },
      {
        "title": "Orthodontist Review",
        "type": "quote-bento",
        "variant": "lead",
        "cols": "1.35fr 0.65fr",
        "mobileCols": "1fr",
        "height": 134,
        "notch": "bl"
      },
      {
        "title": "FAQ",
        "type": "rows-list",
        "variant": "faq",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 140,
        "notch": "none"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Doctor-guided clear aligners at home.",
      "lead": "Digital tracking app paired with bi-weekly orthodontist check-ins.",
      "cta": "Order Scan Kit",
      "nav": [
        "How It Works",
        "Plans",
        "Results",
        "FAQ"
      ],
      "stats": [
        [
          "6 mo",
          "Avg Plan"
        ],
        [
          "$79/mo",
          "Monthly"
        ]
      ],
      "metrics": [
        [
          "12k+",
          "Smiles"
        ],
        [
          "BPA-Free",
          "Trays"
        ],
        [
          "Retainers",
          "Included"
        ],
        [
          "MD",
          "Monitored"
        ]
      ],
      "items": [
        "Starter Scan",
        "Aligner Box",
        "Tray App",
        "Night Retainer"
      ],
      "tabs": [
        "Starter Scan",
        "Aligner Box",
        "Tray App",
        "Night Retainer"
      ],
      "table": [
        [
          "Starter Scan",
          "6 mo · Avg Plan",
          "Included"
        ],
        [
          "Aligner Box",
          "BPA-Free · Trays",
          "$1,890"
        ],
        [
          "Tray App",
          "Retainers · Included",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Starter Scan",
          "Step 01"
        ],
        [
          "Aligner Box",
          "Step 02"
        ],
        [
          "Tray App",
          "Step 03"
        ],
        [
          "Night Retainer",
          "Step 04"
        ]
      ],
      "logos": [
        "ISO 15189",
        "CAP",
        "NABH",
        "Mayo Ref",
        "Bupa",
        "Cigna"
      ],
      "swatches": [
        "#162024",
        "#4A5A60",
        "#8CA0A6",
        "#D2DCE0",
        "#F3F7F8"
      ],
      "address": "555 Capitol Mall, Sacramento",
      "quote": "The mobile tray reminders kept me dead on schedule.",
      "plan": "Full Plan · $1,890",
      "faq": [
        [
          "How quickly do I receive results?",
          "Digital reports are reviewed by a clinician and delivered securely within 24 hours."
        ],
        [
          "Do you accept major insurance plans?",
          "Most visits support direct billing or itemized receipts for instant reimbursement."
        ],
        [
          "Are same-day appointments open?",
          "Dedicated daily slots are reserved for urgent concerns and follow-up checks."
        ]
      ],
      "story": {
        "tag": "Clinical Care",
        "heading": "Unhurried care built on clarity.",
        "body": "Dental Aligners D2C replaces rushed waiting rooms with modern diagnostics, transparent pricing, and clear plain-language follow-up."
      },
      "swatchNames": [
        "Deep Teal",
        "Steel",
        "Mist",
        "Glacier",
        "Clinical"
      ],
      "itemMeta": [
        {
          "name": "Starter Scan",
          "sub": "6 mo · Avg Plan",
          "tag": "01 / Health"
        },
        {
          "name": "Aligner Box",
          "sub": "$79/mo · Monthly",
          "tag": "02 / Health"
        },
        {
          "name": "Tray App",
          "sub": "6 mo · Avg Plan",
          "tag": "03 / Health"
        },
        {
          "name": "Night Retainer",
          "sub": "$79/mo · Monthly",
          "tag": "04 / Health"
        }
      ]
    },
    "art": "pulse"
  },
  {
    "id": 37,
    "cat": "Creative & Media",
    "arch": "H",
    "name": "Photography Contact Sheet",
    "slug": "photography-contact-sheet",
    "tone": "light",
    "rShell": 24,
    "rCard": 16,
    "rNotch": 18,
    "gap": 12,
    "cols": 12,
    "widget": "Shoot-day licensing rate card",
    "sections": [
      "Minimal Nav",
      "Full-Bleed Frame Hero",
      "4 Staggered Proofs",
      "Filmstrip Series",
      "Client Roster",
      "Licensing Table",
      "Booking Drawer",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Minimal Nav",
        "type": "nav-pill",
        "variant": "minimal",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Full-Bleed Frame Hero",
        "type": "hero-arch",
        "variant": "H",
        "cols": "hero + 4 staggered",
        "mobileCols": "1fr",
        "height": 292,
        "notch": "tl + br"
      },
      {
        "title": "4 Staggered Proofs",
        "type": "grid-4",
        "variant": "staggered",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "repeat(2, 1fr)",
        "height": 146,
        "notch": "tr"
      },
      {
        "title": "Filmstrip Series",
        "type": "filmstrip-h",
        "variant": "strip",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "scroll-snap-x",
        "height": 152,
        "notch": "tr"
      },
      {
        "title": "Client Roster",
        "type": "logo-strip",
        "variant": "mono",
        "cols": "repeat(6, 1fr)",
        "mobileCols": "repeat(3, 1fr)",
        "height": 78,
        "notch": "none"
      },
      {
        "title": "Licensing Table",
        "type": "table-matrix",
        "variant": "spec",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 158,
        "notch": "none"
      },
      {
        "title": "Booking Drawer",
        "type": "drawer-cta",
        "variant": "form",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Editorial photography shot on medium format.",
      "lead": "Architectural, portrait, and campaign proofs licensed clearly.",
      "cta": "Book Shoot",
      "nav": [
        "Proofs",
        "Series",
        "Licensing",
        "Book"
      ],
      "stats": [
        [
          "100 MP",
          "Digital Back"
        ],
        [
          "48 hrs",
          "Selects"
        ]
      ],
      "metrics": [
        [
          "64+",
          "Campaigns"
        ],
        [
          "120 mm",
          "Film Option"
        ],
        [
          "Print",
          "Archival"
        ],
        [
          "Global",
          "Travel Ready"
        ]
      ],
      "items": [
        "Architecture",
        "Lookbooks",
        "Portraits",
        "Still Life"
      ],
      "tabs": [
        "Architecture",
        "Lookbooks",
        "Portraits",
        "Still Life"
      ],
      "table": [
        [
          "Architecture",
          "100 MP · Digital Back",
          "Included"
        ],
        [
          "Lookbooks",
          "120 mm · Film Option",
          "$1,800"
        ],
        [
          "Portraits",
          "Print · Archival",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Architecture",
          "Step 01"
        ],
        [
          "Lookbooks",
          "Step 02"
        ],
        [
          "Portraits",
          "Step 03"
        ],
        [
          "Still Life",
          "Step 04"
        ]
      ],
      "logos": [
        "A24",
        "D&AD",
        "Cannes",
        "It's Nice",
        "Vimeo",
        "Spotify"
      ],
      "swatches": [
        "#121215",
        "#3C3C42",
        "#7C7C84",
        "#C8C8CE",
        "#F2F1ED"
      ],
      "address": "240 Wythe Ave, Brooklyn",
      "quote": "Delivered calm, cohesive frames requiring zero retouching.",
      "plan": "Half Day · $1,800",
      "faq": [
        [
          "What rights are included in licensing?",
          "Standard licensing covers web, press, and campaign use with global buyout options."
        ],
        [
          "What is the typical production lead time?",
          "Most shoots and sprints deliver selects in 48 hours and final masters within two weeks."
        ],
        [
          "Can we book a custom retainer?",
          "Quarterly creative retainers lock studio availability and predictable monthly output."
        ]
      ],
      "story": {
        "tag": "Process",
        "heading": "Editorial restraint with sharp detail.",
        "body": "Photography Contact Sheet brings tight art direction, consistent pacing, and archival-grade delivery to every frame and publication."
      },
      "swatchNames": [
        "Ink",
        "Silver",
        "Neutral",
        "Warm Grey",
        "Gallery"
      ],
      "itemMeta": [
        {
          "name": "Architecture",
          "sub": "100 MP · Digital Back",
          "tag": "01 / Creative"
        },
        {
          "name": "Lookbooks",
          "sub": "48 hrs · Selects",
          "tag": "02 / Creative"
        },
        {
          "name": "Portraits",
          "sub": "100 MP · Digital Back",
          "tag": "03 / Creative"
        },
        {
          "name": "Still Life",
          "sub": "48 hrs · Selects",
          "tag": "04 / Creative"
        }
      ]
    },
    "art": "frame"
  },
  {
    "id": 38,
    "cat": "Creative & Media",
    "arch": "F",
    "name": "Podcast Network Dock",
    "slug": "podcast-network-dock",
    "tone": "dark",
    "rShell": 24,
    "rCard": 18,
    "rNotch": 18,
    "gap": 14,
    "cols": 12,
    "widget": "8-show strip + inline audio scrubber",
    "sections": [
      "Mini Pill Bar",
      "Split Show Hero",
      "8-Show Avatar Rail",
      "Waveform Player Bento",
      "Latest Episodes",
      "Host Profiles",
      "Sponsor CTA",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Mini Pill Bar",
        "type": "nav-pill",
        "variant": "minimal",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Split Show Hero",
        "type": "hero-arch",
        "variant": "F",
        "cols": "split + 8-rail",
        "mobileCols": "1fr",
        "height": 282,
        "notch": "tr + bl"
      },
      {
        "title": "8-Show Avatar Rail",
        "type": "rail-8",
        "variant": "icons",
        "cols": "repeat(8, 1fr)",
        "mobileCols": "repeat(4, 1fr)",
        "height": 50,
        "notch": "none"
      },
      {
        "title": "Waveform Player Bento",
        "type": "waveform-chart",
        "variant": "audio",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 146,
        "notch": "br"
      },
      {
        "title": "Latest Episodes",
        "type": "rows-list",
        "variant": "index",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 140,
        "notch": "none"
      },
      {
        "title": "Host Profiles",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "Sponsor CTA",
        "type": "cta-portal",
        "variant": "inverted",
        "cols": "1.4fr 0.6fr",
        "mobileCols": "1fr",
        "height": 132,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Independent shows with crisp studio audio.",
      "lead": "Eight weekly podcasts on design, engineering, and culture.",
      "cta": "Listen Live",
      "nav": [
        "Shows",
        "Episodes",
        "Hosts",
        "Sponsor"
      ],
      "stats": [
        [
          "8",
          "Active Shows"
        ],
        [
          "420k",
          "Monthly"
        ]
      ],
      "metrics": [
        [
          "140+",
          "Episodes"
        ],
        [
          "Apple / Spot",
          "All Feeds"
        ],
        [
          "Transcript",
          "Searchable"
        ],
        [
          "Ad-Free",
          "Member Tier"
        ]
      ],
      "items": [
        "Systems FM",
        "Design Debt",
        "Foundry Talk",
        "Night Shift"
      ],
      "tabs": [
        "Systems FM",
        "Design Debt",
        "Foundry Talk",
        "Night Shift"
      ],
      "table": [
        [
          "Systems FM",
          "8 · Active Shows",
          "Included"
        ],
        [
          "Design Debt",
          "Apple / Spot · All Feeds",
          "$6/mo"
        ],
        [
          "Foundry Talk",
          "Transcript · Searchable",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Systems FM",
          "Step 01"
        ],
        [
          "Design Debt",
          "Step 02"
        ],
        [
          "Foundry Talk",
          "Step 03"
        ],
        [
          "Night Shift",
          "Step 04"
        ]
      ],
      "logos": [
        "A24",
        "D&AD",
        "Cannes",
        "It's Nice",
        "Vimeo",
        "Spotify"
      ],
      "swatches": [
        "#121215",
        "#3C3C42",
        "#7C7C84",
        "#C8C8CE",
        "#F2F1ED"
      ],
      "address": "815 Abbot Kinney, LA",
      "quote": "Smartest thirty minutes in my Monday commute.",
      "plan": "Member · $6/mo",
      "faq": [
        [
          "What rights are included in licensing?",
          "Standard licensing covers web, press, and campaign use with global buyout options."
        ],
        [
          "What is the typical production lead time?",
          "Most shoots and sprints deliver selects in 48 hours and final masters within two weeks."
        ],
        [
          "Can we book a custom retainer?",
          "Quarterly creative retainers lock studio availability and predictable monthly output."
        ]
      ],
      "story": {
        "tag": "Process",
        "heading": "Editorial restraint with sharp detail.",
        "body": "Podcast Network Dock brings tight art direction, consistent pacing, and archival-grade delivery to every frame and publication."
      },
      "swatchNames": [
        "Ink",
        "Silver",
        "Neutral",
        "Warm Grey",
        "Gallery"
      ],
      "itemMeta": [
        {
          "name": "Systems FM",
          "sub": "8 · Active Shows",
          "tag": "01 / Creative"
        },
        {
          "name": "Design Debt",
          "sub": "420k · Monthly",
          "tag": "02 / Creative"
        },
        {
          "name": "Foundry Talk",
          "sub": "8 · Active Shows",
          "tag": "03 / Creative"
        },
        {
          "name": "Night Shift",
          "sub": "420k · Monthly",
          "tag": "04 / Creative"
        }
      ]
    },
    "art": "frame"
  },
  {
    "id": 39,
    "cat": "Creative & Media",
    "arch": "I",
    "name": "Music Label Vinyl",
    "slug": "music-label-vinyl",
    "tone": "dark",
    "rShell": 24,
    "rCard": 16,
    "rNotch": 18,
    "gap": 14,
    "cols": 12,
    "widget": "Sleeve toggle + tracklist card",
    "sections": [
      "Mark-Notch Nav",
      "Vinyl Window Hero",
      "Release Grid",
      "Artist Roster",
      "Tour Pass Strip",
      "Merch Capsule",
      "Newsletter",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Mark-Notch Nav",
        "type": "nav-pill",
        "variant": "mark",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "tl"
      },
      {
        "title": "Vinyl Window Hero",
        "type": "hero-arch",
        "variant": "I",
        "cols": "single framed",
        "mobileCols": "1fr",
        "height": 304,
        "notch": "tl + br"
      },
      {
        "title": "Release Grid",
        "type": "grid-staggered-3",
        "variant": "monograph",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 162,
        "notch": "tr"
      },
      {
        "title": "Artist Roster",
        "type": "grid-4",
        "variant": "equal",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "repeat(2, 1fr)",
        "height": 142,
        "notch": "tr"
      },
      {
        "title": "Tour Pass Strip",
        "type": "pass-overlap",
        "variant": "tilted",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 162,
        "notch": "br"
      },
      {
        "title": "Merch Capsule",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "Newsletter",
        "type": "drawer-cta",
        "variant": "inline",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Limited vinyl pressings on 180-gram wax.",
      "lead": "Independent ambient, jazz, and electronic releases direct from press.",
      "cta": "Shop Vinyl",
      "nav": [
        "Releases",
        "Artists",
        "Tour",
        "Merch"
      ],
      "stats": [
        [
          "180 g",
          "Virgin Wax"
        ],
        [
          "500",
          "Numbered Run"
        ]
      ],
      "metrics": [
        [
          "18",
          "Catalog LPs"
        ],
        [
          "24-bit",
          "FLAC Included"
        ],
        [
          "Gatefold",
          "Heavy Board"
        ],
        [
          "World",
          "Tracked Ship"
        ]
      ],
      "items": [
        "LP-018 Drift",
        "LP-017 Brass",
        "LP-016 Pulse",
        "Tape Box"
      ],
      "tabs": [
        "LP-018 Drift",
        "LP-017 Brass",
        "LP-016 Pulse",
        "Tape Box"
      ],
      "table": [
        [
          "LP-018 Drift",
          "180 g · Virgin Wax",
          "Included"
        ],
        [
          "LP-017 Brass",
          "24-bit · FLAC Included",
          "$34"
        ],
        [
          "LP-016 Pulse",
          "Gatefold · Heavy Board",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "LP-018 Drift",
          "Step 01"
        ],
        [
          "LP-017 Brass",
          "Step 02"
        ],
        [
          "LP-016 Pulse",
          "Step 03"
        ],
        [
          "Tape Box",
          "Step 04"
        ]
      ],
      "logos": [
        "A24",
        "D&AD",
        "Cannes",
        "It's Nice",
        "Vimeo",
        "Spotify"
      ],
      "swatches": [
        "#121215",
        "#3C3C42",
        "#7C7C84",
        "#C8C8CE",
        "#F2F1ED"
      ],
      "address": "12 Torstraße, Berlin",
      "quote": "Flat silent pressings and sleeves worth framing.",
      "plan": "Vinyl LP · $34",
      "faq": [
        [
          "What rights are included in licensing?",
          "Standard licensing covers web, press, and campaign use with global buyout options."
        ],
        [
          "What is the typical production lead time?",
          "Most shoots and sprints deliver selects in 48 hours and final masters within two weeks."
        ],
        [
          "Can we book a custom retainer?",
          "Quarterly creative retainers lock studio availability and predictable monthly output."
        ]
      ],
      "story": {
        "tag": "Process",
        "heading": "Editorial restraint with sharp detail.",
        "body": "Music Label Vinyl brings tight art direction, consistent pacing, and archival-grade delivery to every frame and publication."
      },
      "swatchNames": [
        "Ink",
        "Silver",
        "Neutral",
        "Warm Grey",
        "Gallery"
      ],
      "itemMeta": [
        {
          "name": "LP-018 Drift",
          "sub": "180 g · Virgin Wax",
          "tag": "01 / Creative"
        },
        {
          "name": "LP-017 Brass",
          "sub": "500 · Numbered Run",
          "tag": "02 / Creative"
        },
        {
          "name": "LP-016 Pulse",
          "sub": "180 g · Virgin Wax",
          "tag": "03 / Creative"
        },
        {
          "name": "Tape Box",
          "sub": "500 · Numbered Run",
          "tag": "04 / Creative"
        }
      ]
    },
    "art": "frame"
  },
  {
    "id": 40,
    "cat": "Creative & Media",
    "arch": "K",
    "name": "Design Studio Portfolio",
    "slug": "design-studio-portfolio",
    "tone": "light",
    "rShell": 26,
    "rCard": 20,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Scope selector + 3-up archive",
    "sections": [
      "Pill Nav",
      "Split Manifesto Hero",
      "3-Square Experiments",
      "3 Staggered Cases",
      "Capabilities List",
      "Awards Index",
      "Start Project",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Pill Nav",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Split Manifesto Hero",
        "type": "hero-arch",
        "variant": "K",
        "cols": "2-row + 3 tall",
        "mobileCols": "1fr",
        "height": 296,
        "notch": "br"
      },
      {
        "title": "3-Square Experiments",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "3 Staggered Cases",
        "type": "grid-staggered-3",
        "variant": "monograph",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 162,
        "notch": "tr"
      },
      {
        "title": "Capabilities List",
        "type": "rows-list",
        "variant": "index",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 140,
        "notch": "none"
      },
      {
        "title": "Awards Index",
        "type": "logo-strip",
        "variant": "mono",
        "cols": "repeat(6, 1fr)",
        "mobileCols": "repeat(3, 1fr)",
        "height": 78,
        "notch": "none"
      },
      {
        "title": "Start Project",
        "type": "drawer-cta",
        "variant": "form",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Brand systems and digital flagships.",
      "lead": "Independent design studio partnering with technical founders.",
      "cta": "Start Project",
      "nav": [
        "Work",
        "Experiments",
        "Awards",
        "Contact"
      ],
      "stats": [
        [
          "6 wks",
          "Brand Sprint"
        ],
        [
          "3",
          "Partners"
        ]
      ],
      "metrics": [
        [
          "48",
          "Shipped Sites"
        ],
        [
          "14",
          "Type Honors"
        ],
        [
          "Zero",
          "Handoff Loss"
        ],
        [
          "Q1",
          "2 Slots Open"
        ]
      ],
      "items": [
        "Identity",
        "Web Design",
        "Design System",
        "Motion"
      ],
      "tabs": [
        "Identity",
        "Web Design",
        "Design System",
        "Motion"
      ],
      "table": [
        [
          "Identity",
          "6 wks · Brand Sprint",
          "Included"
        ],
        [
          "Web Design",
          "14 · Type Honors",
          "$18k"
        ],
        [
          "Design System",
          "Zero · Handoff Loss",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Identity",
          "Step 01"
        ],
        [
          "Web Design",
          "Step 02"
        ],
        [
          "Design System",
          "Step 03"
        ],
        [
          "Motion",
          "Step 04"
        ]
      ],
      "logos": [
        "A24",
        "D&AD",
        "Cannes",
        "It's Nice",
        "Vimeo",
        "Spotify"
      ],
      "swatches": [
        "#121215",
        "#3C3C42",
        "#7C7C84",
        "#C8C8CE",
        "#F2F1ED"
      ],
      "address": "221 NW 10th Ave, Portland",
      "quote": "Rare team that writes CSS as cleanly as it draws grids.",
      "plan": "Sprint · $18k",
      "faq": [
        [
          "What rights are included in licensing?",
          "Standard licensing covers web, press, and campaign use with global buyout options."
        ],
        [
          "What is the typical production lead time?",
          "Most shoots and sprints deliver selects in 48 hours and final masters within two weeks."
        ],
        [
          "Can we book a custom retainer?",
          "Quarterly creative retainers lock studio availability and predictable monthly output."
        ]
      ],
      "story": {
        "tag": "Process",
        "heading": "Editorial restraint with sharp detail.",
        "body": "Design Studio Portfolio brings tight art direction, consistent pacing, and archival-grade delivery to every frame and publication."
      },
      "swatchNames": [
        "Ink",
        "Silver",
        "Neutral",
        "Warm Grey",
        "Gallery"
      ],
      "itemMeta": [
        {
          "name": "Identity",
          "sub": "6 wks · Brand Sprint",
          "tag": "01 / Creative"
        },
        {
          "name": "Web Design",
          "sub": "3 · Partners",
          "tag": "02 / Creative"
        },
        {
          "name": "Design System",
          "sub": "6 wks · Brand Sprint",
          "tag": "03 / Creative"
        },
        {
          "name": "Motion",
          "sub": "3 · Partners",
          "tag": "04 / Creative"
        }
      ]
    },
    "art": "frame"
  },
  {
    "id": 41,
    "cat": "Creative & Media",
    "arch": "B",
    "name": "Film Production Reel",
    "slug": "film-production-reel",
    "tone": "dark",
    "rShell": 24,
    "rCard": 18,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Director reel twin-stat notch",
    "sections": [
      "Pill Nav",
      "Showreel Stage Hero",
      "3-Up Director Cards",
      "Commercial Grid",
      "Treatment Process",
      "Credits Table",
      "Contact Pass",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Pill Nav",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Showreel Stage Hero",
        "type": "hero-arch",
        "variant": "B",
        "cols": "12-col stack",
        "mobileCols": "1fr",
        "height": 302,
        "notch": "bl + br"
      },
      {
        "title": "3-Up Director Cards",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "Commercial Grid",
        "type": "filmstrip-h",
        "variant": "strip",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "scroll-snap-x",
        "height": 152,
        "notch": "tr"
      },
      {
        "title": "Treatment Process",
        "type": "timeline-steps",
        "variant": "steps",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "1fr",
        "height": 132,
        "notch": "none"
      },
      {
        "title": "Credits Table",
        "type": "table-matrix",
        "variant": "spec",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 158,
        "notch": "none"
      },
      {
        "title": "Contact Pass",
        "type": "pass-overlap",
        "variant": "tilted",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 162,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Commercial films directed with restraint.",
      "lead": "Treatment to 4K master across global directors and sound stages.",
      "cta": "Watch Reel",
      "nav": [
        "Directors",
        "Commercials",
        "Process",
        "Credits"
      ],
      "stats": [
        [
          "4K RAW",
          "Delivery"
        ],
        [
          "9",
          "Directors"
        ]
      ],
      "metrics": [
        [
          "38+",
          "Brands"
        ],
        [
          "6",
          "Cannes Short"
        ],
        [
          "2 wk",
          "Turnaround"
        ],
        [
          "Global",
          "Crew Roster"
        ]
      ],
      "items": [
        "Launch Films",
        "Brand Docs",
        "Product Macro",
        "Sound Design"
      ],
      "tabs": [
        "Launch Films",
        "Brand Docs",
        "Product Macro",
        "Sound Design"
      ],
      "table": [
        [
          "Launch Films",
          "4K RAW · Delivery",
          "Included"
        ],
        [
          "Brand Docs",
          "6 · Cannes Short",
          "Custom"
        ],
        [
          "Product Macro",
          "2 wk · Turnaround",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Launch Films",
          "Step 01"
        ],
        [
          "Brand Docs",
          "Step 02"
        ],
        [
          "Product Macro",
          "Step 03"
        ],
        [
          "Sound Design",
          "Step 04"
        ]
      ],
      "logos": [
        "A24",
        "D&AD",
        "Cannes",
        "It's Nice",
        "Vimeo",
        "Spotify"
      ],
      "swatches": [
        "#121215",
        "#3C3C42",
        "#7C7C84",
        "#C8C8CE",
        "#F2F1ED"
      ],
      "address": "71 Canal St, New York",
      "quote": "Hit every shot on schedule under brutal desert wind.",
      "plan": "Production · Custom",
      "faq": [
        [
          "What rights are included in licensing?",
          "Standard licensing covers web, press, and campaign use with global buyout options."
        ],
        [
          "What is the typical production lead time?",
          "Most shoots and sprints deliver selects in 48 hours and final masters within two weeks."
        ],
        [
          "Can we book a custom retainer?",
          "Quarterly creative retainers lock studio availability and predictable monthly output."
        ]
      ],
      "story": {
        "tag": "Process",
        "heading": "Editorial restraint with sharp detail.",
        "body": "Film Production Reel brings tight art direction, consistent pacing, and archival-grade delivery to every frame and publication."
      },
      "swatchNames": [
        "Ink",
        "Silver",
        "Neutral",
        "Warm Grey",
        "Gallery"
      ],
      "itemMeta": [
        {
          "name": "Launch Films",
          "sub": "4K RAW · Delivery",
          "tag": "01 / Creative"
        },
        {
          "name": "Brand Docs",
          "sub": "9 · Directors",
          "tag": "02 / Creative"
        },
        {
          "name": "Product Macro",
          "sub": "4K RAW · Delivery",
          "tag": "03 / Creative"
        },
        {
          "name": "Sound Design",
          "sub": "9 · Directors",
          "tag": "04 / Creative"
        }
      ]
    },
    "art": "frame"
  },
  {
    "id": 42,
    "cat": "Creative & Media",
    "arch": "D",
    "name": "Editorial Magazine",
    "slug": "editorial-magazine",
    "tone": "light",
    "rShell": 24,
    "rCard": 16,
    "rNotch": 18,
    "gap": 14,
    "cols": 12,
    "widget": "Issue filter + reading progress rail",
    "sections": [
      "Window Masthead",
      "Cover Story Cutout",
      "Dark Issue Band",
      "50/50 Feature Pair",
      "Columnist Grid",
      "Print Subscription",
      "Archive List",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Window Masthead",
        "type": "nav-pill",
        "variant": "masthead",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Cover Story Cutout",
        "type": "hero-arch",
        "variant": "D",
        "cols": "split + dark band",
        "mobileCols": "1fr",
        "height": 294,
        "notch": "tr + bl"
      },
      {
        "title": "Dark Issue Band",
        "type": "dark-band",
        "variant": "invert",
        "cols": "1.4fr 0.6fr",
        "mobileCols": "1fr",
        "height": 96,
        "notch": "none"
      },
      {
        "title": "50/50 Feature Pair",
        "type": "split-50",
        "variant": "even",
        "cols": "1fr 1fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "none"
      },
      {
        "title": "Columnist Grid",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "Print Subscription",
        "type": "pricing-trio",
        "variant": "duo",
        "cols": "1fr 1fr",
        "mobileCols": "1fr",
        "height": 172,
        "notch": "tl"
      },
      {
        "title": "Archive List",
        "type": "rows-list",
        "variant": "index",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 140,
        "notch": "none"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Longform essays published quarterly in print.",
      "lead": "Design criticism, photography portfolios, and archival interviews.",
      "cta": "Subscribe",
      "nav": [
        "Current Issue",
        "Features",
        "Columns",
        "Archive"
      ],
      "stats": [
        [
          "224 pp",
          "Print Issue"
        ],
        [
          "4× yr",
          "Quarterly"
        ]
      ],
      "metrics": [
        [
          "100%",
          "Ad-Free"
        ],
        [
          "Uncoated",
          "120 g Paper"
        ],
        [
          "Web + PDF",
          "Archive Access"
        ],
        [
          "19k",
          "Subscribers"
        ]
      ],
      "items": [
        "Issue 14",
        "Photo Essays",
        "Field Notes",
        "Book Reviews"
      ],
      "tabs": [
        "Issue 14",
        "Photo Essays",
        "Field Notes",
        "Book Reviews"
      ],
      "table": [
        [
          "Issue 14",
          "224 pp · Print Issue",
          "Included"
        ],
        [
          "Photo Essays",
          "Uncoated · 120 g Paper",
          "$64/yr"
        ],
        [
          "Field Notes",
          "Web + PDF · Archive Access",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Issue 14",
          "Step 01"
        ],
        [
          "Photo Essays",
          "Step 02"
        ],
        [
          "Field Notes",
          "Step 03"
        ],
        [
          "Book Reviews",
          "Step 04"
        ]
      ],
      "logos": [
        "A24",
        "D&AD",
        "Cannes",
        "It's Nice",
        "Vimeo",
        "Spotify"
      ],
      "swatches": [
        "#121215",
        "#3C3C42",
        "#7C7C84",
        "#C8C8CE",
        "#F2F1ED"
      ],
      "address": "48 Clerkenwell Rd, London",
      "quote": "The only magazine I actually keep on my shelf.",
      "plan": "Print + Digital · $64/yr",
      "faq": [
        [
          "What rights are included in licensing?",
          "Standard licensing covers web, press, and campaign use with global buyout options."
        ],
        [
          "What is the typical production lead time?",
          "Most shoots and sprints deliver selects in 48 hours and final masters within two weeks."
        ],
        [
          "Can we book a custom retainer?",
          "Quarterly creative retainers lock studio availability and predictable monthly output."
        ]
      ],
      "story": {
        "tag": "Process",
        "heading": "Editorial restraint with sharp detail.",
        "body": "Editorial Magazine brings tight art direction, consistent pacing, and archival-grade delivery to every frame and publication."
      },
      "swatchNames": [
        "Ink",
        "Silver",
        "Neutral",
        "Warm Grey",
        "Gallery"
      ],
      "itemMeta": [
        {
          "name": "Issue 14",
          "sub": "224 pp · Print Issue",
          "tag": "01 / Creative"
        },
        {
          "name": "Photo Essays",
          "sub": "4× yr · Quarterly",
          "tag": "02 / Creative"
        },
        {
          "name": "Field Notes",
          "sub": "224 pp · Print Issue",
          "tag": "03 / Creative"
        },
        {
          "name": "Book Reviews",
          "sub": "4× yr · Quarterly",
          "tag": "04 / Creative"
        }
      ]
    },
    "art": "frame"
  },
  {
    "id": 43,
    "cat": "Finance & Legal",
    "arch": "L",
    "name": "Fintech Wallet Pair",
    "slug": "fintech-wallet-pair",
    "tone": "light",
    "rShell": 26,
    "rCard": 20,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Mirrored web + mobile FX converter",
    "sections": [
      "Pill Nav",
      "Web + Mobile Hero",
      "Instant FX Card",
      "Security Pillars",
      "Card Tiers Trio",
      "Merchant Logos",
      "Compliance FAQ",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Pill Nav",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Web + Mobile Hero",
        "type": "hero-arch",
        "variant": "L",
        "cols": "desktop + mobile",
        "mobileCols": "1fr",
        "height": 296,
        "notch": "both"
      },
      {
        "title": "Instant FX Card",
        "type": "widget-builder",
        "variant": "fx",
        "cols": "1.15fr 0.85fr",
        "mobileCols": "1fr",
        "height": 156,
        "notch": "br"
      },
      {
        "title": "Security Pillars",
        "type": "table-matrix",
        "variant": "spec",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 158,
        "notch": "none"
      },
      {
        "title": "Card Tiers Trio",
        "type": "pricing-trio",
        "variant": "trio",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 172,
        "notch": "tl"
      },
      {
        "title": "Merchant Logos",
        "type": "logo-strip",
        "variant": "mono",
        "cols": "repeat(6, 1fr)",
        "mobileCols": "repeat(3, 1fr)",
        "height": 78,
        "notch": "none"
      },
      {
        "title": "Compliance FAQ",
        "type": "rows-list",
        "variant": "faq",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 140,
        "notch": "none"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Multi-currency accounts at real mid-market.",
      "lead": "Send, hold, and convert 38 currencies with zero hidden markups.",
      "cta": "Open Account",
      "nav": [
        "FX Rates",
        "Cards",
        "Security",
        "FAQ"
      ],
      "stats": [
        [
          "0%",
          "FX Markup"
        ],
        [
          "38",
          "Currencies"
        ]
      ],
      "metrics": [
        [
          "2.4M",
          "Accounts"
        ],
        [
          "FSCS",
          "Protected"
        ],
        [
          "Instant",
          "Card Freeze"
        ],
        [
          "4.8 ★",
          "App Rating"
        ]
      ],
      "items": [
        "USD Account",
        "EUR IBAN",
        "Metal Card",
        "Team Limits"
      ],
      "tabs": [
        "USD Account",
        "EUR IBAN",
        "Metal Card",
        "Team Limits"
      ],
      "table": [
        [
          "USD Account",
          "0% · FX Markup",
          "Included"
        ],
        [
          "EUR IBAN",
          "FSCS · Protected",
          "$15/mo"
        ],
        [
          "Metal Card",
          "Instant · Card Freeze",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "USD Account",
          "Step 01"
        ],
        [
          "EUR IBAN",
          "Step 02"
        ],
        [
          "Metal Card",
          "Step 03"
        ],
        [
          "Team Limits",
          "Step 04"
        ]
      ],
      "logos": [
        "SOC 2 II",
        "FINRA",
        "Deloitte",
        "Stripe",
        "Bloomberg",
        "FT"
      ],
      "swatches": [
        "#12161E",
        "#384152",
        "#7A8496",
        "#CDD3DE",
        "#F4F6F9"
      ],
      "address": "12 Bishopsgate, London",
      "quote": "Saved four figures on our first quarter of supplier wires.",
      "plan": "Metal · $15/mo",
      "faq": [
        [
          "How is sensitive data protected?",
          "All documents live inside encrypted SOC 2 Type II vaults with granular audit logs."
        ],
        [
          "Are fees transparent upfront?",
          "Yes — fixed-fee retainers and flat basis schedules with zero hidden surprise billing."
        ],
        [
          "How fast do advisors respond?",
          "Dedicated partners respond within one business day across email and private channels."
        ]
      ],
      "story": {
        "tag": "Governance",
        "heading": "Clear counsel built for precision.",
        "body": "Fintech Wallet Pair strips away dense jargon so founders and finance leads review numbers, risks, and structures with full confidence."
      },
      "swatchNames": [
        "Navy",
        "Slate Blue",
        "Cool Grey",
        "Frost",
        "Ledger"
      ],
      "itemMeta": [
        {
          "name": "USD Account",
          "sub": "0% · FX Markup",
          "tag": "01 / Finance"
        },
        {
          "name": "EUR IBAN",
          "sub": "38 · Currencies",
          "tag": "02 / Finance"
        },
        {
          "name": "Metal Card",
          "sub": "0% · FX Markup",
          "tag": "03 / Finance"
        },
        {
          "name": "Team Limits",
          "sub": "38 · Currencies",
          "tag": "04 / Finance"
        }
      ]
    },
    "art": "grid"
  },
  {
    "id": 44,
    "cat": "Finance & Legal",
    "arch": "K",
    "name": "Venture Capital Thesis",
    "slug": "venture-capital-thesis",
    "tone": "light",
    "rShell": 24,
    "rCard": 18,
    "rNotch": 18,
    "gap": 14,
    "cols": 12,
    "widget": "Stage/check-size portfolio filter",
    "sections": [
      "Minimal Pill Nav",
      "Thesis Split Hero",
      "3-Square Sectors",
      "Founder Card Trio",
      "Portfolio Table",
      "Partner Notes",
      "Pitch Drawer",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Minimal Pill Nav",
        "type": "nav-pill",
        "variant": "minimal",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Thesis Split Hero",
        "type": "hero-arch",
        "variant": "K",
        "cols": "2-row + 3 tall",
        "mobileCols": "1fr",
        "height": 296,
        "notch": "br"
      },
      {
        "title": "3-Square Sectors",
        "type": "swatch-strip",
        "variant": "trio",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 118,
        "notch": "none"
      },
      {
        "title": "Founder Card Trio",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "Portfolio Table",
        "type": "table-matrix",
        "variant": "spec",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 158,
        "notch": "none"
      },
      {
        "title": "Partner Notes",
        "type": "rows-list",
        "variant": "index",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 140,
        "notch": "none"
      },
      {
        "title": "Pitch Drawer",
        "type": "drawer-cta",
        "variant": "form",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "First-check capital for technical founders.",
      "lead": "Backing developer tools, climate hardware, and applied AI at seed.",
      "cta": "Send Deck",
      "nav": [
        "Thesis",
        "Founders",
        "Portfolio",
        "Pitch"
      ],
      "stats": [
        [
          "$1.5M",
          "Avg Check"
        ],
        [
          "Seed",
          "Lead Focus"
        ]
      ],
      "metrics": [
        [
          "42",
          "Active Cos"
        ],
        [
          "3",
          "GPs Only"
        ],
        [
          "48 hrs",
          "Feedback SLA"
        ],
        [
          "$320M",
          "AUM"
        ]
      ],
      "items": [
        "DevTools",
        "Robotics",
        "Climate Tech",
        "Applied AI"
      ],
      "tabs": [
        "DevTools",
        "Robotics",
        "Climate Tech",
        "Applied AI"
      ],
      "table": [
        [
          "DevTools",
          "$1.5M · Avg Check",
          "Included"
        ],
        [
          "Robotics",
          "3 · GPs Only",
          "$500k–$3M"
        ],
        [
          "Climate Tech",
          "48 hrs · Feedback SLA",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "DevTools",
          "Step 01"
        ],
        [
          "Robotics",
          "Step 02"
        ],
        [
          "Climate Tech",
          "Step 03"
        ],
        [
          "Applied AI",
          "Step 04"
        ]
      ],
      "logos": [
        "SOC 2 II",
        "FINRA",
        "Deloitte",
        "Stripe",
        "Bloomberg",
        "FT"
      ],
      "swatches": [
        "#12161E",
        "#384152",
        "#7A8496",
        "#CDD3DE",
        "#F4F6F9"
      ],
      "address": "2800 Sand Hill Rd, Menlo",
      "quote": "Fastest honest yes we received during our seed round.",
      "plan": "First Check · $500k–$3M",
      "faq": [
        [
          "How is sensitive data protected?",
          "All documents live inside encrypted SOC 2 Type II vaults with granular audit logs."
        ],
        [
          "Are fees transparent upfront?",
          "Yes — fixed-fee retainers and flat basis schedules with zero hidden surprise billing."
        ],
        [
          "How fast do advisors respond?",
          "Dedicated partners respond within one business day across email and private channels."
        ]
      ],
      "story": {
        "tag": "Governance",
        "heading": "Clear counsel built for precision.",
        "body": "Venture Capital Thesis strips away dense jargon so founders and finance leads review numbers, risks, and structures with full confidence."
      },
      "swatchNames": [
        "Navy",
        "Slate Blue",
        "Cool Grey",
        "Frost",
        "Ledger"
      ],
      "itemMeta": [
        {
          "name": "DevTools",
          "sub": "$1.5M · Avg Check",
          "tag": "01 / Finance"
        },
        {
          "name": "Robotics",
          "sub": "Seed · Lead Focus",
          "tag": "02 / Finance"
        },
        {
          "name": "Climate Tech",
          "sub": "$1.5M · Avg Check",
          "tag": "03 / Finance"
        },
        {
          "name": "Applied AI",
          "sub": "Seed · Lead Focus",
          "tag": "04 / Finance"
        }
      ]
    },
    "art": "grid"
  },
  {
    "id": 45,
    "cat": "Finance & Legal",
    "arch": "I",
    "name": "Legal Advisory Frame",
    "slug": "legal-advisory-frame",
    "tone": "light",
    "rShell": 22,
    "rCard": 16,
    "rNotch": 18,
    "gap": 14,
    "cols": 12,
    "widget": "Matter intake scope selector",
    "sections": [
      "Hairline Nav",
      "Window Frame Hero",
      "Practice Areas 2x2",
      "Partner Profiles",
      "Case Briefings",
      "Office Locations",
      "Consult Form",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Hairline Nav",
        "type": "nav-pill",
        "variant": "minimal",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Window Frame Hero",
        "type": "hero-arch",
        "variant": "I",
        "cols": "single framed",
        "mobileCols": "1fr",
        "height": 304,
        "notch": "tl + br"
      },
      {
        "title": "Practice Areas 2x2",
        "type": "bento-2x2",
        "variant": "lead-left",
        "cols": "1.15fr 0.85fr",
        "mobileCols": "1fr",
        "height": 184,
        "notch": "br"
      },
      {
        "title": "Partner Profiles",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "Case Briefings",
        "type": "rows-list",
        "variant": "index",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 140,
        "notch": "none"
      },
      {
        "title": "Office Locations",
        "type": "map-card",
        "variant": "pin",
        "cols": "1.25fr 0.75fr",
        "mobileCols": "1fr",
        "height": 158,
        "notch": "br"
      },
      {
        "title": "Consult Form",
        "type": "drawer-cta",
        "variant": "form",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Commercial counsel written in plain English.",
      "lead": "M&A, IP structuring, and cross-border disputes for growing companies.",
      "cta": "Book Intake",
      "nav": [
        "Practices",
        "Partners",
        "Briefings",
        "Offices"
      ],
      "stats": [
        [
          "3",
          "Offices"
        ],
        [
          "24h",
          "Partner Reply"
        ]
      ],
      "metrics": [
        [
          "$4.2B",
          "Deals Closed"
        ],
        [
          "16",
          "Senior Counsel"
        ],
        [
          "Fixed",
          "Fee Options"
        ],
        [
          "2009",
          "Founded"
        ]
      ],
      "items": [
        "Corporate M&A",
        "IP Strategy",
        "Employment",
        "Arbitration"
      ],
      "tabs": [
        "Corporate M&A",
        "IP Strategy",
        "Employment",
        "Arbitration"
      ],
      "table": [
        [
          "Corporate M&A",
          "3 · Offices",
          "Included"
        ],
        [
          "IP Strategy",
          "16 · Senior Counsel",
          "Custom"
        ],
        [
          "Employment",
          "Fixed · Fee Options",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Corporate M&A",
          "Step 01"
        ],
        [
          "IP Strategy",
          "Step 02"
        ],
        [
          "Employment",
          "Step 03"
        ],
        [
          "Arbitration",
          "Step 04"
        ]
      ],
      "logos": [
        "SOC 2 II",
        "FINRA",
        "Deloitte",
        "Stripe",
        "Bloomberg",
        "FT"
      ],
      "swatches": [
        "#12161E",
        "#384152",
        "#7A8496",
        "#CDD3DE",
        "#F4F6F9"
      ],
      "address": "One Exchange Plaza, NYC",
      "quote": "Drafted terms our counterparty signed without a rewrite.",
      "plan": "Retainer · Custom",
      "faq": [
        [
          "How is sensitive data protected?",
          "All documents live inside encrypted SOC 2 Type II vaults with granular audit logs."
        ],
        [
          "Are fees transparent upfront?",
          "Yes — fixed-fee retainers and flat basis schedules with zero hidden surprise billing."
        ],
        [
          "How fast do advisors respond?",
          "Dedicated partners respond within one business day across email and private channels."
        ]
      ],
      "story": {
        "tag": "Governance",
        "heading": "Clear counsel built for precision.",
        "body": "Legal Advisory Frame strips away dense jargon so founders and finance leads review numbers, risks, and structures with full confidence."
      },
      "swatchNames": [
        "Navy",
        "Slate Blue",
        "Cool Grey",
        "Frost",
        "Ledger"
      ],
      "itemMeta": [
        {
          "name": "Corporate M&A",
          "sub": "3 · Offices",
          "tag": "01 / Finance"
        },
        {
          "name": "IP Strategy",
          "sub": "24h · Partner Reply",
          "tag": "02 / Finance"
        },
        {
          "name": "Employment",
          "sub": "3 · Offices",
          "tag": "03 / Finance"
        },
        {
          "name": "Arbitration",
          "sub": "24h · Partner Reply",
          "tag": "04 / Finance"
        }
      ]
    },
    "art": "grid"
  },
  {
    "id": 46,
    "cat": "Finance & Legal",
    "arch": "J",
    "name": "Tax & Wealth Cockpit",
    "slug": "tax-wealth-cockpit",
    "tone": "light",
    "rShell": 24,
    "rCard": 18,
    "rNotch": 18,
    "gap": 14,
    "cols": 12,
    "widget": "Allocation split circular dial",
    "sections": [
      "Icon Rail",
      "Planning Stage Hero",
      "Allocation Dial Bento",
      "Advisory Tiers",
      "Quarterly Briefs",
      "Security Stack",
      "Book Review",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Icon Rail",
        "type": "nav-pill",
        "variant": "rail",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Planning Stage Hero",
        "type": "hero-arch",
        "variant": "J",
        "cols": "rail + dial",
        "mobileCols": "1fr",
        "height": 300,
        "notch": "tr"
      },
      {
        "title": "Allocation Dial Bento",
        "type": "dial-module",
        "variant": "cockpit",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 156,
        "notch": "tr"
      },
      {
        "title": "Advisory Tiers",
        "type": "pricing-trio",
        "variant": "trio",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 172,
        "notch": "tl"
      },
      {
        "title": "Quarterly Briefs",
        "type": "rows-list",
        "variant": "index",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 140,
        "notch": "none"
      },
      {
        "title": "Security Stack",
        "type": "table-matrix",
        "variant": "spec",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 158,
        "notch": "none"
      },
      {
        "title": "Book Review",
        "type": "drawer-cta",
        "variant": "form",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Unified tax, equity, and portfolio planning.",
      "lead": "Visual asset allocation with quarterly CPA and advisor reviews.",
      "cta": "Book Review",
      "nav": [
        "Allocation",
        "Advisory",
        "Briefs",
        "Security"
      ],
      "stats": [
        [
          "0.25%",
          "Flat Fee"
        ],
        [
          "SOC 2",
          "Vaulted"
        ]
      ],
      "metrics": [
        [
          "$1.8B",
          "Advised"
        ],
        [
          "QSBS",
          "Specialists"
        ],
        [
          "Direct",
          "Indexing"
        ],
        [
          "4× yr",
          "Tax Loss"
        ]
      ],
      "items": [
        "Equity Tax",
        "Estate Plan",
        "Cash Yield",
        "Global Filing"
      ],
      "tabs": [
        "Equity Tax",
        "Estate Plan",
        "Cash Yield",
        "Global Filing"
      ],
      "table": [
        [
          "Equity Tax",
          "0.25% · Flat Fee",
          "Included"
        ],
        [
          "Estate Plan",
          "QSBS · Specialists",
          "$250/mo"
        ],
        [
          "Cash Yield",
          "Direct · Indexing",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Equity Tax",
          "Step 01"
        ],
        [
          "Estate Plan",
          "Step 02"
        ],
        [
          "Cash Yield",
          "Step 03"
        ],
        [
          "Global Filing",
          "Step 04"
        ]
      ],
      "logos": [
        "SOC 2 II",
        "FINRA",
        "Deloitte",
        "Stripe",
        "Bloomberg",
        "FT"
      ],
      "swatches": [
        "#12161E",
        "#384152",
        "#7A8496",
        "#CDD3DE",
        "#F4F6F9"
      ],
      "address": "101 California St, SF",
      "quote": "Found $28k in missed RSU cost-basis adjustments.",
      "plan": "Advisory · $250/mo",
      "faq": [
        [
          "How is sensitive data protected?",
          "All documents live inside encrypted SOC 2 Type II vaults with granular audit logs."
        ],
        [
          "Are fees transparent upfront?",
          "Yes — fixed-fee retainers and flat basis schedules with zero hidden surprise billing."
        ],
        [
          "How fast do advisors respond?",
          "Dedicated partners respond within one business day across email and private channels."
        ]
      ],
      "story": {
        "tag": "Governance",
        "heading": "Clear counsel built for precision.",
        "body": "Tax & Wealth Cockpit strips away dense jargon so founders and finance leads review numbers, risks, and structures with full confidence."
      },
      "swatchNames": [
        "Navy",
        "Slate Blue",
        "Cool Grey",
        "Frost",
        "Ledger"
      ],
      "itemMeta": [
        {
          "name": "Equity Tax",
          "sub": "0.25% · Flat Fee",
          "tag": "01 / Finance"
        },
        {
          "name": "Estate Plan",
          "sub": "SOC 2 · Vaulted",
          "tag": "02 / Finance"
        },
        {
          "name": "Cash Yield",
          "sub": "0.25% · Flat Fee",
          "tag": "03 / Finance"
        },
        {
          "name": "Global Filing",
          "sub": "SOC 2 · Vaulted",
          "tag": "04 / Finance"
        }
      ]
    },
    "art": "grid"
  },
  {
    "id": 47,
    "cat": "Finance & Legal",
    "arch": "C",
    "name": "Crypto Hardware Vault",
    "slug": "crypto-hardware-vault",
    "tone": "dark",
    "rShell": 26,
    "rCard": 18,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Chip spec notch + bundle selector",
    "sections": [
      "Pill Nav",
      "Dual-Notch Device Hero",
      "Security Architecture",
      "Supported Chains",
      "Unboxing Filmstrip",
      "Audit Proof Cards",
      "Buy Drawer",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Pill Nav",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Dual-Notch Device Hero",
        "type": "hero-arch",
        "variant": "C",
        "cols": "full + 2 cutouts",
        "mobileCols": "1fr",
        "height": 308,
        "notch": "tr + br"
      },
      {
        "title": "Security Architecture",
        "type": "bento-2x2",
        "variant": "lead-left",
        "cols": "1.15fr 0.85fr",
        "mobileCols": "1fr",
        "height": 174,
        "notch": "br"
      },
      {
        "title": "Supported Chains",
        "type": "logo-strip",
        "variant": "mono",
        "cols": "repeat(6, 1fr)",
        "mobileCols": "repeat(3, 1fr)",
        "height": 78,
        "notch": "none"
      },
      {
        "title": "Unboxing Filmstrip",
        "type": "filmstrip-h",
        "variant": "strip",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "scroll-snap-x",
        "height": 152,
        "notch": "tr"
      },
      {
        "title": "Audit Proof Cards",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "Buy Drawer",
        "type": "drawer-cta",
        "variant": "form",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Offline cold storage built in machined steel.",
      "lead": "Air-gapped signing, secure element chip, and QR recovery.",
      "cta": "Order Vault",
      "nav": [
        "Security",
        "Chains",
        "Unboxing",
        "Buy"
      ],
      "stats": [
        [
          "EAL6+",
          "Secure Chip"
        ],
        [
          "0",
          "Radios / USB"
        ]
      ],
      "metrics": [
        [
          "40+",
          "Networks"
        ],
        [
          "IP68",
          "Water Sealed"
        ],
        [
          "Open",
          "Firmware"
        ],
        [
          "5 yr",
          "Warranty"
        ]
      ],
      "items": [
        "Vault Core",
        "Steel Seed Plate",
        "Travel Sleeve",
        "Dual Pack"
      ],
      "tabs": [
        "Vault Core",
        "Steel Seed Plate",
        "Travel Sleeve",
        "Dual Pack"
      ],
      "table": [
        [
          "Vault Core",
          "EAL6+ · Secure Chip",
          "Included"
        ],
        [
          "Steel Seed Plate",
          "IP68 · Water Sealed",
          "$189"
        ],
        [
          "Travel Sleeve",
          "Open · Firmware",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Vault Core",
          "Step 01"
        ],
        [
          "Steel Seed Plate",
          "Step 02"
        ],
        [
          "Travel Sleeve",
          "Step 03"
        ],
        [
          "Dual Pack",
          "Step 04"
        ]
      ],
      "logos": [
        "SOC 2 II",
        "FINRA",
        "Deloitte",
        "Stripe",
        "Bloomberg",
        "FT"
      ],
      "swatches": [
        "#12161E",
        "#384152",
        "#7A8496",
        "#CDD3DE",
        "#F4F6F9"
      ],
      "address": "Bahnhofstrasse 42, Zurich",
      "quote": "Solid hardware feel and crystal-clear signing prompts.",
      "plan": "Vault · $189",
      "faq": [
        [
          "How is sensitive data protected?",
          "All documents live inside encrypted SOC 2 Type II vaults with granular audit logs."
        ],
        [
          "Are fees transparent upfront?",
          "Yes — fixed-fee retainers and flat basis schedules with zero hidden surprise billing."
        ],
        [
          "How fast do advisors respond?",
          "Dedicated partners respond within one business day across email and private channels."
        ]
      ],
      "story": {
        "tag": "Governance",
        "heading": "Clear counsel built for precision.",
        "body": "Crypto Hardware Vault strips away dense jargon so founders and finance leads review numbers, risks, and structures with full confidence."
      },
      "swatchNames": [
        "Navy",
        "Slate Blue",
        "Cool Grey",
        "Frost",
        "Ledger"
      ],
      "itemMeta": [
        {
          "name": "Vault Core",
          "sub": "EAL6+ · Secure Chip",
          "tag": "01 / Finance"
        },
        {
          "name": "Steel Seed Plate",
          "sub": "0 · Radios / USB",
          "tag": "02 / Finance"
        },
        {
          "name": "Travel Sleeve",
          "sub": "EAL6+ · Secure Chip",
          "tag": "03 / Finance"
        },
        {
          "name": "Dual Pack",
          "sub": "0 · Radios / USB",
          "tag": "04 / Finance"
        }
      ]
    },
    "art": "grid"
  },
  {
    "id": 48,
    "cat": "Finance & Legal",
    "arch": "F",
    "name": "Insurance Claim Portal",
    "slug": "insurance-claim-portal",
    "tone": "light",
    "rShell": 24,
    "rCard": 18,
    "rNotch": 18,
    "gap": 14,
    "cols": 12,
    "widget": "8-policy category quick rail",
    "sections": [
      "Detached Pill Bar",
      "Split Policy Hero",
      "8-Category Icon Rail",
      "Claim Tracker Card",
      "Coverage Compare",
      "FAQ Accordion",
      "Support Dock",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Detached Pill Bar",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Split Policy Hero",
        "type": "hero-arch",
        "variant": "F",
        "cols": "split + 8-rail",
        "mobileCols": "1fr",
        "height": 282,
        "notch": "tr + bl"
      },
      {
        "title": "8-Category Icon Rail",
        "type": "rail-8",
        "variant": "icons",
        "cols": "repeat(8, 1fr)",
        "mobileCols": "repeat(4, 1fr)",
        "height": 50,
        "notch": "none"
      },
      {
        "title": "Claim Tracker Card",
        "type": "widget-builder",
        "variant": "tracker",
        "cols": "1.15fr 0.85fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Coverage Compare",
        "type": "table-matrix",
        "variant": "spec",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 158,
        "notch": "none"
      },
      {
        "title": "FAQ Accordion",
        "type": "rows-list",
        "variant": "faq",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 140,
        "notch": "none"
      },
      {
        "title": "Support Dock",
        "type": "cta-portal",
        "variant": "inverted",
        "cols": "1.4fr 0.6fr",
        "mobileCols": "1fr",
        "height": 132,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Instant claims across eight policy lines.",
      "lead": "Track payouts live with plain-language coverage comparisons.",
      "cta": "Get Quote",
      "nav": [
        "Policies",
        "Claims",
        "Compare",
        "Support"
      ],
      "stats": [
        [
          "4 min",
          "Avg Claim"
        ],
        [
          "8",
          "Policy Lines"
        ]
      ],
      "metrics": [
        [
          "99.2%",
          "Paid On-Time"
        ],
        [
          "24/7",
          "Adjusters"
        ],
        [
          "A+",
          "Rated Carrier"
        ],
        [
          "Zero",
          "Paper Forms"
        ]
      ],
      "items": [
        "Home",
        "Auto",
        "Travel",
        "Health"
      ],
      "tabs": [
        "Home",
        "Auto",
        "Travel",
        "Health"
      ],
      "table": [
        [
          "Home",
          "4 min · Avg Claim",
          "Included"
        ],
        [
          "Auto",
          "24/7 · Adjusters",
          "$78/mo"
        ],
        [
          "Travel",
          "A+ · Rated Carrier",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Home",
          "Step 01"
        ],
        [
          "Auto",
          "Step 02"
        ],
        [
          "Travel",
          "Step 03"
        ],
        [
          "Health",
          "Step 04"
        ]
      ],
      "logos": [
        "SOC 2 II",
        "FINRA",
        "Deloitte",
        "Stripe",
        "Bloomberg",
        "FT"
      ],
      "swatches": [
        "#12161E",
        "#384152",
        "#7A8496",
        "#CDD3DE",
        "#F4F6F9"
      ],
      "address": "175 W Jackson, Chicago",
      "quote": "Filed a storm claim from my phone; settled in two days.",
      "plan": "Bundle · $78/mo",
      "faq": [
        [
          "How is sensitive data protected?",
          "All documents live inside encrypted SOC 2 Type II vaults with granular audit logs."
        ],
        [
          "Are fees transparent upfront?",
          "Yes — fixed-fee retainers and flat basis schedules with zero hidden surprise billing."
        ],
        [
          "How fast do advisors respond?",
          "Dedicated partners respond within one business day across email and private channels."
        ]
      ],
      "story": {
        "tag": "Governance",
        "heading": "Clear counsel built for precision.",
        "body": "Insurance Claim Portal strips away dense jargon so founders and finance leads review numbers, risks, and structures with full confidence."
      },
      "swatchNames": [
        "Navy",
        "Slate Blue",
        "Cool Grey",
        "Frost",
        "Ledger"
      ],
      "itemMeta": [
        {
          "name": "Home",
          "sub": "4 min · Avg Claim",
          "tag": "01 / Finance"
        },
        {
          "name": "Auto",
          "sub": "8 · Policy Lines",
          "tag": "02 / Finance"
        },
        {
          "name": "Travel",
          "sub": "4 min · Avg Claim",
          "tag": "03 / Finance"
        },
        {
          "name": "Health",
          "sub": "8 · Policy Lines",
          "tag": "04 / Finance"
        }
      ]
    },
    "art": "grid"
  },
  {
    "id": 49,
    "cat": "Industrial & Mobility",
    "arch": "J",
    "name": "EV Mobility Cockpit",
    "slug": "ev-mobility-cockpit",
    "tone": "dark",
    "rShell": 24,
    "rCard": 18,
    "rNotch": 20,
    "gap": 12,
    "cols": 12,
    "widget": "Circular range & charge-cost dial",
    "sections": [
      "Vertical Icon Rail",
      "Vehicle Stage Hero",
      "Range Dial Bento",
      "Trim Comparison",
      "Charging Map Card",
      "Safety Metrics",
      "Test Ride Pass",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Vertical Icon Rail",
        "type": "nav-pill",
        "variant": "rail",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Vehicle Stage Hero",
        "type": "hero-arch",
        "variant": "J",
        "cols": "rail + dial",
        "mobileCols": "1fr",
        "height": 300,
        "notch": "tr"
      },
      {
        "title": "Range Dial Bento",
        "type": "dial-module",
        "variant": "cockpit",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 156,
        "notch": "tr"
      },
      {
        "title": "Trim Comparison",
        "type": "table-matrix",
        "variant": "spec",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 158,
        "notch": "none"
      },
      {
        "title": "Charging Map Card",
        "type": "map-card",
        "variant": "pin",
        "cols": "1.25fr 0.75fr",
        "mobileCols": "1fr",
        "height": 158,
        "notch": "br"
      },
      {
        "title": "Safety Metrics",
        "type": "kpi-matrix",
        "variant": "spark",
        "cols": "1.3fr 0.7fr",
        "mobileCols": "1fr",
        "height": 146,
        "notch": "bl"
      },
      {
        "title": "Test Ride Pass",
        "type": "pass-overlap",
        "variant": "tilted",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 162,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Long-range electric architecture built simply.",
      "lead": "620 km WLTP range, 18-minute charging, and over-the-air telemetry.",
      "cta": "Book Test Ride",
      "nav": [
        "Range",
        "Trims",
        "Charging",
        "Safety"
      ],
      "stats": [
        [
          "620 km",
          "WLTP Range"
        ],
        [
          "18 min",
          "10–80% Charge"
        ]
      ],
      "metrics": [
        [
          "3.4 s",
          "0–100 km/h"
        ],
        [
          "0.21 Cd",
          "Drag Coeff."
        ],
        [
          "5 ★",
          "Euro NCAP"
        ],
        [
          "8 yr",
          "Battery"
        ]
      ],
      "items": [
        "Standard RWD",
        "Long Range",
        "Dual AWD",
        "Fleet Spec"
      ],
      "tabs": [
        "Standard RWD",
        "Long Range",
        "Dual AWD",
        "Fleet Spec"
      ],
      "table": [
        [
          "Standard RWD",
          "620 km · WLTP Range",
          "Included"
        ],
        [
          "Long Range",
          "0.21 Cd · Drag Coeff.",
          "From $44,900"
        ],
        [
          "Dual AWD",
          "5 ★ · Euro NCAP",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Standard RWD",
          "Step 01"
        ],
        [
          "Long Range",
          "Step 02"
        ],
        [
          "Dual AWD",
          "Step 03"
        ],
        [
          "Fleet Spec",
          "Step 04"
        ]
      ],
      "logos": [
        "ISO 9001",
        "TÜV",
        "UL",
        "CE Mark",
        "Bosch",
        "Siemens"
      ],
      "swatches": [
        "#15171A",
        "#3F454C",
        "#7B828A",
        "#C8CDD2",
        "#F2F4F5"
      ],
      "address": "Lindholmspiren 5, Gothenburg",
      "quote": "Range display stayed within two percent on winter highways.",
      "plan": "From $44,900",
      "faq": [
        [
          "What tolerances and standards apply?",
          "All units ship certified to applicable ISO standards with serialized QA inspection logs."
        ],
        [
          "What are standard lead times?",
          "Samples and pilot runs ship in 14–18 days with scheduled freight dispatch worldwide."
        ],
        [
          "Is warranty and field service included?",
          "Comprehensive multi-year hardware warranties include remote diagnostics and spare kits."
        ]
      ],
      "story": {
        "tag": "Engineering",
        "heading": "Precision tolerances, tested end-to-end.",
        "body": "EV Mobility Cockpit unites clean industrial architecture with verifiable telemetry, durable materials, and predictable service life."
      },
      "swatchNames": [
        "Carbon",
        "Titanium",
        "Alloy",
        "Anodized",
        "Clean"
      ],
      "itemMeta": [
        {
          "name": "Standard RWD",
          "sub": "620 km · WLTP Range",
          "tag": "01 / Industrial"
        },
        {
          "name": "Long Range",
          "sub": "18 min · 10–80% Charge",
          "tag": "02 / Industrial"
        },
        {
          "name": "Dual AWD",
          "sub": "620 km · WLTP Range",
          "tag": "03 / Industrial"
        },
        {
          "name": "Fleet Spec",
          "sub": "18 min · 10–80% Charge",
          "tag": "04 / Industrial"
        }
      ]
    },
    "art": "cad"
  },
  {
    "id": 50,
    "cat": "Industrial & Mobility",
    "arch": "J",
    "name": "Precision Mould Grid",
    "slug": "precision-mould-grid",
    "tone": "light",
    "rShell": 22,
    "rCard": 16,
    "rNotch": 18,
    "gap": 12,
    "cols": 12,
    "widget": "MOQ & cycle-time tonnage dial",
    "sections": [
      "Left Spec Rail",
      "Factory Stage Hero",
      "Tonnage Gauge Module",
      "Catalogue 2x2",
      "Quality Certifications",
      "Sector Matrix",
      "RFQ Drawer",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Left Spec Rail",
        "type": "nav-pill",
        "variant": "rail",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Factory Stage Hero",
        "type": "hero-arch",
        "variant": "J",
        "cols": "rail + dial",
        "mobileCols": "1fr",
        "height": 300,
        "notch": "tr"
      },
      {
        "title": "Tonnage Gauge Module",
        "type": "dial-module",
        "variant": "cockpit",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 156,
        "notch": "tr"
      },
      {
        "title": "Catalogue 2x2",
        "type": "bento-2x2",
        "variant": "lead-left",
        "cols": "1.15fr 0.85fr",
        "mobileCols": "1fr",
        "height": 184,
        "notch": "br"
      },
      {
        "title": "Quality Certifications",
        "type": "logo-strip",
        "variant": "mono",
        "cols": "repeat(6, 1fr)",
        "mobileCols": "repeat(3, 1fr)",
        "height": 78,
        "notch": "none"
      },
      {
        "title": "Sector Matrix",
        "type": "table-matrix",
        "variant": "spec",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 158,
        "notch": "none"
      },
      {
        "title": "RFQ Drawer",
        "type": "drawer-cta",
        "variant": "form",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Precision steel moulds held to 0.02 mm.",
      "lead": "CNC tooling, multi-cavity injection, and rapid T1 sampling.",
      "cta": "Request RFQ",
      "nav": [
        "Tonnage",
        "Catalogue",
        "Certs",
        "RFQ"
      ],
      "stats": [
        [
          "0.02 mm",
          "Tolerance"
        ],
        [
          "18 days",
          "T1 Sample"
        ]
      ],
      "metrics": [
        [
          "1,200 t",
          "Max Press"
        ],
        [
          "ISO 9001",
          "Certified"
        ],
        [
          "500k",
          "Shot Guarantee"
        ],
        [
          "24/7",
          "Lights-Out"
        ]
      ],
      "items": [
        "Medical Mold",
        "EV Housing",
        "Optics Cavity",
        "Insert Tool"
      ],
      "tabs": [
        "Medical Mold",
        "EV Housing",
        "Optics Cavity",
        "Insert Tool"
      ],
      "table": [
        [
          "Medical Mold",
          "0.02 mm · Tolerance",
          "Included"
        ],
        [
          "EV Housing",
          "ISO 9001 · Certified",
          "24h Quote"
        ],
        [
          "Optics Cavity",
          "500k · Shot Guarantee",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Medical Mold",
          "Step 01"
        ],
        [
          "EV Housing",
          "Step 02"
        ],
        [
          "Optics Cavity",
          "Step 03"
        ],
        [
          "Insert Tool",
          "Step 04"
        ]
      ],
      "logos": [
        "ISO 9001",
        "TÜV",
        "UL",
        "CE Mark",
        "Bosch",
        "Siemens"
      ],
      "swatches": [
        "#15171A",
        "#3F454C",
        "#7B828A",
        "#C8CDD2",
        "#F2F4F5"
      ],
      "address": "300 Industrial Park, Stuttgart",
      "quote": "Hit dimensional spec on the very first T1 shot.",
      "plan": "RFQ · 24h Quote",
      "faq": [
        [
          "What tolerances and standards apply?",
          "All units ship certified to applicable ISO standards with serialized QA inspection logs."
        ],
        [
          "What are standard lead times?",
          "Samples and pilot runs ship in 14–18 days with scheduled freight dispatch worldwide."
        ],
        [
          "Is warranty and field service included?",
          "Comprehensive multi-year hardware warranties include remote diagnostics and spare kits."
        ]
      ],
      "story": {
        "tag": "Engineering",
        "heading": "Precision tolerances, tested end-to-end.",
        "body": "Precision Mould Grid unites clean industrial architecture with verifiable telemetry, durable materials, and predictable service life."
      },
      "swatchNames": [
        "Carbon",
        "Titanium",
        "Alloy",
        "Anodized",
        "Clean"
      ],
      "itemMeta": [
        {
          "name": "Medical Mold",
          "sub": "0.02 mm · Tolerance",
          "tag": "01 / Industrial"
        },
        {
          "name": "EV Housing",
          "sub": "18 days · T1 Sample",
          "tag": "02 / Industrial"
        },
        {
          "name": "Optics Cavity",
          "sub": "0.02 mm · Tolerance",
          "tag": "03 / Industrial"
        },
        {
          "name": "Insert Tool",
          "sub": "18 days · T1 Sample",
          "tag": "04 / Industrial"
        }
      ]
    },
    "art": "cad"
  },
  {
    "id": 51,
    "cat": "Industrial & Mobility",
    "arch": "I",
    "name": "Robotics Blueprint",
    "slug": "robotics-blueprint",
    "tone": "dark",
    "rShell": 22,
    "rCard": 16,
    "rNotch": 18,
    "gap": 12,
    "cols": 12,
    "widget": "Payload vs cycle telemetry frame",
    "sections": [
      "Mark-Notch Nav",
      "CAD Window Hero",
      "Spec Matrix Bento",
      "SDK Integration",
      "Field Deployments",
      "Safety Standard",
      "Demo Form",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Mark-Notch Nav",
        "type": "nav-pill",
        "variant": "mark",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "tl"
      },
      {
        "title": "CAD Window Hero",
        "type": "hero-arch",
        "variant": "I",
        "cols": "single framed",
        "mobileCols": "1fr",
        "height": 304,
        "notch": "tl + br"
      },
      {
        "title": "Spec Matrix Bento",
        "type": "table-matrix",
        "variant": "spec",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 158,
        "notch": "none"
      },
      {
        "title": "SDK Integration",
        "type": "widget-builder",
        "variant": "tree",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 156,
        "notch": "none"
      },
      {
        "title": "Field Deployments",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "Safety Standard",
        "type": "split-media",
        "variant": "normal",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 152,
        "notch": "br"
      },
      {
        "title": "Demo Form",
        "type": "drawer-cta",
        "variant": "form",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Autonomous arms tuned for tight assembly cells.",
      "lead": "Sub-millimeter repeatability with ROS 2 SDK and live telemetry.",
      "cta": "Request Demo",
      "nav": [
        "Specs",
        "SDK",
        "Deploys",
        "Safety"
      ],
      "stats": [
        [
          "±0.03 mm",
          "Repeat Acc."
        ],
        [
          "18 kg",
          "Max Payload"
        ]
      ],
      "metrics": [
        [
          "1.4 m",
          "Reach Radius"
        ],
        [
          "ISO 10218",
          "Cobot Safe"
        ],
        [
          "ROS 2",
          "Native API"
        ],
        [
          "60k h",
          "MTBF"
        ]
      ],
      "items": [
        "Cell Unit A",
        "Vision Kit",
        "Gripper Suite",
        "Fleet OS"
      ],
      "tabs": [
        "Cell Unit A",
        "Vision Kit",
        "Gripper Suite",
        "Fleet OS"
      ],
      "table": [
        [
          "Cell Unit A",
          "±0.03 mm · Repeat Acc.",
          "Included"
        ],
        [
          "Vision Kit",
          "ISO 10218 · Cobot Safe",
          "$1,950/mo"
        ],
        [
          "Gripper Suite",
          "ROS 2 · Native API",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Cell Unit A",
          "Step 01"
        ],
        [
          "Vision Kit",
          "Step 02"
        ],
        [
          "Gripper Suite",
          "Step 03"
        ],
        [
          "Fleet OS",
          "Step 04"
        ]
      ],
      "logos": [
        "ISO 9001",
        "TÜV",
        "UL",
        "CE Mark",
        "Bosch",
        "Siemens"
      ],
      "swatches": [
        "#15171A",
        "#3F454C",
        "#7B828A",
        "#C8CDD2",
        "#F2F4F5"
      ],
      "address": "4500 Great America, Santa Clara",
      "quote": "Cut line changeover from two hours to twelve minutes.",
      "plan": "Lease · $1,950/mo",
      "faq": [
        [
          "What tolerances and standards apply?",
          "All units ship certified to applicable ISO standards with serialized QA inspection logs."
        ],
        [
          "What are standard lead times?",
          "Samples and pilot runs ship in 14–18 days with scheduled freight dispatch worldwide."
        ],
        [
          "Is warranty and field service included?",
          "Comprehensive multi-year hardware warranties include remote diagnostics and spare kits."
        ]
      ],
      "story": {
        "tag": "Engineering",
        "heading": "Precision tolerances, tested end-to-end.",
        "body": "Robotics Blueprint unites clean industrial architecture with verifiable telemetry, durable materials, and predictable service life."
      },
      "swatchNames": [
        "Carbon",
        "Titanium",
        "Alloy",
        "Anodized",
        "Clean"
      ],
      "itemMeta": [
        {
          "name": "Cell Unit A",
          "sub": "±0.03 mm · Repeat Acc.",
          "tag": "01 / Industrial"
        },
        {
          "name": "Vision Kit",
          "sub": "18 kg · Max Payload",
          "tag": "02 / Industrial"
        },
        {
          "name": "Gripper Suite",
          "sub": "±0.03 mm · Repeat Acc.",
          "tag": "03 / Industrial"
        },
        {
          "name": "Fleet OS",
          "sub": "18 kg · Max Payload",
          "tag": "04 / Industrial"
        }
      ]
    },
    "art": "cad"
  },
  {
    "id": 52,
    "cat": "Industrial & Mobility",
    "arch": "J",
    "name": "Solar Yield Dial",
    "slug": "solar-yield-dial",
    "tone": "light",
    "rShell": 26,
    "rCard": 18,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Roof kW annual savings dial",
    "sections": [
      "Vertical Rail",
      "Roof Split Hero",
      "Yield Dial Calculator",
      "Inverter Specs",
      "Install Filmstrip",
      "Subsidy Table",
      "Site Survey",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Vertical Rail",
        "type": "nav-pill",
        "variant": "rail",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Roof Split Hero",
        "type": "hero-arch",
        "variant": "J",
        "cols": "rail + dial",
        "mobileCols": "1fr",
        "height": 300,
        "notch": "tr"
      },
      {
        "title": "Yield Dial Calculator",
        "type": "dial-module",
        "variant": "cockpit",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 156,
        "notch": "tr"
      },
      {
        "title": "Inverter Specs",
        "type": "bento-2x2",
        "variant": "lead-left",
        "cols": "1.15fr 0.85fr",
        "mobileCols": "1fr",
        "height": 176,
        "notch": "br"
      },
      {
        "title": "Install Filmstrip",
        "type": "filmstrip-h",
        "variant": "strip",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "scroll-snap-x",
        "height": 152,
        "notch": "tr"
      },
      {
        "title": "Subsidy Table",
        "type": "table-matrix",
        "variant": "spec",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 158,
        "notch": "none"
      },
      {
        "title": "Site Survey",
        "type": "drawer-cta",
        "variant": "form",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Rooftop solar engineered for real yield.",
      "lead": "Calculate roof kW, annual savings, and battery payback instantly.",
      "cta": "Size Your Roof",
      "nav": [
        "Yield Calc",
        "Inverter",
        "Installs",
        "Survey"
      ],
      "stats": [
        [
          "12.4 kW",
          "Avg System"
        ],
        [
          "5.8 yr",
          "Payback"
        ]
      ],
      "metrics": [
        [
          "25 yr",
          "Output SLA"
        ],
        [
          "98.1%",
          "Inverter Eff."
        ],
        [
          "14 kWh",
          "Home Battery"
        ],
        [
          "1 day",
          "Install"
        ]
      ],
      "items": [
        "Matte Panels",
        "Micro Inverter",
        "Home Battery",
        "EV Charger"
      ],
      "tabs": [
        "Matte Panels",
        "Micro Inverter",
        "Home Battery",
        "EV Charger"
      ],
      "table": [
        [
          "Matte Panels",
          "12.4 kW · Avg System",
          "Included"
        ],
        [
          "Micro Inverter",
          "98.1% · Inverter Eff.",
          "$14,800"
        ],
        [
          "Home Battery",
          "14 kWh · Home Battery",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Matte Panels",
          "Step 01"
        ],
        [
          "Micro Inverter",
          "Step 02"
        ],
        [
          "Home Battery",
          "Step 03"
        ],
        [
          "EV Charger",
          "Step 04"
        ]
      ],
      "logos": [
        "ISO 9001",
        "TÜV",
        "UL",
        "CE Mark",
        "Bosch",
        "Siemens"
      ],
      "swatches": [
        "#15171A",
        "#3F454C",
        "#7B828A",
        "#C8CDD2",
        "#F2F4F5"
      ],
      "address": "1200 E 6th St, Austin",
      "quote": "Production tracked within three percent of the model.",
      "plan": "Turnkey · $14,800",
      "faq": [
        [
          "What tolerances and standards apply?",
          "All units ship certified to applicable ISO standards with serialized QA inspection logs."
        ],
        [
          "What are standard lead times?",
          "Samples and pilot runs ship in 14–18 days with scheduled freight dispatch worldwide."
        ],
        [
          "Is warranty and field service included?",
          "Comprehensive multi-year hardware warranties include remote diagnostics and spare kits."
        ]
      ],
      "story": {
        "tag": "Engineering",
        "heading": "Precision tolerances, tested end-to-end.",
        "body": "Solar Yield Dial unites clean industrial architecture with verifiable telemetry, durable materials, and predictable service life."
      },
      "swatchNames": [
        "Carbon",
        "Titanium",
        "Alloy",
        "Anodized",
        "Clean"
      ],
      "itemMeta": [
        {
          "name": "Matte Panels",
          "sub": "12.4 kW · Avg System",
          "tag": "01 / Industrial"
        },
        {
          "name": "Micro Inverter",
          "sub": "5.8 yr · Payback",
          "tag": "02 / Industrial"
        },
        {
          "name": "Home Battery",
          "sub": "12.4 kW · Avg System",
          "tag": "03 / Industrial"
        },
        {
          "name": "EV Charger",
          "sub": "5.8 yr · Payback",
          "tag": "04 / Industrial"
        }
      ]
    },
    "art": "cad"
  },
  {
    "id": 53,
    "cat": "Industrial & Mobility",
    "arch": "F",
    "name": "Logistics Fleet Rail",
    "slug": "logistics-fleet-rail",
    "tone": "light",
    "rShell": 22,
    "rCard": 16,
    "rNotch": 18,
    "gap": 12,
    "cols": 12,
    "widget": "8-route corridor chip rail + quote",
    "sections": [
      "Tracking Pill Bar",
      "Fleet Split Hero",
      "8-Route Corridor Rail",
      "Transit Estimator",
      "Warehouse Grid",
      "SLA Benchmarks",
      "RFQ Form",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Tracking Pill Bar",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Fleet Split Hero",
        "type": "hero-arch",
        "variant": "F",
        "cols": "split + 8-rail",
        "mobileCols": "1fr",
        "height": 282,
        "notch": "tr + bl"
      },
      {
        "title": "8-Route Corridor Rail",
        "type": "rail-8",
        "variant": "icons",
        "cols": "repeat(8, 1fr)",
        "mobileCols": "repeat(4, 1fr)",
        "height": 50,
        "notch": "none"
      },
      {
        "title": "Transit Estimator",
        "type": "widget-builder",
        "variant": "tracker",
        "cols": "1.15fr 0.85fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Warehouse Grid",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "SLA Benchmarks",
        "type": "kpi-matrix",
        "variant": "spark",
        "cols": "1.3fr 0.7fr",
        "mobileCols": "1fr",
        "height": 146,
        "notch": "bl"
      },
      {
        "title": "RFQ Form",
        "type": "drawer-cta",
        "variant": "form",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Predictable freight across eight trade lanes.",
      "lead": "Instant pallet quotes, live GPS containers, and customs clearance.",
      "cta": "Quote Shipment",
      "nav": [
        "Corridors",
        "Estimator",
        "Hubs",
        "RFQ"
      ],
      "stats": [
        [
          "8",
          "Trade Lanes"
        ],
        [
          "98.6%",
          "On-Time"
        ]
      ],
      "metrics": [
        [
          "42",
          "Partner Hubs"
        ],
        [
          "API",
          "EDI Native"
        ],
        [
          "48h",
          "Customs Avg"
        ],
        [
          "CO₂",
          "Per-Lane Track"
        ]
      ],
      "items": [
        "Air Express",
        "Ocean LCL",
        "Cross-Border",
        "Cold Chain"
      ],
      "tabs": [
        "Air Express",
        "Ocean LCL",
        "Cross-Border",
        "Cold Chain"
      ],
      "table": [
        [
          "Air Express",
          "8 · Trade Lanes",
          "Included"
        ],
        [
          "Ocean LCL",
          "API · EDI Native",
          "Custom"
        ],
        [
          "Cross-Border",
          "48h · Customs Avg",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Air Express",
          "Step 01"
        ],
        [
          "Ocean LCL",
          "Step 02"
        ],
        [
          "Cross-Border",
          "Step 03"
        ],
        [
          "Cold Chain",
          "Step 04"
        ]
      ],
      "logos": [
        "ISO 9001",
        "TÜV",
        "UL",
        "CE Mark",
        "Bosch",
        "Siemens"
      ],
      "swatches": [
        "#15171A",
        "#3F454C",
        "#7B828A",
        "#C8CDD2",
        "#F2F4F5"
      ],
      "address": "Port Way 18, Rotterdam",
      "quote": "Saved two full transit days on EU-to-Midwest pallets.",
      "plan": "Enterprise · Custom",
      "faq": [
        [
          "What tolerances and standards apply?",
          "All units ship certified to applicable ISO standards with serialized QA inspection logs."
        ],
        [
          "What are standard lead times?",
          "Samples and pilot runs ship in 14–18 days with scheduled freight dispatch worldwide."
        ],
        [
          "Is warranty and field service included?",
          "Comprehensive multi-year hardware warranties include remote diagnostics and spare kits."
        ]
      ],
      "story": {
        "tag": "Engineering",
        "heading": "Precision tolerances, tested end-to-end.",
        "body": "Logistics Fleet Rail unites clean industrial architecture with verifiable telemetry, durable materials, and predictable service life."
      },
      "swatchNames": [
        "Carbon",
        "Titanium",
        "Alloy",
        "Anodized",
        "Clean"
      ],
      "itemMeta": [
        {
          "name": "Air Express",
          "sub": "8 · Trade Lanes",
          "tag": "01 / Industrial"
        },
        {
          "name": "Ocean LCL",
          "sub": "98.6% · On-Time",
          "tag": "02 / Industrial"
        },
        {
          "name": "Cross-Border",
          "sub": "8 · Trade Lanes",
          "tag": "03 / Industrial"
        },
        {
          "name": "Cold Chain",
          "sub": "98.6% · On-Time",
          "tag": "04 / Industrial"
        }
      ]
    },
    "art": "cad"
  },
  {
    "id": 54,
    "cat": "Industrial & Mobility",
    "arch": "B",
    "name": "Auto Detailing Stage",
    "slug": "auto-detailing-stage",
    "tone": "dark",
    "rShell": 24,
    "rCard": 18,
    "rNotch": 18,
    "gap": 14,
    "cols": 12,
    "widget": "Vehicle class package twin chips",
    "sections": [
      "Pill Nav",
      "Twin-Chip Gloss Hero",
      "3-Up Service Cards",
      "Before/After Strip",
      "Coating Warranty",
      "Booking Slots",
      "FAQ",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Pill Nav",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Twin-Chip Gloss Hero",
        "type": "hero-arch",
        "variant": "B",
        "cols": "12-col stack",
        "mobileCols": "1fr",
        "height": 302,
        "notch": "bl + br"
      },
      {
        "title": "3-Up Service Cards",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "Before/After Strip",
        "type": "filmstrip-h",
        "variant": "compare",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "scroll-snap-x",
        "height": 152,
        "notch": "tr"
      },
      {
        "title": "Coating Warranty",
        "type": "table-matrix",
        "variant": "spec",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 158,
        "notch": "none"
      },
      {
        "title": "Booking Slots",
        "type": "drawer-cta",
        "variant": "form",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "FAQ",
        "type": "rows-list",
        "variant": "faq",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 140,
        "notch": "none"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Multi-stage paint correction and ceramic.",
      "lead": "Dust-controlled bay, thickness readings, and 7-year gloss warranty.",
      "cta": "Book Bay",
      "nav": [
        "Services",
        "Gallery",
        "Warranty",
        "Slots"
      ],
      "stats": [
        [
          "7 yr",
          "Ceramic Coat"
        ],
        [
          "98%",
          "Swirl Gone"
        ]
      ],
      "metrics": [
        [
          "HEPA",
          "Clean Bay"
        ],
        [
          "12 μm",
          "Gauge Logged"
        ],
        [
          "PPF",
          "Edge Wrapped"
        ],
        [
          "48 h",
          "Cure Time"
        ]
      ],
      "items": [
        "One-Step Polish",
        "Full Ceramic",
        "Front PPF",
        "Interior Care"
      ],
      "tabs": [
        "One-Step Polish",
        "Full Ceramic",
        "Front PPF",
        "Interior Care"
      ],
      "table": [
        [
          "One-Step Polish",
          "7 yr · Ceramic Coat",
          "Included"
        ],
        [
          "Full Ceramic",
          "12 μm · Gauge Logged",
          "$1,150"
        ],
        [
          "Front PPF",
          "PPF · Edge Wrapped",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "One-Step Polish",
          "Step 01"
        ],
        [
          "Full Ceramic",
          "Step 02"
        ],
        [
          "Front PPF",
          "Step 03"
        ],
        [
          "Interior Care",
          "Step 04"
        ]
      ],
      "logos": [
        "ISO 9001",
        "TÜV",
        "UL",
        "CE Mark",
        "Bosch",
        "Siemens"
      ],
      "swatches": [
        "#15171A",
        "#3F454C",
        "#7B828A",
        "#C8CDD2",
        "#F2F4F5"
      ],
      "address": "4110 Scottsdale Rd, Phoenix",
      "quote": "Deep liquid gloss under noon sun with zero holograms.",
      "plan": "Ceramic · $1,150",
      "faq": [
        [
          "What tolerances and standards apply?",
          "All units ship certified to applicable ISO standards with serialized QA inspection logs."
        ],
        [
          "What are standard lead times?",
          "Samples and pilot runs ship in 14–18 days with scheduled freight dispatch worldwide."
        ],
        [
          "Is warranty and field service included?",
          "Comprehensive multi-year hardware warranties include remote diagnostics and spare kits."
        ]
      ],
      "story": {
        "tag": "Engineering",
        "heading": "Precision tolerances, tested end-to-end.",
        "body": "Auto Detailing Stage unites clean industrial architecture with verifiable telemetry, durable materials, and predictable service life."
      },
      "swatchNames": [
        "Carbon",
        "Titanium",
        "Alloy",
        "Anodized",
        "Clean"
      ],
      "itemMeta": [
        {
          "name": "One-Step Polish",
          "sub": "7 yr · Ceramic Coat",
          "tag": "01 / Industrial"
        },
        {
          "name": "Full Ceramic",
          "sub": "98% · Swirl Gone",
          "tag": "02 / Industrial"
        },
        {
          "name": "Front PPF",
          "sub": "7 yr · Ceramic Coat",
          "tag": "03 / Industrial"
        },
        {
          "name": "Interior Care",
          "sub": "98% · Swirl Gone",
          "tag": "04 / Industrial"
        }
      ]
    },
    "art": "cad"
  },
  {
    "id": 55,
    "cat": "Events & Education",
    "arch": "E",
    "name": "EdTech Cohort Academy",
    "slug": "edtech-cohort-academy",
    "tone": "light",
    "rShell": 26,
    "rCard": 18,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Tilted cohort seat pass + syllabus",
    "sections": [
      "Pill Nav",
      "3-Tile Instructor Hero",
      "Seat Pass Overlap",
      "Week-by-Week Bento",
      "Alumni Projects",
      "Outcome Metrics",
      "Apply Drawer",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Pill Nav",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "3-Tile Instructor Hero",
        "type": "hero-arch",
        "variant": "E",
        "cols": "3-up + pass",
        "mobileCols": "1fr",
        "height": 290,
        "notch": "br"
      },
      {
        "title": "Seat Pass Overlap",
        "type": "pass-overlap",
        "variant": "tilted",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 162,
        "notch": "br"
      },
      {
        "title": "Week-by-Week Bento",
        "type": "timeline-steps",
        "variant": "steps",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "1fr",
        "height": 132,
        "notch": "none"
      },
      {
        "title": "Alumni Projects",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "Outcome Metrics",
        "type": "kpi-matrix",
        "variant": "spark",
        "cols": "1.3fr 0.7fr",
        "mobileCols": "1fr",
        "height": 146,
        "notch": "bl"
      },
      {
        "title": "Apply Drawer",
        "type": "drawer-cta",
        "variant": "form",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Eight-week live cohorts for builders.",
      "lead": "Weekly critiques, real shipped capstones, and direct mentor hours.",
      "cta": "Apply Now",
      "nav": [
        "Syllabus",
        "Mentors",
        "Alumni",
        "Apply"
      ],
      "stats": [
        [
          "8 wks",
          "Cohort Run"
        ],
        [
          "30",
          "Seats Max"
        ]
      ],
      "metrics": [
        [
          "1,400+",
          "Alumni"
        ],
        [
          "92%",
          "Ship Rate"
        ],
        [
          "4",
          "Live Reviews"
        ],
        [
          "Lifetime",
          "Slack Access"
        ]
      ],
      "items": [
        "Foundations",
        "Build Sprint",
        "Critique Lab",
        "Demo Day"
      ],
      "tabs": [
        "Foundations",
        "Build Sprint",
        "Critique Lab",
        "Demo Day"
      ],
      "table": [
        [
          "Foundations",
          "8 wks · Cohort Run",
          "Included"
        ],
        [
          "Build Sprint",
          "92% · Ship Rate",
          "$690"
        ],
        [
          "Critique Lab",
          "4 · Live Reviews",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Foundations",
          "Step 01"
        ],
        [
          "Build Sprint",
          "Step 02"
        ],
        [
          "Critique Lab",
          "Step 03"
        ],
        [
          "Demo Day",
          "Step 04"
        ]
      ],
      "logos": [
        "MIT Open",
        "Notion",
        "GitHub",
        "Figma",
        "Framer",
        "Stripe"
      ],
      "swatches": [
        "#19161F",
        "#473E54",
        "#847B92",
        "#CEC9D6",
        "#F5F3F8"
      ],
      "address": "25 Campus Blvd, Toronto",
      "quote": "Built and launched a real product I still maintain today.",
      "plan": "Seat · $690",
      "faq": [
        [
          "Are sessions recorded for later review?",
          "Every talk and live critique is archived with searchable transcripts within 24 hours."
        ],
        [
          "Are group or student passes offered?",
          "Team packs save 25% on five or more seats with shared invoicing and seat transfers."
        ],
        [
          "What is included with registration?",
          "Full live access, companion workbooks, community channels, and post-event resources."
        ]
      ],
      "story": {
        "tag": "Program Note",
        "heading": "Built around live participation.",
        "body": "EdTech Cohort Academy skips passive slide decks in favor of tight schedules, direct feedback, and practical work you leave with finished."
      },
      "swatchNames": [
        "Plum Black",
        "Mulberry",
        "Dust",
        "Lilac",
        "Parchment"
      ],
      "itemMeta": [
        {
          "name": "Foundations",
          "sub": "8 wks · Cohort Run",
          "tag": "01 / Events"
        },
        {
          "name": "Build Sprint",
          "sub": "30 · Seats Max",
          "tag": "02 / Events"
        },
        {
          "name": "Critique Lab",
          "sub": "8 wks · Cohort Run",
          "tag": "03 / Events"
        },
        {
          "name": "Demo Day",
          "sub": "30 · Seats Max",
          "tag": "04 / Events"
        }
      ]
    },
    "art": "stage"
  },
  {
    "id": 56,
    "cat": "Events & Education",
    "arch": "H",
    "name": "Wedding Timeline Deck",
    "slug": "wedding-timeline-deck",
    "tone": "light",
    "rShell": 28,
    "rCard": 22,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Guest-count milestone estimator",
    "sections": [
      "Quiet Pill Nav",
      "Couple Hero Frame",
      "4 Staggered Events",
      "Venue Trio",
      "Timeline Split",
      "Vendor Index",
      "RSVP Card",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Quiet Pill Nav",
        "type": "nav-pill",
        "variant": "minimal",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Couple Hero Frame",
        "type": "hero-arch",
        "variant": "H",
        "cols": "hero + 4 staggered",
        "mobileCols": "1fr",
        "height": 292,
        "notch": "tl + br"
      },
      {
        "title": "4 Staggered Events",
        "type": "grid-4",
        "variant": "staggered",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "repeat(2, 1fr)",
        "height": 146,
        "notch": "tr"
      },
      {
        "title": "Venue Trio",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "Timeline Split",
        "type": "timeline-steps",
        "variant": "steps",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "1fr",
        "height": 132,
        "notch": "none"
      },
      {
        "title": "Vendor Index",
        "type": "rows-list",
        "variant": "index",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 140,
        "notch": "none"
      },
      {
        "title": "RSVP Card",
        "type": "drawer-cta",
        "variant": "form",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Calm planning from ceremony to last toast.",
      "lead": "Shared guest timeline, venue layouts, and curated vendor directory.",
      "cta": "Open RSVP",
      "nav": [
        "Events",
        "Venues",
        "Vendors",
        "RSVP"
      ],
      "stats": [
        [
          "140",
          "Guests"
        ],
        [
          "3 days",
          "Celebration"
        ]
      ],
      "metrics": [
        [
          "18",
          "Vetted Vendors"
        ],
        [
          "Shuttle",
          "Loop Map"
        ],
        [
          "Dietary",
          "Auto Sync"
        ],
        [
          "Oct 16",
          "Save Date"
        ]
      ],
      "items": [
        "Welcome Dinner",
        "Garden Vows",
        "Candle Feast",
        "Sunday Brunch"
      ],
      "tabs": [
        "Welcome Dinner",
        "Garden Vows",
        "Candle Feast",
        "Sunday Brunch"
      ],
      "table": [
        [
          "Welcome Dinner",
          "140 · Guests",
          "Included"
        ],
        [
          "Garden Vows",
          "Shuttle · Loop Map",
          "Instant"
        ],
        [
          "Candle Feast",
          "Dietary · Auto Sync",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Welcome Dinner",
          "Step 01"
        ],
        [
          "Garden Vows",
          "Step 02"
        ],
        [
          "Candle Feast",
          "Step 03"
        ],
        [
          "Sunday Brunch",
          "Step 04"
        ]
      ],
      "logos": [
        "MIT Open",
        "Notion",
        "GitHub",
        "Figma",
        "Framer",
        "Stripe"
      ],
      "swatches": [
        "#19161F",
        "#473E54",
        "#847B92",
        "#CEC9D6",
        "#F5F3F8"
      ],
      "address": "Via del Sole 12, Florence",
      "quote": "Guests didn't have to text us one question all weekend.",
      "plan": "RSVP · Instant",
      "faq": [
        [
          "Are sessions recorded for later review?",
          "Every talk and live critique is archived with searchable transcripts within 24 hours."
        ],
        [
          "Are group or student passes offered?",
          "Team packs save 25% on five or more seats with shared invoicing and seat transfers."
        ],
        [
          "What is included with registration?",
          "Full live access, companion workbooks, community channels, and post-event resources."
        ]
      ],
      "story": {
        "tag": "Program Note",
        "heading": "Built around live participation.",
        "body": "Wedding Timeline Deck skips passive slide decks in favor of tight schedules, direct feedback, and practical work you leave with finished."
      },
      "swatchNames": [
        "Plum Black",
        "Mulberry",
        "Dust",
        "Lilac",
        "Parchment"
      ],
      "itemMeta": [
        {
          "name": "Welcome Dinner",
          "sub": "140 · Guests",
          "tag": "01 / Events"
        },
        {
          "name": "Garden Vows",
          "sub": "3 days · Celebration",
          "tag": "02 / Events"
        },
        {
          "name": "Candle Feast",
          "sub": "140 · Guests",
          "tag": "03 / Events"
        },
        {
          "name": "Sunday Brunch",
          "sub": "3 days · Celebration",
          "tag": "04 / Events"
        }
      ]
    },
    "art": "stage"
  },
  {
    "id": 57,
    "cat": "Events & Education",
    "arch": "G",
    "name": "Esports Roster Fan",
    "slug": "esports-roster-fan",
    "tone": "dark",
    "rShell": 24,
    "rCard": 18,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "3 fanned player cards + live score phone",
    "sections": [
      "6-Pill Nav",
      "Fanned Roster Hero",
      "Match Bracket Bento",
      "Highlights Strip",
      "Team Stats",
      "Merch Drop",
      "Partner Bar",
      "Footer"
    ],
    "blocks": [
      {
        "title": "6-Pill Nav",
        "type": "nav-pill",
        "variant": "pills6",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Fanned Roster Hero",
        "type": "hero-arch",
        "variant": "G",
        "cols": "fan + phone",
        "mobileCols": "1fr",
        "height": 286,
        "notch": "br"
      },
      {
        "title": "Match Bracket Bento",
        "type": "bracket-tree",
        "variant": "bracket",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 156,
        "notch": "none"
      },
      {
        "title": "Highlights Strip",
        "type": "filmstrip-h",
        "variant": "strip",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "scroll-snap-x",
        "height": 152,
        "notch": "tr"
      },
      {
        "title": "Team Stats",
        "type": "kpi-matrix",
        "variant": "spark",
        "cols": "1.3fr 0.7fr",
        "mobileCols": "1fr",
        "height": 146,
        "notch": "bl"
      },
      {
        "title": "Merch Drop",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "Partner Bar",
        "type": "logo-strip",
        "variant": "mono",
        "cols": "repeat(6, 1fr)",
        "mobileCols": "repeat(3, 1fr)",
        "height": 78,
        "notch": "none"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Championship roster built for LAN pressure.",
      "lead": "Live bracket updates, player stats, and match highlight reels.",
      "cta": "Follow Team",
      "nav": [
        "Roster",
        "Bracket",
        "Stats",
        "Merch"
      ],
      "stats": [
        [
          "#3",
          "World Seed"
        ],
        [
          "78%",
          "Map Win"
        ]
      ],
      "metrics": [
        [
          "6",
          "Pro Players"
        ],
        [
          "142k",
          "Viewers Avg"
        ],
        [
          "4",
          "Major Titles"
        ],
        [
          "1.24",
          "Team K/D"
        ]
      ],
      "items": [
        "Duelist",
        "Controller",
        "Initiator",
        "Captain"
      ],
      "tabs": [
        "Duelist",
        "Controller",
        "Initiator",
        "Captain"
      ],
      "table": [
        [
          "Duelist",
          "#3 · World Seed",
          "Included"
        ],
        [
          "Controller",
          "142k · Viewers Avg",
          "$12/mo"
        ],
        [
          "Initiator",
          "4 · Major Titles",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Duelist",
          "Step 01"
        ],
        [
          "Controller",
          "Step 02"
        ],
        [
          "Initiator",
          "Step 03"
        ],
        [
          "Captain",
          "Step 04"
        ]
      ],
      "logos": [
        "MIT Open",
        "Notion",
        "GitHub",
        "Figma",
        "Framer",
        "Stripe"
      ],
      "swatches": [
        "#19161F",
        "#473E54",
        "#847B92",
        "#CEC9D6",
        "#F5F3F8"
      ],
      "address": "Gangnam-daero 88, Seoul",
      "quote": "Sharpest tactical mid-round calling in the split.",
      "plan": "Supporter · $12/mo",
      "faq": [
        [
          "Are sessions recorded for later review?",
          "Every talk and live critique is archived with searchable transcripts within 24 hours."
        ],
        [
          "Are group or student passes offered?",
          "Team packs save 25% on five or more seats with shared invoicing and seat transfers."
        ],
        [
          "What is included with registration?",
          "Full live access, companion workbooks, community channels, and post-event resources."
        ]
      ],
      "story": {
        "tag": "Program Note",
        "heading": "Built around live participation.",
        "body": "Esports Roster Fan skips passive slide decks in favor of tight schedules, direct feedback, and practical work you leave with finished."
      },
      "swatchNames": [
        "Plum Black",
        "Mulberry",
        "Dust",
        "Lilac",
        "Parchment"
      ],
      "itemMeta": [
        {
          "name": "Duelist",
          "sub": "#3 · World Seed",
          "tag": "01 / Events"
        },
        {
          "name": "Controller",
          "sub": "78% · Map Win",
          "tag": "02 / Events"
        },
        {
          "name": "Initiator",
          "sub": "#3 · World Seed",
          "tag": "03 / Events"
        },
        {
          "name": "Captain",
          "sub": "78% · Map Win",
          "tag": "04 / Events"
        }
      ]
    },
    "art": "stage"
  },
  {
    "id": 58,
    "cat": "Events & Education",
    "arch": "G",
    "name": "Bridal Couture Lookbook",
    "slug": "bridal-couture-lookbook",
    "tone": "light",
    "rShell": 28,
    "rCard": 22,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "3 fanned runway cards + fitting phone",
    "sections": [
      "Pill Nav",
      "Fanned Couture Hero",
      "Silhouette Filters",
      "Craftsmanship Split",
      "Lookbook Filmstrip",
      "Atelier Story",
      "Fitting Pass",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Pill Nav",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Fanned Couture Hero",
        "type": "hero-arch",
        "variant": "G",
        "cols": "fan + phone",
        "mobileCols": "1fr",
        "height": 286,
        "notch": "br"
      },
      {
        "title": "Silhouette Filters",
        "type": "tabs-pills",
        "variant": "segmented",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 156,
        "notch": "tr"
      },
      {
        "title": "Craftsmanship Split",
        "type": "split-media",
        "variant": "flip",
        "cols": "0.9fr 1.1fr",
        "mobileCols": "1fr",
        "height": 152,
        "notch": "bl"
      },
      {
        "title": "Lookbook Filmstrip",
        "type": "filmstrip-h",
        "variant": "strip",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "scroll-snap-x",
        "height": 152,
        "notch": "tr"
      },
      {
        "title": "Atelier Story",
        "type": "split-media",
        "variant": "flip",
        "cols": "0.9fr 1.1fr",
        "mobileCols": "1fr",
        "height": 152,
        "notch": "bl"
      },
      {
        "title": "Fitting Pass",
        "type": "pass-overlap",
        "variant": "tilted",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 162,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Architectural bridal couture draped by hand.",
      "lead": "Private fittings featuring silk faille, organza, and custom veils.",
      "cta": "Book Fitting",
      "nav": [
        "Silhouettes",
        "Craft",
        "Lookbook",
        "Fitting"
      ],
      "stats": [
        [
          "12 wks",
          "Made-to-Order"
        ],
        [
          "1:1",
          "Head Tailor"
        ]
      ],
      "metrics": [
        [
          "Silk",
          "Italian Mills"
        ],
        [
          "3",
          "Fittings"
        ],
        [
          "Hand",
          "Rolled Hems"
        ],
        [
          "Private",
          "Salon"
        ]
      ],
      "items": [
        "Column Silk",
        "Sculpted Gown",
        "Cape Veil",
        "Reception Mini"
      ],
      "tabs": [
        "Column Silk",
        "Sculpted Gown",
        "Cape Veil",
        "Reception Mini"
      ],
      "table": [
        [
          "Column Silk",
          "12 wks · Made-to-Order",
          "Included"
        ],
        [
          "Sculpted Gown",
          "3 · Fittings",
          "Private"
        ],
        [
          "Cape Veil",
          "Hand · Rolled Hems",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Column Silk",
          "Step 01"
        ],
        [
          "Sculpted Gown",
          "Step 02"
        ],
        [
          "Cape Veil",
          "Step 03"
        ],
        [
          "Reception Mini",
          "Step 04"
        ]
      ],
      "logos": [
        "MIT Open",
        "Notion",
        "GitHub",
        "Figma",
        "Framer",
        "Stripe"
      ],
      "swatches": [
        "#19161F",
        "#473E54",
        "#847B92",
        "#CEC9D6",
        "#F5F3F8"
      ],
      "address": "33 Conduit St, London",
      "quote": "Light enough to dance effortlessly past midnight.",
      "plan": "Fitting · Private",
      "faq": [
        [
          "Are sessions recorded for later review?",
          "Every talk and live critique is archived with searchable transcripts within 24 hours."
        ],
        [
          "Are group or student passes offered?",
          "Team packs save 25% on five or more seats with shared invoicing and seat transfers."
        ],
        [
          "What is included with registration?",
          "Full live access, companion workbooks, community channels, and post-event resources."
        ]
      ],
      "story": {
        "tag": "Program Note",
        "heading": "Built around live participation.",
        "body": "Bridal Couture Lookbook skips passive slide decks in favor of tight schedules, direct feedback, and practical work you leave with finished."
      },
      "swatchNames": [
        "Plum Black",
        "Mulberry",
        "Dust",
        "Lilac",
        "Parchment"
      ],
      "itemMeta": [
        {
          "name": "Column Silk",
          "sub": "12 wks · Made-to-Order",
          "tag": "01 / Events"
        },
        {
          "name": "Sculpted Gown",
          "sub": "1:1 · Head Tailor",
          "tag": "02 / Events"
        },
        {
          "name": "Cape Veil",
          "sub": "12 wks · Made-to-Order",
          "tag": "03 / Events"
        },
        {
          "name": "Reception Mini",
          "sub": "1:1 · Head Tailor",
          "tag": "04 / Events"
        }
      ]
    },
    "art": "stage"
  },
  {
    "id": 59,
    "cat": "Events & Education",
    "arch": "E",
    "name": "Conference Pass Hero",
    "slug": "conference-pass-hero",
    "tone": "dark",
    "rShell": 26,
    "rCard": 18,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Tilted VIP badge pass + speaker trio",
    "sections": [
      "Pill Nav",
      "3-Speaker Tile Hero",
      "Badge Pass Overlap",
      "Agenda Tracks",
      "Venue Map Card",
      "Ticket Tiers",
      "Sponsors Grid",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Pill Nav",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "3-Speaker Tile Hero",
        "type": "hero-arch",
        "variant": "E",
        "cols": "3-up + pass",
        "mobileCols": "1fr",
        "height": 290,
        "notch": "br"
      },
      {
        "title": "Badge Pass Overlap",
        "type": "pass-overlap",
        "variant": "tilted",
        "cols": "1fr",
        "mobileCols": "1fr",
        "height": 162,
        "notch": "br"
      },
      {
        "title": "Agenda Tracks",
        "type": "timeline-steps",
        "variant": "steps",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "1fr",
        "height": 132,
        "notch": "none"
      },
      {
        "title": "Venue Map Card",
        "type": "map-card",
        "variant": "pin",
        "cols": "1.25fr 0.75fr",
        "mobileCols": "1fr",
        "height": 158,
        "notch": "br"
      },
      {
        "title": "Ticket Tiers",
        "type": "pricing-trio",
        "variant": "trio",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 172,
        "notch": "tl"
      },
      {
        "title": "Sponsors Grid",
        "type": "logo-strip",
        "variant": "mono",
        "cols": "repeat(6, 1fr)",
        "mobileCols": "repeat(3, 1fr)",
        "height": 78,
        "notch": "none"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Three days with designers who build.",
      "lead": "Single-track talks, hands-on workshops, and rooftop after-parties.",
      "cta": "Get Ticket",
      "nav": [
        "Speakers",
        "Agenda",
        "Venue",
        "Tickets"
      ],
      "stats": [
        [
          "1,200",
          "Attendees"
        ],
        [
          "28",
          "Speakers"
        ]
      ],
      "metrics": [
        [
          "14",
          "Workshops"
        ],
        [
          "3 days",
          "Full Access"
        ],
        [
          "Live",
          "Captions"
        ],
        [
          "Video",
          "Archive Incl."
        ]
      ],
      "items": [
        "Keynote Hall",
        "CSS Craft Lab",
        "Systems Track",
        "After Party"
      ],
      "tabs": [
        "Keynote Hall",
        "CSS Craft Lab",
        "Systems Track",
        "After Party"
      ],
      "table": [
        [
          "Keynote Hall",
          "1,200 · Attendees",
          "Included"
        ],
        [
          "CSS Craft Lab",
          "3 days · Full Access",
          "$349"
        ],
        [
          "Systems Track",
          "Live · Captions",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Keynote Hall",
          "Step 01"
        ],
        [
          "CSS Craft Lab",
          "Step 02"
        ],
        [
          "Systems Track",
          "Step 03"
        ],
        [
          "After Party",
          "Step 04"
        ]
      ],
      "logos": [
        "MIT Open",
        "Notion",
        "GitHub",
        "Figma",
        "Framer",
        "Stripe"
      ],
      "swatches": [
        "#19161F",
        "#473E54",
        "#847B92",
        "#CEC9D6",
        "#F5F3F8"
      ],
      "address": "747 Howard St, San Francisco",
      "quote": "Best corridor conversations of any conference this year.",
      "plan": "Full Pass · $349",
      "faq": [
        [
          "Are sessions recorded for later review?",
          "Every talk and live critique is archived with searchable transcripts within 24 hours."
        ],
        [
          "Are group or student passes offered?",
          "Team packs save 25% on five or more seats with shared invoicing and seat transfers."
        ],
        [
          "What is included with registration?",
          "Full live access, companion workbooks, community channels, and post-event resources."
        ]
      ],
      "story": {
        "tag": "Program Note",
        "heading": "Built around live participation.",
        "body": "Conference Pass Hero skips passive slide decks in favor of tight schedules, direct feedback, and practical work you leave with finished."
      },
      "swatchNames": [
        "Plum Black",
        "Mulberry",
        "Dust",
        "Lilac",
        "Parchment"
      ],
      "itemMeta": [
        {
          "name": "Keynote Hall",
          "sub": "1,200 · Attendees",
          "tag": "01 / Events"
        },
        {
          "name": "CSS Craft Lab",
          "sub": "28 · Speakers",
          "tag": "02 / Events"
        },
        {
          "name": "Systems Track",
          "sub": "1,200 · Attendees",
          "tag": "03 / Events"
        },
        {
          "name": "After Party",
          "sub": "28 · Speakers",
          "tag": "04 / Events"
        }
      ]
    },
    "art": "stage"
  },
  {
    "id": 60,
    "cat": "Events & Education",
    "arch": "L",
    "name": "Pet Wellness Clinic",
    "slug": "pet-wellness-clinic",
    "tone": "light",
    "rShell": 26,
    "rCard": 20,
    "rNotch": 20,
    "gap": 14,
    "cols": 12,
    "widget": "Desktop clinic + mobile pet passport",
    "sections": [
      "Pill Nav",
      "Web + Mobile Hero",
      "Vaccination Timeline",
      "Care Plans Trio",
      "Vet Profiles",
      "Emergency Notch",
      "Book Drawer",
      "Footer"
    ],
    "blocks": [
      {
        "title": "Pill Nav",
        "type": "nav-pill",
        "variant": "pill",
        "cols": "auto 1fr auto",
        "mobileCols": "auto auto",
        "height": 46,
        "notch": "none"
      },
      {
        "title": "Web + Mobile Hero",
        "type": "hero-arch",
        "variant": "L",
        "cols": "desktop + mobile",
        "mobileCols": "1fr",
        "height": 296,
        "notch": "both"
      },
      {
        "title": "Vaccination Timeline",
        "type": "timeline-steps",
        "variant": "steps",
        "cols": "repeat(4, 1fr)",
        "mobileCols": "1fr",
        "height": 132,
        "notch": "none"
      },
      {
        "title": "Care Plans Trio",
        "type": "pricing-trio",
        "variant": "trio",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 172,
        "notch": "tl"
      },
      {
        "title": "Vet Profiles",
        "type": "grid-3",
        "variant": "cards",
        "cols": "repeat(3, 1fr)",
        "mobileCols": "1fr",
        "height": 144,
        "notch": "br"
      },
      {
        "title": "Emergency Notch",
        "type": "cta-portal",
        "variant": "urgent",
        "cols": "1.4fr 0.6fr",
        "mobileCols": "1fr",
        "height": 128,
        "notch": "br"
      },
      {
        "title": "Book Drawer",
        "type": "drawer-cta",
        "variant": "form",
        "cols": "1.1fr 0.9fr",
        "mobileCols": "1fr",
        "height": 148,
        "notch": "br"
      },
      {
        "title": "Footer",
        "type": "footer-3col",
        "variant": "shell",
        "cols": "1.4fr 1fr 1fr",
        "mobileCols": "1fr",
        "height": 108,
        "notch": "none"
      }
    ],
    "demo": {
      "headline": "Calm veterinary care with a mobile passport.",
      "lead": "Track vaccines, prescriptions, and checkups in one simple pocket app.",
      "cta": "Book Checkup",
      "nav": [
        "Vaccines",
        "Plans",
        "Vets",
        "Triage"
      ],
      "stats": [
        [
          "15 min",
          "On-Time Visits"
        ],
        [
          "24/7",
          "Nurse Chat"
        ]
      ],
      "metrics": [
        [
          "100%",
          "Fear-Free"
        ],
        [
          "Digital",
          "Health Card"
        ],
        [
          "Same Day",
          "Sick Slots"
        ],
        [
          "Direct",
          "Claim Sync"
        ]
      ],
      "items": [
        "Puppy Series",
        "Annual Exam",
        "Dental Clean",
        "Senior Care"
      ],
      "tabs": [
        "Puppy Series",
        "Annual Exam",
        "Dental Clean",
        "Senior Care"
      ],
      "table": [
        [
          "Puppy Series",
          "15 min · On-Time Visits",
          "Included"
        ],
        [
          "Annual Exam",
          "Digital · Health Card",
          "$39/mo"
        ],
        [
          "Dental Clean",
          "Same Day · Sick Slots",
          "Custom"
        ]
      ],
      "timeline": [
        [
          "Puppy Series",
          "Step 01"
        ],
        [
          "Annual Exam",
          "Step 02"
        ],
        [
          "Dental Clean",
          "Step 03"
        ],
        [
          "Senior Care",
          "Step 04"
        ]
      ],
      "logos": [
        "MIT Open",
        "Notion",
        "GitHub",
        "Figma",
        "Framer",
        "Stripe"
      ],
      "swatches": [
        "#19161F",
        "#473E54",
        "#847B92",
        "#CEC9D6",
        "#F5F3F8"
      ],
      "address": "214 Union St, Brooklyn",
      "quote": "Our anxious rescue actually trots into the waiting room.",
      "plan": "Care Plan · $39/mo",
      "faq": [
        [
          "Are sessions recorded for later review?",
          "Every talk and live critique is archived with searchable transcripts within 24 hours."
        ],
        [
          "Are group or student passes offered?",
          "Team packs save 25% on five or more seats with shared invoicing and seat transfers."
        ],
        [
          "What is included with registration?",
          "Full live access, companion workbooks, community channels, and post-event resources."
        ]
      ],
      "story": {
        "tag": "Program Note",
        "heading": "Built around live participation.",
        "body": "Pet Wellness Clinic skips passive slide decks in favor of tight schedules, direct feedback, and practical work you leave with finished."
      },
      "swatchNames": [
        "Plum Black",
        "Mulberry",
        "Dust",
        "Lilac",
        "Parchment"
      ],
      "itemMeta": [
        {
          "name": "Puppy Series",
          "sub": "15 min · On-Time Visits",
          "tag": "01 / Events"
        },
        {
          "name": "Annual Exam",
          "sub": "24/7 · Nurse Chat",
          "tag": "02 / Events"
        },
        {
          "name": "Dental Clean",
          "sub": "15 min · On-Time Visits",
          "tag": "03 / Events"
        },
        {
          "name": "Senior Care",
          "sub": "24/7 · Nurse Chat",
          "tag": "04 / Events"
        }
      ]
    },
    "art": "stage"
  }
];
