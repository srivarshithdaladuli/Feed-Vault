<<<<<<< HEAD
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
=======
# FeedVault

**An AI-powered knowledge platform for collecting, processing, indexing, and searching knowledge using semantic search.**

FeedVault is an open-source project designed to turn contributed knowledge into searchable information. It combines document processing, AI embeddings, and vector search to help users discover relevant information through natural-language queries.

## Features

- User authentication with Supabase
- Knowledge contributions
- Document uploads (PDF, DOC, DOCX, TXT)
- Text extraction and processing
- AI-powered embeddings using OpenAI
- Semantic search using Supabase and pgvector
- Contribution approval and administrative indexing
- Bitcoin testnet payment integration

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | Application framework |
| TypeScript | Type safety |
| React | User interface |
| Supabase | Authentication and database |
| PostgreSQL | Data storage |
| pgvector | Vector similarity search |
| OpenAI | Text embeddings |
| BTCPay Server | Planned Bitcoin payment infrastructure |

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/srivarshithdaladuli/Feed-Vault.git
cd Feed-Vault
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
SUPABASE_SECRET_KEY=your_supabase_secret_key
OPENAI_API_KEY=your_openai_api_key
```

Never commit `.env.local` or expose secret keys in client-side code.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Status

FeedVault is currently under active development.

Core document extraction, embedding generation, and semantic search functionality have been implemented. Additional work is required for production deployment, payment verification, security hardening, and access-control policies.

Bitcoin payment functionality currently uses testnet. Testnet Bitcoin has no monetary value.

## Contributing

Contributions, suggestions, and bug reports are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Submit a pull request.

## Security

Do not commit API keys, passwords, database credentials, or other sensitive information. Please report security vulnerabilities privately rather than publishing exploit details.

## License

The license will be added before the first public release.
>>>>>>> origin/main
