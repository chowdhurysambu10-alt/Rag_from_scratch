# What changed from the original Python project

The `sensei-web/` directory is the complete application source for the published Sensei UI and API. The original Python project remains at the repository root. These are two implementations; the hosted UI calls its own `/api/` routes and does not call `Backend/main.py`.

| Area | Original project | Hosted Sensei |
| --- | --- | --- |
| Frontend | HTML, CSS and JavaScript under `Frontend/` | React and TypeScript in `sensei-web/app/page.tsx`; responsive CSS in `app/globals.css` |
| Screens | Original login, chat and document screens | Public landing, dedicated sign-in/signup/reset screens, chat, library, saved history, preferences and upload dialogs |
| Design | Original styling | Light surfaces, black text/buttons, peach and blue accents, circular rotating logo, favicon and mobile layouts |
| Server | Python/FastAPI under `Backend/` | TypeScript HTTP routes in `lib/sensei-api.ts`, hosted as a Cloudflare Worker through Sites |
| RAG orchestration | Python/LangChain pipeline | HTTP calls to existing Groq and Qdrant services, conversation-aware query rewriting, top-six retrieval and source references |
| Embeddings | MiniLM on the Python server | Same model family pinned to an exact revision, fp32 inference in a browser Web Worker, 384 dimensions, 256-token handling and normalized mean pooling |
| PDF ingestion | Python extraction and ingestion | Browser PDF.js extraction, 700-character passages with 120-character overlap, batched embedding and protected indexing endpoints |
| Accounts and history | Supabase | Existing Supabase services retained; bearer verification and private-record ownership checks in the hosted API |
| Document data | Qdrant and Supabase registry | Existing services retained; shared library, uploader-only deletion, no data stored in this Git export |

## Why the backend changed

The hosting adaptation moved PDF processing and model inference into the browser, with a small Worker API coordinating the external services. This fits the selected hosting runtime without running a separate Python server. The original Python files are preserved for study, comparison and independent use.

## Additional behavior implemented

- Source-reference rendering, Markdown sanitization, answer copying and conversation export.
- Signup, sign-in, password-reset/recovery screens and session-aware navigation.
- Per-user chat history, sign-out cleanup and guards against late responses from an earlier session.
- Server validation for document size/page limits, vector dimensions, IDs and ownership.
- Batched PDF ingestion and handling so a PDF cleanup error does not undo an already indexed upload.
- Reduced-motion support for logo animation.

## Provenance and verification

The application files come from hosted Sites version 6, source commit `a85710f1e30878219eca82671088e41fb8f166a8`. GitHub handover additions are this document, the root README link, `sensei-web/README-GITHUB.md`, the placeholder `.dev.vars.example`, and its Git-ignore exception. Application behavior has not been changed for this handover.

Earlier validation covered seven embedding fixtures, sign-in, PDF ingestion, cited answers, follow-up questions, saved history and ownership boundaries. The original test dataset contained 14 documents and 3,445 searchable passages at validation time. Those are historical test counts, not current usage metrics or data included in the repository.

Run the hosted interface using [the setup guide](sensei-web/README-GITHUB.md). Run the original Python app using the existing root README. The hosted source snapshot is independent of GitHub deployment automation: this branch does not modify or redeploy the live Site.
