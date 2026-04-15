# NAYAAY PLATFORM MASTER BUILD CHECKLIST

## PHASE 0: SETUP & SCAFFOLD
[x] TASK-01: Create NAYAAY_BUILD_CHECKLIST.md (this file), take initial screenshot
[x] TASK-02: Initialize project root, create all top-level folders (blockchain/, backend/, frontend/, scripts/, database/)
[x] TASK-03: Create docker-compose.yml with all 7 services (postgres, redis, qdrant, minio, libretranslate, backend, frontend)
[x] TASK-04: Create .env.example with all variables listed
[x] TASK-05: Create database/init.sql with complete PostgreSQL schema (12 tables + triggers + sample data)

## PHASE 1: BLOCKCHAIN
[x] TASK-06: Initialize blockchain/ with Hardhat, package.json, hardhat.config.ts (Polygon Mumbai network)
[x] TASK-07: Write NayaayDocumentRegistry.sol (complete contract with all functions and events)
[x] TASK-08: Write deploy.ts script for Hardhat
[x] TASK-09: Write registry.test.ts unit tests (register, verify, emergency, stats)

## PHASE 2: BACKEND FOUNDATION
[x] TASK-10: Initialize backend/ with package.json (all dependencies), tsconfig.json, Dockerfile
[x] TASK-11: Create Prisma schema.prisma modeling all 12 database tables
[x] TASK-12: Create backend/src/index.ts (Express app, middleware setup, CORS, rate limiting, Socket.io)
[x] TASK-13: Create config files: database.ts (Prisma), redis.ts, qdrant.ts, minio.ts
[x] TASK-14: Create auth middleware (JWT verify), rateLimiter middleware, zod validator middleware
[x] TASK-15: Create auth routes (register, login, refresh, me)

## PHASE 3: AI ENGINE
[x] TASK-16: Create backend/src/ai/rag-engine.ts (LangChain + Qdrant + Claude — full RAG pipeline with embedding, search, prompt, response)
[x] TASK-17: Create backend/src/ai/voice-handler.ts (Google STT + LibreTranslate + TTS pipeline for 10 languages)
[x] TASK-18: Create backend/src/ai/case-predictor.ts (RAG-based prediction returning winProbability, duration, cost, citations)
[x] TASK-19: Create backend/src/ai/document-generator.ts (5 templates: legal notice, rent agreement, affidavit, RTI, consumer complaint)
[x] TASK-20: Create backend/src/ai/rights-checker.ts (constitutional rights analysis + IPC sections)

## PHASE 4: BLOCKCHAIN INTEGRATION (BACKEND)
[x] TASK-21: Create backend/src/blockchain/registry.ts (ethers.js provider, contract interaction, IPFS upload, SHA-256 hash)
[x] TASK-22: Create backend/src/utils/hash.ts and limitation.ts (Limitation Act 1963 calculator for all case types)

## PHASE 5: API ROUTES
[x] TASK-23: Create routes/chat.ts (POST /api/chat with RAG, GET /DELETE history)
[x] TASK-24: Create routes/voice.ts (POST /api/voice multipart audio handling)
[x] TASK-25: Create routes/predict.ts (POST /api/predict-case)
[x] TASK-26: Create routes/cases.ts (full CRUD + limitation auto-calculation)
[x] TASK-27: Create routes/documents.ts (register, verify, vault, generate PDF)
[x] TASK-28: Create routes/emergency.ts (record incident, get incidents, mark FIR)
[x] TASK-29: Create routes/odr.ts (initiate, respond, consent, adjudicate, get)
[x] TASK-30: Create routes/lawyers.ts (list with filters, profile, review)
[x] TASK-31: Create routes/rights.ts and routes/limitation.ts and routes/schemes.ts

