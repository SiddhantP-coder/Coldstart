import React from 'react';

export default function ArchitectureSection() {
  return (
    <>
      {/* Divider */}
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-px" style={{ background: 'var(--color-border)' }} />
      </div>
      <section id="architecture" className="py-12 px-4 sm:px-6 lg:px-8 max-w-8xl mx-auto">
        <div className="section-label mb-3">05 · System Architecture</div>
        <h2 className="text-2xl sm:text-3xl font-semibold mb-2" style={{ color: 'var(--color-navy)' }}>
          Architecture Diagram
        </h2>
        <p className="text-sm mb-8" style={{ color: 'var(--color-text-muted)' }}>
          End-to-end system architecture showing data flow from raw input to personalized recommendation output.
        </p>

        {/* Architecture Diagram */}
        <div
          className="rounded-xl p-6 sm:p-8 mb-6"
          style={{ background: '#F8FAFC', border: '1.5px solid var(--color-border)' }}
        >
          {/* Top: Input Sources */}
          <div className="text-center text-xs font-mono font-semibold mb-4" style={{ color: 'var(--color-slate)' }}>
            INPUT SOURCES
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
            {['User Profile Data', 'Item Metadata', 'Interaction Logs', 'Contextual Signals']?.map((src) => (
              <div key={src} className="arch-box text-center" style={{ fontSize: '11px' }}>
                {src}
              </div>
            ))}
          </div>

          {/* Arrow down */}
          <div className="flex justify-center mb-4">
            <div className="flex flex-col items-center">
              <div className="w-px h-6" style={{ background: '#94A3B8' }} />
              <div style={{ color: '#94A3B8', fontSize: '16px' }}>▼</div>
            </div>
          </div>

          {/* Feature Engineering Layer */}
          <div className="text-center text-xs font-mono font-semibold mb-3" style={{ color: 'var(--color-slate)' }}>
            FEATURE ENGINEERING LAYER
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
            {[
              { label: 'Statistical Features\n(Mean, Variance, Frequency)', accent: false },
              { label: 'Semantic Features\n(TF-IDF, Word2Vec, LLM Embeds)', accent: true },
              { label: 'Behavioral Features\n(Click patterns, Dwell time)', accent: false },
            ]?.map((box) => (
              <div
                key={box?.label}
                className={`arch-box ${box?.accent ? 'accent' : ''}`}
                style={{ whiteSpace: 'pre-line', lineHeight: '1.5', fontSize: '11px' }}
              >
                {box?.label}
              </div>
            ))}
          </div>

          {/* Arrow down */}
          <div className="flex justify-center mb-4">
            <div className="flex flex-col items-center">
              <div className="w-px h-6" style={{ background: '#94A3B8' }} />
              <div style={{ color: '#94A3B8', fontSize: '16px' }}>▼</div>
            </div>
          </div>

          {/* LLM Core */}
          <div className="text-center text-xs font-mono font-semibold mb-3" style={{ color: 'var(--color-slate)' }}>
            LLM PROCESSING CORE
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 max-w-2xl mx-auto">
            <div className="arch-box primary" style={{ fontSize: '11px' }}>
              Pre-trained LLM Encoder<br />
              <span style={{ opacity: 0.7, fontSize: '10px' }}>(BERT-base / GPT-2)</span>
            </div>
            <div className="arch-box primary" style={{ fontSize: '11px' }}>
              Cold Start Adapter Module<br />
              <span style={{ opacity: 0.7, fontSize: '10px' }}>(Fine-tuned on sparse data)</span>
            </div>
          </div>

          {/* Arrow down */}
          <div className="flex justify-center mb-4">
            <div className="flex flex-col items-center">
              <div className="w-px h-6" style={{ background: '#94A3B8' }} />
              <div style={{ color: '#94A3B8', fontSize: '16px' }}>▼</div>
            </div>
          </div>

          {/* Fusion & Scoring */}
          <div className="text-center text-xs font-mono font-semibold mb-3" style={{ color: 'var(--color-slate)' }}>
            FUSION & SCORING
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
            {['Feature Fusion\n(Concatenation + Attention)', 'Hybrid Score\nComputation', 'Diversity-aware\nRe-ranking']?.map((box) => (
              <div
                key={box}
                className="arch-box"
                style={{ whiteSpace: 'pre-line', lineHeight: '1.5', fontSize: '11px' }}
              >
                {box}
              </div>
            ))}
          </div>

          {/* Arrow down */}
          <div className="flex justify-center mb-4">
            <div className="flex flex-col items-center">
              <div className="w-px h-6" style={{ background: '#94A3B8' }} />
              <div style={{ color: '#94A3B8', fontSize: '16px' }}>▼</div>
            </div>
          </div>

          {/* Output */}
          <div className="text-center text-xs font-mono font-semibold mb-3" style={{ color: 'var(--color-slate)' }}>
            RECOMMENDATION OUTPUT
          </div>
          <div className="max-w-sm mx-auto">
            <div
              className="rounded-xl p-4 text-center"
              style={{ background: 'var(--color-navy)', color: '#fff' }}
            >
              <div className="font-mono text-xs font-semibold mb-1">Top-K Recommendations</div>
              <div className="text-xs opacity-70">Ranked list with confidence scores + explanations</div>
            </div>
          </div>
        </div>

        {/* Component descriptions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { comp: 'Data Ingestion API', desc: 'REST API layer accepting user/item data in JSON format with schema validation.' },
            { comp: 'Feature Store', desc: 'Redis-based feature cache for low-latency feature retrieval during inference.' },
            { comp: 'LLM Inference Server', desc: 'TorchServe deployment of fine-tuned BERT model with batched inference support.' },
            { comp: 'Scoring Engine', desc: 'Weighted ensemble combiner with configurable cold-start confidence decay.' },
            { comp: 'Recommendation API', desc: 'GraphQL endpoint returning ranked items with explanation metadata.' },
            { comp: 'Feedback Collector', desc: 'Asynchronous click/rating event processor for online model updating.' },
          ]?.map((c) => (
            <div key={c?.comp} className="research-card">
              <div className="text-xs font-mono font-semibold mb-1" style={{ color: 'var(--color-teal)' }}>
                {c?.comp}
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                {c?.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}