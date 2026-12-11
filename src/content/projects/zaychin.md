---
name: Zay Chin
type: collaborative shopping
description: "Build a shared shopping list with your family, see changes as they happen, and save locations on a map."
seoTitle: Zay Chin Collaborative Shopping Case Study | Wint Khant Lin
seoDescription: Explore Zay Chin, a collaborative shopping app with family groups, shared carts, real-time updates, and map-based locations built in Flutter.
source: https://github.com/wintkhantlin/Zay-Chin
img: ../../assets/img/zay_chin.png
technologies: ["Bun", "Fastify", "WebSocket", "PostGIS", "PostgreSQL", "Flutter", "Dart"]
publishedDate: 2026-01-01
featured: true
featuredOrder: 5
maturity: built
context: personal
role: Full-stack product engineering
proofPoints:
  - title: Real-time collaboration
    detail: "WebSocket updates keep shared shopping carts synchronized across family members."
  - title: Location-aware data
    detail: "PostgreSQL and PostGIS connect collaborative cart items with map-based locations."
color: "#000"
caseStudy:
  status: Cross-platform project
  challenge: "When several people shop for the same household, each person needs to see what someone else has added and where to find it."
  approach: "Zay Chin brings the shared cart into a Flutter app. A Fastify API handles cart data, WebSockets send changes as they happen, and PostGIS stores each item’s location."
  components:
    - nodes: [B]
      detail: Flutter application for iOS and Android.
    - nodes: [C]
      detail: Bun and Fastify backend with Drizzle ORM.
    - nodes: [F]
      detail: PostgreSQL with PostGIS geometry for item locations.
    - nodes: [D]
      detail: RS256 JWT authentication and secure device storage.
    - nodes: [G]
      detail: WebSocket channel for real-time cart synchronization.
  features:
    - text: Creates family groups and member invitations.
      nodes: []
    - text: Synchronizes shared cart changes in real time.
      nodes: [E]
    - text: Associates shopping items with map locations.
      nodes: []
    - text: Displays saved locations through OpenStreetMap.
      nodes: [H]
  diagram: |
    flowchart LR
      A["Family Member"] --> B["Flutter Application"]
      B --> C["Fastify API"]
      C --> D["Authentication"]
      C --> E["Shopping Cart Service"]
      E --> F[("PostgreSQL + PostGIS")]
      E -->|"Real-time updates"| G["WebSocket"]
      G --> B
      B --> H["OpenStreetMap"]
---