## PHASE 6: BACKGROUND JOBS
[x] TASK-32: Create backend/src/worker.ts (BullMQ worker setup for heavy tasks)
[x] TASK-33: Create jobs/notifications.ts (BullMQ worker: SMS/email, hearing reminders)
[x] TASK-34: Create scripts/seed-judgments.ts (ingest 1000 sample judgments into Qdrant for demo)
[x] TASK-35: Create scripts/seed-demo.ts (demo users, lawyers, cases, schemes)

## PHASE 7: FRONTEND FOUNDATION
[x] TASK-36: Initialize frontend/ with Vite + React 18 + TypeScript, package.json (all deps), Dockerfile
[x] TASK-37: Configure tailwind.config.ts with custom colors matching design system, vite.config.ts
[x] TASK-38: Create src/styles/globals.css with CSS variables, Playfair Display + Inter + JetBrains Mono font imports
[x] TASK-39: Create src/store/useStore.ts (Zustand: user, cases, chatSessions, language, walletAddress)
[x] TASK-40: Create layout components: Navbar.tsx (sticky glass), Footer.tsx, Sidebar.tsx

## PHASE 8: LANDING PAGE
[x] TASK-41: Create Landing.tsx Hero section (animated orbs, headline, chat mockup, stats)
[x] TASK-42: Create Landing.tsx Problem Statement section (large callout numbers)
[x] TASK-43: Create Landing.tsx 8 World-First Features grid
[x] TASK-44: Create Landing.tsx How It Works flow
[x] TASK-45: Create Landing.tsx interactive AI chat demo with sample queries
[x] TASK-46: Create Landing.tsx Blockchain section (hash → IPFS → Polygon visual)
[x] TASK-47: Create Landing.tsx Voice demo section
[x] TASK-48: Create Landing.tsx Case Prediction gauge section
[x] TASK-49: Create Landing.tsx Women Safety + Competitive Matrix + ODR + Lawyers preview sections
[x] TASK-50: Create Landing.tsx Impact Metrics + Tech Stack + Footer sections

## PHASE 9: CORE FEATURE PAGES
[x] TASK-51: Create Chat.tsx (full chat interface: bubbles, voice button, language selector, source citations, typing indicator)
[x] TASK-52: Create Documents.tsx (drag-drop upload, blockchain registration flow, document vault grid)
[x] TASK-53: Create Predict.tsx (4-step case input wizard, animated gauge, similar cases, PDF export)
[x] TASK-54: Create Safety.tsx (panic button, emergency contacts setup, post-recording summary)
[x] TASK-55: Create Rights.tsx (situation input, rights analysis display, complaint generator)
[x] TASK-56: Create Limitation.tsx (date picker, case type selector, countdown timer output)
[x] TASK-57: Create ODR.tsx (multi-step dispute wizard, evidence upload, AI decision display)
[x] TASK-58: Create Lawyers.tsx (filterable directory, lawyer cards, booking flow)
[x] TASK-59: Create Dashboard.tsx (case list, hearing countdowns, stats widgets, notifications)
[x] TASK-60: Create Schemes.tsx (eligibility checker, scheme cards)

## PHASE 10: POLISH & INTEGRATION
[x] TASK-61: Wire all frontend pages to backend API (axios/fetch with proper error handling and loading states)
[x] TASK-62: Implement Socket.io real-time: live chat streaming, hearing notifications, emergency alerts
[x] TASK-63: Implement MetaMask wallet connection in frontend (ethers.js, connect wallet button in navbar)
[x] TASK-64: Add Framer Motion animations: page transitions, card hovers, gauge animation, orb movement
[x] TASK-65: Implement responsive design for all pages (mobile-first, PWA manifest)
[x] TASK-66: Add error boundaries, loading skeletons, empty states for all pages
[x] TASK-67: Implement i18n language switching (10 languages) across all UI text
[x] TASK-68: Add Sentry error tracking integration to both frontend and backend
[x] TASK-69: Write GitHub Actions CI/CD workflow (lint, test, build, deploy to Vercel + Railway)
[x] TASK-70: Final integration test: run docker-compose up, seed data, test all 8 feature flows end-to-end
