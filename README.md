# NayaayAI - Justice for 1.4 Billion Indians

NayaayAI is India's first completely autonomous, blockchain-secured, multi-lingual legal AI platform. Built to alleviate the Indian Judicial Crisis, the platform reduces case pendency and cost by leveraging deeply-trained AI models, a tamper-proof blockchain vault, and multilingual voice-first access.

## 🚀 Tech Stack Overview
If you're looking to contribute to the project, here is how the architectural stack is structured and the purpose of each component:

### 1. Frontend Architecture
*Located in the `/frontend` directory.*
- **Vite & React (TypeScript)**: Core web framework ensuring ultra-fast compilation and a robust component lifecycle.
- **TailwindCSS & PostCSS**: Used for the premium, glassmorphic dark-mode design system. Provides zero-runtime styling based on atomic utility classes.
- **Zustand**: Lightweight global state management for bridging user sessions and multi-language states.
- **Framer Motion**: Orchestrates complex page transitions, animated orbs, and UI micro-interactions.
- **React Router DOM**: Handles client-side routing between the 10+ core feature pages (Landing, Predict, Chat, Rights, etc.).

### 2. Backend Infrastructure
*Located in the `/backend` directory.*
- **Node.js & Express (TypeScript)**: The high-performance API gateway handling routing, controller logic, and blockchain transaction preparations.
- **Prisma ORM**: Type-safe database mapping connecting the API layer to our primary structured database.
- **BullMQ & Redis**: Heavy lifting background workers handling IPFS pinning validations, AI context indexing, and email notifications without blocking the main event-loop.

### 3. Databases & Search
- **PostgreSQL**: The primary relational database holding User Profiles, Case Data, Wallet Addresses, and Application states.
- **Qdrant (VectorDB)**: High-performance vector database utilized by our RAG (Retrieval-Augmented Generation) engine to perform semantic similarity searches across millions of Indian Supreme/High Court precedents.

### 4. AI & RAG Engine
- **Anthropic Claude**: Foundational LLM integration doing heavy duty reasoning for the Case Prediction Engine, ODR Arbitrator, and Constitutional Rights AI.
- **LangChain / Custom RAG**: Chunks and embeddings engine connecting user queries with indexed legal knowledge.

### 5. Blockchain & Tamper-Proofing
*Located in the `/blockchain` directory.*
- **Polygon PoS Network**: A Layer-2 Ethereum scaling solution allowing us to register documents and dispute awards cheaply and immutably via Smart Contracts (Solidity + Hardhat).
- **IPFS (via Pinata)**: Decentralized storage where files (evidence, FIRs, rent agreements) are stored and hashed (CID) before the hash is recorded onto the Polygon ledger.

## 🛠 Features Matrix
1. **AI Arbitrator (ODR)**: Out-of-court automated dispute resolutions.
2. **Blockchain Vault**: Immutable evidence locking.
3. **Multilingual Voice SOS & Search**: Native integration for Hindi, Tamil, Telugu, etc.
4. **Predictive Analytics**: Estimates win probabillities and costs using historic judgments.
5. **Rights Checker**: CrPC violation tracking against police encounters.

## ⚙️ How to Run Locally

1. **Install Dependencies**
   ```bash
   # Install Backend
   cd backend && npm install
   
   # Install Frontend
   cd frontend && npm install
   ```

2. **Start Development Servers**
   To start the frontend UI:
   ```bash
   cd frontend
   npm run dev
   ```
   To run backend endpoints:
   ```bash
   cd backend
   npm run dev
   ```
