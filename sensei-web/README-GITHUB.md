# Run the hosted Sensei code locally

This directory contains the complete source of Sensei Sites version 6, including its light UI, centered animated logo, favicon, backend routes, embedding worker, dependencies and build integration.

Original hosted source commit: `a85710f1e30878219eca82671088e41fb8f166a8`.
Live site: https://sensei-knowledge-studio.mattestone1.chatgpt.site

## Start

Install Node.js 22.13 or newer (Node 24 was used for validation), then:

```sh
git clone --branch sensei-hosted-app https://github.com/chowdhurysambu10-alt/Rag_from_scratch.git
cd Rag_from_scratch/sensei-web
npm run install:ci
cp .dev.vars.example .dev.vars
# Fill in .dev.vars using your existing Supabase, Qdrant and Groq settings.
npm run dev
```

Open the Local URL printed by the server, normally http://localhost:5173. On Windows, copy `.dev.vars.example` to `.dev.vars` using your editor or file manager. The local application uses the same external databases when you configure the existing service credentials.

Add the exact local origin you use (for example `http://localhost:5173` or `http://127.0.0.1:5173`) to Supabase Authentication's allowed Redirect URLs for confirmation and password recovery. Existing-account sign-in uses Supabase directly. Do not replace the production redirect URL when adding local development origins.

The landing page can render without credentials, but sign-in and document operations need the real service configuration. No credentials, accounts, chat records, uploaded documents or Qdrant vector snapshots are included in this export.

## Checks and build

```sh
npx tsc --noEmit
npm run build
```

Use `npm run dev` for local development. The output is a Cloudflare Worker application, not a Python server or a static-only site. Hosting on another provider requires a compatible Worker environment or a backend adaptation. The existing `.openai/hosting.json` identifies the current Sensei Site; keep it for that Site, and use the Sites workflow to register a different Site if creating a separate hosted copy. Pushing this GitHub branch does not automatically deploy the existing Site.

## Where to edit

| Area | File |
| --- | --- |
| Landing, account screens, chat, library, history, PDF upload | `app/page.tsx` |
| Light palette, responsive layout and animations | `app/globals.css` |
| Page metadata and favicon declarations | `app/layout.tsx` |
| HTTP route adapter | `app/api/[...path]/route.ts` |
| Authentication, conversations, Groq, Qdrant and document operations | `lib/sensei-api.ts` |
| Browser MiniLM embeddings | `public/embedding-worker.js` |
| Logo and favicon assets | `public/assets/`, `public/sensei-icon*` |
| Worker entry and hosting integration | `worker/index.ts`, `vite.config.ts`, `scripts/` |

The included `components/ui`, `vendor`, connector helpers and build scripts are part of the complete source snapshot. Some are starter utilities rather than features used by Sensei. The `db/`, `drizzle/` and D1 examples are starter scaffolding; Sensei uses Supabase and Qdrant, with D1 and R2 disabled in the hosting manifest.

## Existing data or fresh services

To access your existing documents and chat history, use the same Supabase project, Qdrant collection and compatible embedding model. No database migration or data copy is performed by this export.

For a separate empty environment, review the original repository's `supabase_schema.sql` and `SQL_FIXES.sql` together before applying them to the new database. These are the original schema scripts, not a live database export. The backend uses `conversations`, `messages` and `shared_documents`, together with Supabase Auth. Preserve RLS and account ownership checks. The shared-document registry and Qdrant collection must describe the same documents.

Create a Qdrant collection with a single unnamed 384-dimensional vector and cosine distance, then upload PDFs through Sensei. Payloads contain `page_content` and `metadata` fields. Filtered operations use `metadata.document_id`; configure a keyword payload index for this field if required by your Qdrant collection's indexing settings. Reuse the existing collection for existing data; never recreate it just to run the UI.

The browser downloads the pinned MiniLM model on first use and caches it. It needs access to the model host and jsDelivr. Use Preferences → Prepare before a demonstration. PDF uploads must contain selectable text, with limits of 20 MB, 400 pages and 5,000 passages. Scanned-PDF OCR is not implemented. Documents are shared among signed-in users; chats are private to their owners.
