import type { ProjectDiagram } from "@/types";

// Sources: app/main.py, app/core/security.py, app/api/endpoints/<run endpoint>.py (API, auth, timeout);
// app/services/document_processor.py (download, SHA-256 doc ID, parsing, chunking);
// app/services/retrieval_service.py (pipeline order, index-once check, top-30 -> top-6);
// app/services/embedding_service.py (FastEmbed dense bge-small + sparse BM25);
// app/services/qdrant_service.py (named dense/sparse vectors, prefetch + RRF fusion);
// app/services/rerank_service.py (FlashRank cross-encoder);
// app/services/optimized_llm_service.py (semaphore, complexity prompts, token budget, LLM fallback);
// app/services/cache_service.py (in-memory TTL + Redis, exact and semantic Q&A cache).
export const hybridRagDiagram: ProjectDiagram = {
  caption:
    "Each document is identified by a hash of its bytes, so it is parsed and indexed only once; every question then runs a dense and a BM25 search side by side inside Qdrant, merges them with reciprocal rank fusion, and lets a small cross-encoder choose the six chunks the LLM answers from.",
  source: `flowchart LR
  subgraph api["API"]
    client["Client<br/>doc URL + questions"]
    auth["API key check<br/>Bearer or X-API-Key"]
    ep["FastAPI run endpoint<br/>5-min timeout"]
  end

  subgraph ing["INGEST"]
    dl["Download document<br/>share-link resolver"]
    hash["SHA-256 doc ID<br/>from file bytes"]
    seen{"Already indexed?<br/>memo, then Qdrant"}
    parse["Parse PDF / DOCX / email<br/>PyMuPDF text blocks"]
    chunk["Paragraph chunker<br/>size cap, page numbers"]
  end

  subgraph idx["EMBED + INDEX"]
    dense["Dense embedder<br/>bge-small 384d, local"]
    sparse["Sparse BM25 encoder<br/>FastEmbed, local"]
    qdrant[("Qdrant collection<br/>dense + sparse vectors")]:::store
  end

  subgraph ret["RETRIEVE"]
    qcache["Q&A cache lookup<br/>exact, then semantic"]
    pfd["Dense prefetch<br/>top 60, this doc only"]:::key
    pfs["BM25 prefetch<br/>top 60, this doc only"]:::key
    rrf["Reciprocal Rank Fusion<br/>in Qdrant, top 30"]:::key
    rerank["FlashRank cross-encoder<br/>keep top 6"]:::key
  end

  subgraph ans["ANSWER"]
    sem["Semaphore of 5<br/>questions in parallel"]
    classify["Complexity classifier<br/>picks prompt style"]
    ctx["Context packer<br/>3,500 tokens, Page N tags"]
    gemini["Gemini Flash<br/>model fallback chain"]:::ext
    openai["OpenAI chat<br/>last-resort fallback"]:::ext
    cache[("Redis + in-memory TTL<br/>answers, embeddings")]:::store
    resp["JSON response<br/>one answer per question"]
  end

  client -->|"POST"| auth
  auth -->|"valid key"| ep
  ep --> dl
  dl --> hash
  hash --> seen
  seen -.->|"new doc only"| parse
  parse -.-> chunk
  chunk -.->|"batches of 100"| dense
  chunk -.-> sparse
  dense -.->|"upsert"| qdrant
  sparse -.->|"upsert"| qdrant
  seen -->|"indexed"| qcache
  qcache <-->|"read / write"| cache
  qcache -->|"hit"| resp
  qcache -->|"miss: embed question"| dense
  qcache -->|"miss"| sparse
  dense -->|"query vector"| pfd
  sparse -->|"query terms"| pfs
  qdrant --> pfd
  qdrant --> pfs
  pfd --> rrf
  pfs --> rrf
  rrf -->|"30 candidates"| rerank
  rerank -->|"top 6 chunks"| sem
  sem --> classify
  classify --> ctx
  ctx -->|"prompt"| gemini
  gemini -->|"all models fail"| openai
  gemini -->|"answer"| resp
  openai --> resp
  gemini -->|"store Q&A"| cache`,
};
