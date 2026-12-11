---
name: GenCourse
type: AI EduTech
description: "Turn a topic you want to learn into a course with an outline, lessons, and quizzes."
seoTitle: GenCourse AI Learning Platform Case Study | Wint Khant Lin
seoDescription: Explore GenCourse, an AI learning platform that turns prompts into structured courses using React, Hono, Python, Go, RabbitMQ, and PostgreSQL.
source: https://github.com/wintkhantlin/gencourse
technologies: ["RabbitMQ", "Go", "Python", "PostgreSQL", "Hono", "TypeScript", "React", "Ory"]
img: ../../assets/img/gencourse.png
publishedDate: 2026-03-14
featured: true
featuredOrder: 3
maturity: built
context: open-source
role: Product and systems engineering
proofPoints:
  - title: Asynchronous processing
    detail: "RabbitMQ isolates long-running AI course generation from learner-facing requests."
  - title: Real-time communication
    detail: "A Go WebSocket service streams generation progress while PostgreSQL maintains persistent state."
color: "#e6abf4"
caseStudy:
  status: Open-source project
  challenge: "A learner can describe a topic in one line, but generating the outline, lessons, and quizzes takes longer than a normal request. Learners need to see progress while the work runs."
  approach: "GenCourse sends generation jobs through RabbitMQ to a Python worker. A management service keeps the course data, and a Go notification service sends progress back to the browser. The worker coordinates model providers, and Ory handles identity at the gateway."
  components:
    - nodes: [B, C]
      detail: React and Vite provide the learner-facing course workspace behind the Oathkeeper gateway.
    - nodes: [D, E]
      detail: A TypeScript management service built with Hono and Drizzle persists course state in PostgreSQL.
    - nodes: [G, F]
      detail: A Python worker consumes RabbitMQ jobs, coordinates AI providers, and publishes course-generation events.
    - nodes: [H]
      detail: A Go notification service converts progress events into WebSocket updates for the active browser session.
    - nodes: [I, C]
      detail: Ory Kratos manages identity and sessions while Oathkeeper protects service boundaries.
  features:
    - text: Generates a structured outline, lessons, and quizzes from a learner's prompt.
      nodes: []
    - text: Keeps long-running work visible through real-time progress notifications.
      nodes: [H]
    - text: Allows model providers to change inside the worker without rewriting the product interface.
      nodes: [G]
    - text: Reproduces the supporting services locally through Docker Compose.
      nodes: []
  diagram: |
    flowchart LR
      A["Learner"] --> B["React + Vite"]
      B --> C["Oathkeeper Gateway"]
      C --> D["Course Management API"]
      C --> I["Ory Kratos"]
      D --> E[("PostgreSQL")]
      D --> F["RabbitMQ"]
      F --> G["Python AI Worker"]
      G --> F
      F --> H["Go Notification Service"]
      H -->|"WebSocket progress"| B
---
