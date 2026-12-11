---
name: Chate Sat
type: disaster relief
description: "See requests for help, relief centers, and volunteer teams together on one disaster response map."
seoTitle: Chate Sat Disaster Relief App Case Study | Wint Khant Lin
seoDescription: Explore Chate Sat, a disaster relief app connecting volunteers, aid requests, relief centers, donors, and verified information on a shared map.
source: https://github.com/wintkhantlin/chate-sat
technologies: ["PostgreSQL", "Next.js", "Leaflet", "Better Auth", "TypeScript", "Tailwind CSS"]
img: ../../assets/img/chatesat.png
publishedDate: 2025-11-09
featured: true
featuredOrder: 6
maturity: prototype
context: hackathon
role: Product and application engineering
proofPoints:
  - title: Unified relief map
    detail: "A shared Leaflet map brings relief centers, requests, volunteer groups, and disaster zones into one view."
  - title: Trusted information
    detail: "Admin verification workflows distinguish trusted operational information from community submissions."
color: "#e6abf4"
caseStudy:
  status: 2025 hackathon project
  challenge: "In a disaster, volunteers in Myanmar can receive the same request through several channels. It can be hard to tell which reports are verified and which teams or relief centers are nearby."
  approach: "Chate Sat puts requests for help, volunteer groups, relief centers, and disaster zones on one map. Admins can review volunteer and incident reports, so users can tell verified information from community submissions."
  components:
    - nodes: [B]
      detail: Next.js application with TypeScript and Tailwind CSS.
    - nodes: [E, C]
      detail: PostgreSQL persistence with Better Auth.
    - nodes: [G, H]
      detail: Leaflet and OpenStreetMap for map-centered coordination.
    - nodes: [F]
      detail: Administrative workflows for approving volunteers and reports.
  features:
    - text: Maps relief centers, volunteer groups, disaster zones, and help requests.
      nodes: [G]
    - text: Supports relief-center capacity and status information.
      nodes: []
    - text: Provides community requests and donation campaigns.
      nodes: []
    - text: Includes localized safety guidance and administrative controls.
      nodes: []
  diagram: |
    flowchart LR
      A["Volunteers and Donors"] --> B["Next.js Application"]
      B --> C["Better Auth"]
      B --> D["Coordination API"]
      D --> E[("PostgreSQL")]
      D --> F["Admin Verification"]
      B --> G["Leaflet Map"]
      G --> H["OpenStreetMap"]
---
