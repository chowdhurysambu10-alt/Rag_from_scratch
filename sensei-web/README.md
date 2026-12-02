# Sensei

A document assistant with a public landing page, a dedicated account entry screen, and Supabase sign-in for document chat, PDF uploads, and private conversation history. The shared knowledge library uses the existing Qdrant collection. Groq generates grounded answers with source references.

## Runtime

- React/Vinext frontend and Cloudflare Worker HTTP routes hosted by Sites.
- MiniLM fp32 ONNX embeddings run in a browser Web Worker. The model is downloaded on first use and cached by the browser. The pinned revision and 256-token truncation preserve compatibility with the original Python vectors.
- PDF text extraction runs in the browser. Supported uploads: searchable PDFs, at most 20 MB, 400 pages, and 5,000 chunks. Documents are shared with signed-in Sensei members. Only uploaders may remove their uploads.
- Supabase stores accounts, conversations, messages, and the document registry. Server routes verify the Supabase token and check ownership on every private-record operation.

## Environment

Configure these in Sites runtime secrets, never in source: SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, QDRANT_URL, QDRANT_API_KEY, QDRANT_COLLECTION, GROQ_API_KEY, GROQ_MODEL. Only the Supabase URL and publishable key are returned to the browser. Add the published origin to the Supabase Auth Redirect URLs for confirmation and recovery emails.

## Development

Install with `npm install`, run `npm run dev -- --hostname 127.0.0.1 --port 5173`, and type-check with `npx tsc --noEmit`. Preserve the Sites Vite integration and `.openai/hosting.json` when publishing.

## Validation

Browser embedding vectors were compared with seven original Python fixtures, including multilingual, empty, and long text: maximum absolute error 3.77e-7. Browser checks covered sign-in, PDF extraction/upload/indexing, cited answers, follow-up questions, and history. API checks covered guest access, invalid tokens, ownership isolation, vector validation, and protected document deletion.

The original project and existing cloud data remain in their existing services. Hosting does not add a separate Python server. Existing service quotas still apply.

## Interface flow

Guests see the public landing page, then select Start chatting or Sign in. Authentication opens the chat workspace. Signing out returns to the landing page. The logo uses circular clipping throughout, with rotation on the welcome, authentication, and answer-preparation states; reduced-motion preferences disable rotation. The workspace omits the decorative dropdown, feature cards, and privacy card.
