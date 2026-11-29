# 🚀 FeedVault

### Turn information into searchable knowledge with AI.

<p align="center">
  <strong>An open-source AI-powered knowledge platform for collecting, processing, indexing, and discovering information.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Project-Open%20Source-22c55e?style=for-the-badge" alt="Open Source">
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="MIT License">
  <img src="https://img.shields.io/badge/Framework-Next.js%2016-black?style=for-the-badge&logo=next.js" alt="Next.js">
  <img src="https://img.shields.io/badge/Language-TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
</p>

<p align="center">
  <a href="https://github.com/srivarshithdaladuli/Feed-Vault">GitHub Repository</a> ·
  <a href="https://github.com/srivarshithdaladuli/Feed-Vault/issues">Report a Bug</a> ·
  <a href="https://github.com/srivarshithdaladuli/Feed-Vault/pulls">Contribute</a>
</p>

---

## 🌟 What is FeedVault?

FeedVault is an open-source AI-powered knowledge platform designed to transform contributed information into searchable knowledge.

It combines document processing, AI embeddings, vector databases, and semantic search to help people discover relevant information through natural-language questions.

Traditional search often depends on matching exact words. FeedVault uses semantic similarity to find information based on meaning and context.

### 💡 The Vision

Build an ecosystem where valuable knowledge can be contributed, organized, discovered, and accessed through intelligent search.

---

## 🎬 How FeedVault Works

![FeedVault Animated Workflow](public/feedvault-color-workflow.gif)

*From knowledge contribution to AI-powered knowledge discovery.*

### The seven stages

| Stage | What happens |
|---|---|
| 🟦 Contribution | Users submit knowledge and documents |
| 🔵 Extraction | Text is extracted from supported documents |
| 🟣 Review | Contributions go through approval and payment checks |
| 🩷 Chunking | Text is divided into smaller overlapping sections |
| 🟠 Embeddings | OpenAI generates vector embeddings |
| 🟢 Indexing | Vectors are stored using Supabase and pgvector |
| 🟡 Discovery | Users search for relevant information using natural language |

---

## ✨ Features

### 📚 Knowledge Contributions
- Text, research, URL, and document contribution types.
- Contribution records and status tracking.
- Administrative approval workflow.

### 📄 Document Processing
- PDF document uploads.
- DOC and DOCX document support.
- TXT document support.
- Automatic text extraction.
- Private document storage.
- Processing status and error tracking.

### 🧠 AI-Powered Indexing
- OpenAI embedding generation.
- Text chunking with overlap.
- Vector storage using PostgreSQL.
- pgvector similarity search.
- HNSW vector indexing.

### 🔍 Semantic Search
- Natural-language search queries.
- Meaning-based knowledge retrieval.
- Similarity scoring.
- Retrieval of relevant document passages.

### ₿ Bitcoin Payment Infrastructure
- Bitcoin payment records.
- Testnet payment workflow.
- Transaction reference tracking.
- Payment status management.

**Important:** The current indexing workflow checks payment records stored in the database. Independent on-chain verification and complete production payment processing remain future development tasks.

### 🔐 Authentication and Security
- Supabase authentication.
- User profiles and administrative roles.
- Row Level Security policies.
- Private document storage.
- Server-side handling of privileged credentials.

---

## 🛠️ Technology Stack

<p>
  <img src="https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=next.js&logoColor=white" alt="Next.js">
  <img src="https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Supabase-3ECF8E?style=flat-square&logo=supabase&logoColor=white" alt="Supabase">
  <img src="https://img.shields.io/badge/OpenAI-412991?style=flat-square&logo=openai&logoColor=white" alt="OpenAI">
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white" alt="PostgreSQL">
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
</p>

| Technology | Purpose |
|---|---|
| Next.js 16 | Full-stack application framework |
| React 19 | User interface |
| TypeScript | Type safety |
| Supabase | Authentication, database, and storage |
| PostgreSQL | Relational data storage |
| pgvector | Vector similarity search |
| OpenAI API | AI embedding generation |
| text-embedding-3-small | Embedding model |
| Tailwind CSS 4 | Styling |
| Zod | Input validation |
| BTCPay Server | Intended Bitcoin payment infrastructure |

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    A["👤 User"] --> B["FeedVault Application"]
    B --> C["Knowledge Contributions"]
    B --> D["Document Upload"]
    C --> E["Approval Workflow"]
    D --> F["Text Extraction"]
    E --> G["Payment Record Checks"]
    F --> G
    G --> H["Text Chunking"]
    H --> I["OpenAI Embeddings"]
    I --> J["Supabase PostgreSQL"]
    J --> K["pgvector"]
    K --> L["Semantic Search"]
    L --> M["Relevant Knowledge Results"]

    style A fill:#2563eb,color:#fff
    style B fill:#6d28d9,color:#fff
    style I fill:#ea580c,color:#fff
    style K fill:#059669,color:#fff
    style M fill:#0891b2,color:#fff
