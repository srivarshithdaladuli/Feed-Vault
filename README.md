# FeedVault

### An AI-powered knowledge platform for collecting, organizing, and discovering information.

FeedVault is an open-source AI-powered knowledge platform designed to transform contributed information into searchable knowledge.

It combines document processing, artificial intelligence, vector embeddings, and semantic search to help users discover relevant information using natural-language queries.

Instead of searching only for exact keywords, FeedVault uses semantic similarity to find information based on meaning and context.

**Repository:** https://github.com/srivarshithdaladuli/Feed-Vault

---

## Overview

Knowledge is everywhere, but finding the right information at the right time can be difficult.

FeedVault aims to solve this problem by creating a platform where users can contribute knowledge, process documents, and make information searchable through AI-powered semantic search.

The platform is being developed with a contribution-based knowledge system and Bitcoin payment infrastructure.

Its long-term vision is to build an open knowledge ecosystem where useful information can be contributed, discovered, and accessed efficiently.

## Key Features

### 1. Knowledge Contributions
- Submit knowledge to the platform.
- Support different contribution types, including text, research, URLs, and documents.
- Contribution approval workflow.
- Track contribution and payment statuses.

### 2. Document Processing
- Upload PDF documents.
- Upload DOC and DOCX documents.
- Upload TXT files.
- Extract text from supported documents.
- Store uploaded documents in private Supabase Storage.
- Track document processing status and errors.

### 3. AI-Powered Knowledge Indexing
- Generate text embeddings using OpenAI.
- Convert extracted document content into smaller text chunks.
- Store vector embeddings in PostgreSQL using pgvector.
- Support efficient similarity-based retrieval.

### 4. Semantic Search
- Search knowledge using natural-language questions.
- Retrieve relevant document chunks based on semantic similarity.
- Return similarity scores.
- Use OpenAI embeddings and Supabase vector search.

### 5. Bitcoin Payment Infrastructure
- Bitcoin payment records.
- Testnet payment support.
- Payment status tracking.
- Transaction reference storage.
- Contribution payment verification within the application workflow.

**Note:** The current indexing workflow checks payment records in the database. Independent on-chain transaction verification and production payment security still require implementation and testing.

### 6. Authentication and Administration
- Supabase authentication.
- User profiles.
- Role-based administrative indexing workflow.
- Row Level Security (RLS) on database tables.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Full-stack application framework |
| React 19 | User interface |
| TypeScript | Type safety |
| Supabase | Authentication, database, and storage |
| PostgreSQL | Relational database |
| pgvector | Vector embeddings and similarity search |
| OpenAI API | AI embeddings |
| text-embedding-3-small | Embedding model |
| Tailwind CSS 4 | Styling |
| Zod | Input validation |
| BTCPay Server | Intended Bitcoin payment infrastructure |

---

## How FeedVault Works

The core knowledge processing workflow follows these steps:

1. A user contributes knowledge or uploads a supported document.
2. The application extracts text from the uploaded document.
3. The contribution goes through an approval workflow.
4. Eligible approved and payment-confirmed content is processed for indexing.
5. Extracted text is divided into smaller overlapping chunks.
6. OpenAI generates vector embeddings for those chunks.
7. Embeddings and text chunks are stored in PostgreSQL using pgvector.
8. A user submits a natural-language search query.
9. The query is converted into an embedding.
10. Supabase performs vector similarity matching and returns relevant knowledge.

### Architecture

```text
                 USER
                  |
                  v
             FEEDVAULT
                  |
          +-------+-------+
          |               |
          v               v
     CONTRIBUTIONS    DOCUMENT UPLOADS
          |               |
          |               v
          |          TEXT EXTRACTION
          |               |
          +-------+-------+
                  |
                  v
           ADMIN APPROVAL
                  |
                  v
          PAYMENT STATUS CHECK
                  |
                  v
           TEXT CHUNKING
                  |
                  v
         OPENAI EMBEDDINGS
                  |
                  v
          SUPABASE DATABASE
                  |
                  v
              PGVECTOR
                  |
                  v
           SEMANTIC SEARCH
                  |
                  v
          RELEVANT KNOWLEDGE
```

---

## Project Structure

The project uses the Next.js App Router architecture.

```text
feedvault/
│
├── public/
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

*This is a simplified overview. Additional application files and components are present in the repository.*

---

## Getting Started

Follow these instructions to run FeedVault locally.

### Prerequisites

You will need:

- Node.js
- npm
- Git
- A Supabase account and project
- An OpenAI API key

### 1. Clone the repository

```bash
git clone https://github.com/srivarshithdaladuli/Feed-Vault.git
```

### 2. Navigate to the project

```bash
cd Feed-Vault
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the root directory.

