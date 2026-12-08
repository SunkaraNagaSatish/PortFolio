import { useState } from 'react';

const PRESET_QUERIES = [
  {
    query: '🎙️ Voice AI & Barge-In Interrupts',
    vector: '[0.892, 0.412, -0.105, 0.741, 0.655...]',
    results: [
      {
        score: '0.97',
        source: 'iQode / Motherson Group — TalentAI',
        chunk:
          'Integrated ElevenLabs WebSocket API & Azure Speech SDK for real-time voice interviews. Implemented barge-in interrupt system allowing candidates to interject mid-sentence.',
      },
      {
        score: '0.91',
        source: 'iQode — Email Automation Platform',
        chunk:
          'Built specialized notification and SLA monitoring agents integrated with Snowflake DB for workflow automation.',
      },
    ],
  },
  {
    query: '🧠 RAG & Vector Search Pipeline',
    vector: '[0.941, 0.812, 0.320, -0.198, 0.874...]',
    results: [
      {
        score: '0.98',
        source: 'ChromaDB + PostgreSQL Pipeline',
        chunk:
          'Permission-aware retrieval pipelines on ChromaDB vector store + PostgreSQL. Built intelligent document retrieval for Motherson Group KIP Patent Assistant.',
      },
      {
        score: '0.92',
        source: 'iQode — Email Automation Platform',
        chunk:
          'Created a semantic layer in Snowflake supporting LLM-driven data retrieval and Natural Language-to-SQL via Snowflake Cortex AI.',
      },
    ],
  },
  {
    query: '⚡ React & Enterprise Architecture',
    vector: '[0.785, 0.952, -0.210, 0.814, 0.490...]',
    results: [
      {
        score: '0.96',
        source: 'Motherson Group — KIP Bot',
        chunk:
          'Owned KIP Bot frontend architecture end-to-end with React v19, TypeScript, RTK Query caching, Okta SSO PKCE auth, and Azure DevOps CI/CD.',
      },
      {
        score: '0.93',
        source: 'Captelex Software Technologies',
        chunk:
          'Built Next.js SSR platform & OpenAI form builder delivering 40% SEO lift, 50% faster form creation, and 30% higher engagement.',
      },
    ],
  },
];

export default function RagSandbox() {
  const [activeQueryIndex, setActiveQueryIndex] = useState(0);
  const [isSearching, setIsSearching] = useState(false);

  const activeData = PRESET_QUERIES[activeQueryIndex];

  const handleSelectQuery = (index) => {
    setIsSearching(true);
    setActiveQueryIndex(index);
    setTimeout(() => setIsSearching(false), 400);
  };

  return (
    <div className="rag-sandbox-card reveal">
      <div className="rag-sandbox-header">
        <div className="rag-title-wrap">
          <span className="rag-badge">LIVE RAG SANDBOX</span>
          <h3>Interactive Vector Search &amp; Grounded Retrieval</h3>
        </div>
        <div className="rag-status-chip">ChromaDB + Cosine Distance</div>
      </div>

      {/* Preset Query Chips */}
      <div className="rag-presets">
        {PRESET_QUERIES.map((item, idx) => (
          <button
            key={item.query}
            type="button"
            className={`rag-preset-btn ${idx === activeQueryIndex ? 'active' : ''}`}
            onClick={() => handleSelectQuery(idx)}
          >
            {item.query}
          </button>
        ))}
      </div>

      {/* RAG Search Visualization */}
      <div className="rag-visualizer">
        {/* Stage 1: Vectorization */}
        <div className="rag-stage">
          <div className="stage-label">
            <span className="stage-num">01</span> Vector Embedding (1536-dim)
          </div>
          <div className="stage-content vector-box">
            <code>{activeData.vector}</code>
            <span className="vector-tag">Normalized Float32</span>
          </div>
        </div>

        {/* Stage 2: K-NN Similarity Results */}
        <div className="rag-stage">
          <div className="stage-label">
            <span className="stage-num">02</span> Grounded Vector Matches (k=2)
          </div>
          <div className="stage-content results-box">
            {isSearching ? (
              <div className="rag-loading">
                <span className="tool-spinner" /> Querying ChromaDB vector space...
              </div>
            ) : (
              activeData.results.map((res, rIdx) => (
                <div key={rIdx} className="rag-result-item">
                  <div className="rag-res-head">
                    <span className="rag-score">
                      Match {rIdx + 1} • Similarity: <strong>{res.score}</strong>
                    </span>
                    <span className="rag-source">{res.source}</span>
                  </div>
                  <p className="rag-chunk">&ldquo;{res.chunk}&rdquo;</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