```

---

## 📂 Project Structure

```text
FeedVault/
│
├── public/
│   └── feedvault-color-workflow.gif
│
├── src/
│   └── app/
│       ├── api/
│       │   ├── documents/
│       │   │   └── extract/
│       │   └── knowledge/
│       │       ├── index/
│       │       └── search/
│       │
│       ├── lib/
│       │   ├── ai/
│       │   │   └── chunk-text.ts
│       │   └── supabase/
│       │
│       ├── layout.tsx
│       └── page.tsx
│
├── .env.example
├── .gitignore
├── LICENSE
├── README.md
├── package.json
└── tsconfig.json
```

*Simplified project structure. Additional application components and files are available in the repository.*

---

## 🚀 Getting Started

### Prerequisites

Before running FeedVault, make sure you have:

- Node.js installed.
- npm installed.
- Git installed.
- A Supabase project.
- An OpenAI API key.

### 1. Clone the repository

```bash
git clone https://github.com/srivarshithdaladuli/Feed-Vault.git
```

### 2. Enter the project directory

```bash
cd Feed-Vault
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root.

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SECRET_KEY=
OPENAI_API_KEY=
```

Add your own Supabase and OpenAI credentials.

**Never commit `.env.local` or expose secret API keys in browser-side code.**

### 5. Configure Supabase

Create a Supabase project and configure the required:

- PostgreSQL database tables.
- Authentication.
- Row Level Security policies.
- Private document storage bucket.
- pgvector extension.
- Vector search function.
- Database indexes and relationships.

The application requires the FeedVault database schema and SQL functions. Database setup documentation and reproducible migrations are important areas for further contribution.

### 6. Start the development server

```bash
npm run dev
```

Open your browser:

http://localhost:3000

---

## ⚙️ Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build the application |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | TypeScript validation |

---

## 🗄️ Database Overview

FeedVault uses Supabase PostgreSQL.

| Table | Description |
|---|---|
| `profiles` | User profiles and roles |
| `contributions` | Knowledge contributions |
| `knowledge_documents` | Uploaded document metadata and extracted text |
| `bitcoin_payments` | Payment records |
| `financial_ledger` | Financial records |
| `ai_activity` | AI-related activity |
| `knowledge_chunks` | Text chunks and embeddings |

### Vector Search Configuration

| Setting | Configuration |
|---|---|
| Embedding model | text-embedding-3-small |
| Vector dimensions | 1536 |
| Vector extension | pgvector |
| Index type | HNSW |
| Search method | Similarity matching |

---

## 📈 Development Roadmap

FeedVault is actively being developed. Here is the current direction.

### Implemented

- [x] Next.js and TypeScript foundation
- [x] Supabase authentication integration
- [x] User profiles and contribution records
- [x] Document upload support
- [x] PDF, DOCX, and TXT text extraction
- [x] Document processing status
- [x] Text chunking
- [x] OpenAI embedding generation
- [x] pgvector integration
- [x] Semantic search API
- [x] Administrative indexing workflow
- [x] Bitcoin testnet payment records and workflow

### Planned

- [ ] Complete database setup documentation and migrations
- [ ] Independent Bitcoin on-chain payment verification
- [ ] Production-ready BTCPay Server integration
- [ ] Knowledge purchase and access entitlements
- [ ] Contributor revenue-sharing system
- [ ] Subscription plans
- [ ] Paid knowledge collections
- [ ] Developer API
- [ ] OCR for scanned documents
- [ ] Malware scanning for uploaded files
- [ ] Automated testing
- [ ] Security audit
- [ ] Production deployment and monitoring

---

## 💼 Business and Monetization Opportunities

FeedVault has the potential to evolve into a knowledge marketplace and AI-powered information platform.

Possible business models include:

| Opportunity | Description |
|---|---|
| Individual subscriptions | Paid access to advanced search features |
| Knowledge marketplace | Access to curated knowledge collections |
| Enterprise solutions | Private organizational knowledge search |
| Developer API | Semantic search integration for applications |
| Contributor rewards | Revenue sharing with knowledge contributors |

These are future business opportunities, not currently operational revenue streams.

---

## 🤝 Contributing

We welcome developers, designers, AI engineers, database developers, security researchers, and anyone interested in building better knowledge systems.

### How to contribute

**1. Fork the repository**

Create your own fork on GitHub.

**2. Clone your fork**

```bash
git clone https://github.com/YOUR_USERNAME/Feed-Vault.git
cd Feed-Vault
```

**3. Create a feature branch**

```bash
git checkout -b feature/your-feature
```

**4. Make your changes**

Improve the application, fix bugs, or implement a feature.

**5. Run checks**

```bash
npx tsc --noEmit
npm run lint
```

**6. Commit your changes**

```bash
git add .
git commit -m "Describe your changes"
```

**7. Push your branch**

```bash
git push origin feature/your-feature
```

Then open a Pull Request on the original repository.

### 💡 Contribution Ideas

- Improve semantic search relevance.
- Optimize pgvector queries.
- Improve document extraction.
- Add OCR support.
- Improve the user interface.
- Implement Bitcoin payment verification.
- Improve security and access controls.
- Add automated tests.
- Improve documentation.

For major changes, open an issue first to discuss your proposed implementation.

---

## 🔐 Security

Security is an ongoing development priority.

Current security measures include Supabase authentication, database Row Level Security, private document storage, server-side privileged credentials, and input validation.

Before production use, additional work is needed around payment verification, access entitlements, upload security, rate limiting, and security testing.

Please do not use real payment funds or sensitive production information with the current development version.

---

## 📜 License

FeedVault is released under the **MIT License**.

You can use, modify, distribute, and build commercial applications using the project, subject to the license terms.

See [LICENSE](LICENSE).

---

## 🌍 Connect and Collaborate

**GitHub:** https://github.com/srivarshithdaladuli/Feed-Vault

- ⭐ Star the repository if you find it useful.
- 🐛 Report bugs through GitHub Issues.
- 💡 Suggest new features.
- 🤝 Contribute through Pull Requests.
- 🚀 Explore opportunities to build on FeedVault.

---

<p align="center">
  <strong>FeedVault</strong>
  <br>
  Make knowledge easier to contribute, discover, and use.
  <br><br>
  <em>Built with an open-source mindset.</em>
</p>