Use the following configuration:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SECRET_KEY=
OPENAI_API_KEY=
```

Add your own credentials.

Never commit `.env.local` or expose secret API keys in client-side code.

### 5. Configure Supabase

Create a Supabase project and configure:

- PostgreSQL database.
- Supabase authentication.
- Required database tables and relationships.
- Row Level Security policies.
- Private document storage bucket.
- pgvector extension.
- Required SQL functions and vector indexes.

The application requires the FeedVault database schema and SQL functions. Follow the database setup instructions as they are added to the repository.

### 6. Start the development server

```bash
npm run dev
```

Open:

http://localhost:3000

The application should now be available locally.

---

## Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build the application |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Check TypeScript types |

---

## Database Overview

FeedVault uses Supabase PostgreSQL for storing application data.

The current database includes the following core tables:

| Table | Purpose |
|---|---|
| `profiles` | User profiles and roles |
| `contributions` | Knowledge contributions |
| `knowledge_documents` | Uploaded document metadata and extracted text |
| `bitcoin_payments` | Bitcoin payment records |
| `financial_ledger` | Financial transaction records |
| `ai_activity` | AI-related activity records |
| `knowledge_chunks` | Text chunks and vector embeddings |

### Vector Search

FeedVault uses pgvector to store and search document embeddings.

Current embedding configuration:

- Model: `text-embedding-3-small`
- Dimensions: 1536
- Similarity search: PostgreSQL pgvector
- Index: HNSW

The semantic search workflow uses a similarity threshold and returns relevant knowledge chunks.

---

## Current Development Status

FeedVault is an active open-source development project.

The following features have been implemented in the current development version:

- [x] Next.js and TypeScript application foundation
- [x] Supabase authentication integration
- [x] User profiles and contribution workflows
- [x] Document upload support
- [x] PDF, DOCX, and TXT text extraction
- [x] Document processing status tracking
- [x] Text chunking
- [x] OpenAI embedding generation
- [x] Supabase pgvector integration
- [x] Semantic knowledge search API
- [x] Administrative knowledge indexing workflow
- [x] Bitcoin testnet payment records and workflow

### Future Development Roadmap

- [ ] Complete production-ready database setup documentation
- [ ] Independent Bitcoin on-chain payment verification
- [ ] Complete BTCPay Server production integration
- [ ] Stronger knowledge access and purchase entitlements
- [ ] Contributor revenue-sharing system
- [ ] Subscription and membership plans
- [ ] Paid knowledge collections
- [ ] Public developer API
- [ ] Advanced knowledge discovery
- [ ] OCR support for scanned documents
- [ ] Malware scanning for uploaded files
- [ ] Automated testing and security audits
- [ ] Production deployment and monitoring

---

## Monetization Vision

FeedVault is designed with the potential to support a knowledge marketplace.

Possible future business models include:

**Individual subscriptions**

Users pay for access to advanced knowledge discovery and search features.

**Knowledge marketplace**

Contributors can publish useful research and knowledge collections for others to access.

**Enterprise knowledge search**

Organizations can use FeedVault to search internal documents and knowledge bases.

**Developer API**

Developers can integrate FeedVault's knowledge search capabilities into their own applications.

**Contributor rewards**

A future revenue-sharing system could reward contributors whose knowledge provides value to the platform.

These are proposed business models, not currently operational revenue streams.

---

## Security

Security is important for a knowledge platform.

Current security-related features include:

- Supabase authentication.
- Row Level Security policies.
- Private document storage.
- Server-side handling of privileged Supabase credentials.
- Input validation for knowledge search.
- Administrative role checks for indexing operations.

Before production use, additional security work is necessary.

This includes independent Bitcoin transaction verification, stricter knowledge access entitlements, upload security, rate limiting, and a comprehensive security review.

Please do not use real payment funds or sensitive production information with the current development version.

---

## Contributing

FeedVault is open source, and contributions are welcome.

Developers, AI engineers, database developers, security researchers, designers, and anyone interested in knowledge management can contribute.

### How to contribute

1. Fork this repository.
2. Clone your fork.
3. Create a feature branch.
4. Make your changes.
5. Test your implementation.
6. Commit your changes.
7. Open a Pull Request.

Example:

```bash
git checkout -b feature/your-feature
```

Commit your changes:

```bash
git add .
git commit -m "Add your feature"
```

Push your branch:

```bash
git push origin feature/your-feature
```

Then open a Pull Request on GitHub.

### Contribution Ideas

- Improve semantic search relevance.
- Optimize vector database queries.
- Improve document extraction.
- Add new supported document formats.
- Improve user interface and experience.
- Implement payment verification.
- Improve application security.
- Add automated tests.
- Improve documentation.

Please discuss major changes through GitHub Issues before submitting large Pull Requests.

---

## For Developers and Potential Project Partners

FeedVault is a codebase for developers and teams interested in building AI-powered knowledge systems.

The repository provides a starting point for exploring:

- AI-based knowledge processing.
- Document extraction pipelines.
- Vector databases.
- Semantic search.
- Supabase integration.
- Bitcoin payment workflows.
- Knowledge marketplace architecture.

The project is available publicly under the MIT License.

Organizations and developers interested in collaboration, customization, integration, or further development are welcome to explore the repository and get in touch.

---

## License

FeedVault is released under the MIT License.

You are free to use, modify, distribute, and build commercial applications using the project, subject to the license terms.

See the [LICENSE](LICENSE) file for details.

---

## Support and Contact

**GitHub Repository:**

https://github.com/srivarshithdaladuli/Feed-Vault

For questions, feature requests, bug reports, and collaboration:

- Open a GitHub Issue.
- Submit a Pull Request.
- Start a GitHub Discussion if enabled.

---

## Vision

**Make knowledge easier to contribute, discover, and use.**

FeedVault aims to build an ecosystem where valuable information becomes accessible through intelligent search and AI-powered knowledge discovery.

Built with an open-source mindset. Developed for the future of knowledge sharing.

**Star the repository if you find FeedVault interesting!**
