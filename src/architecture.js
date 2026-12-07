// Layers top (what people use) to bottom (models/data). Verified against each repo's README and code.
export const showpiece = [
  { name: "Source document", detail: "A freight PDF, a label photo or FORTRAN source" },
  { name: "Reading", detail: "Native PDF input, PaddleOCR, or vector retrieval" },
  { name: "Model or rules", detail: "Claude reads, rules compare, GPT-4o-mini explains" },
  { name: "Checks", detail: "Confidence scores, needs-review flags, a distance cutoff" },
  { name: "Answer with its source", detail: "A highlighted box, compared fields, or file:line references" },
];
export const architecture = {
  legacylens: [
    { name: "Vue web UI + CLI", detail: "Plain-English questions about FORTRAN subroutines" },
    { name: "FastAPI service", detail: "Ask, explain, translate, impact and document endpoints" },
    { name: "Retrieval pipeline", detail: "Vector search, keyword re-rank, call-graph indices" },
    { name: "ChromaDB vectors", detail: "Syntax-aware FORTRAN chunks with metadata" },
    { name: "Voyage + GPT-4o-mini", detail: "code-3 embeddings; answers asked to cite file:line" },
  ],
  freight: [
    { name: "Next.js review UI", detail: "PDF viewer, highlights, a needs-review panel" },
    { name: "Extract API route", detail: "One proxied call, cached by the file's SHA-256" },
    { name: "Locate and score", detail: "Matches values to the pdf.js text layer, scores confidence" },
    { name: "Claude native PDF", detail: "Reads scans and digital PDFs with a strict schema" },
  ],
  docqa: [
    { name: "Web UI", detail: "Upload a document and a batch of questions" },
    { name: "FastAPI service", detail: "One process serves the API, UI and index" },
    { name: "FAISS retrieval", detail: "In-memory index cached by the document's SHA-256" },
    { name: "Answer gates", detail: "Similarity floor, then found-flag and citation checks" },
    { name: "OpenAI models", detail: "text-embedding-3-small embeds, gpt-4o-mini answers" },
  ],
  agentforge: [
    { name: "React chat UI", detail: "Inline data cards, portfolio sidebar, confidence banner" },
    { name: "FastAPI service", detail: "Chat endpoint with JWT auth and request IDs" },
    { name: "LangGraph agent", detail: "Tool-calling loop with checkpointed memory" },
    { name: "Verification pipeline", detail: "Four verifiers; the worst confidence wins" },
    { name: "Claude Sonnet", detail: "Calls tools over live Ghostfolio data" },
  ],
  labels: [
    { name: "Reviewer queue UI", detail: "Approve, reject or ask for a better image" },
    { name: "FastAPI + Jinja2", detail: "Server-rendered single-label and queue pages" },
    { name: "PaddleOCR", detail: "Local text extraction, weights baked into the image" },
    { name: "Rule matching", detail: "Fuzzy field compare; never auto-approves" },
  ],
  footprints: [
    { name: "Next.js game UI", detail: "Map, trail and level screens for kids" },
    { name: "Game logic", detail: "Levels, hints and progress as tested pure code" },
    { name: "Owl API route", detail: "Validates input, rate-limits, falls back to written hints" },
    { name: "Reply guard", detail: "Checks every reply, retries once, blocks answer leaks" },
    { name: "Groq gpt-oss", detail: "The 120b model, failing over to 20b" },
  ],
};
