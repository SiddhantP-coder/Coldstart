import React from 'react';

const objectives = [
  {
    id: 'O1',
    title: 'Identify Cold Start Scenarios',
    desc: 'Systematically categorize new-user, new-item, and system-level cold start problem variants in collaborative filtering and LLM-based recommendation systems.',
  },
  {
    id: 'O2',
    title: 'Design Feature Engineering Pipeline',
    desc: 'Develop a robust pipeline that extracts semantic, behavioral, and contextual features from limited user/item data using transformer-based language models.',
  },
  {
    id: 'O3',
    title: 'Integrate LLM Representations',
    desc: 'Leverage pre-trained LLMs (GPT, BERT variants) to generate rich item and user embeddings that compensate for sparse interaction histories.',
  },
  {
    id: 'O4',
    title: 'Evaluate Recommendation Quality',
    desc: 'Benchmark the proposed system against baseline models (MF, CF, NCF) using NDCG@K, Precision@K, Recall@K, and MRR metrics.',
  },
  {
    id: 'O5',
    title: 'Optimize for Scalability',
    desc: 'Ensure the system architecture supports real-time inference and horizontal scaling for production-grade recommendation workloads.',
  },
  {
    id: 'O6',
    title: 'Validate on Public Datasets',
    desc: 'Conduct rigorous experiments on MovieLens-1M, Amazon Product Reviews, and Last.fm datasets to demonstrate generalizability.',
  },
];

export default function ProblemObjectivesSection() {
  return (
    <>
      {/* Problem Statement */}
      <section id="problem" className="py-12 px-4 sm:px-6 lg:px-8 max-w-8xl mx-auto">
        <div className="section-label mb-3">01 · Problem Statement</div>
        <h2 className="text-2xl sm:text-3xl font-semibold mb-6" style={{ color: 'var(--color-navy)' }}>
          The Cold Start Challenge
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left: description */}
          <div>
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-text-muted)' }}>
              Recommendation systems face a critical challenge when dealing with <strong style={{ color: 'var(--color-navy)' }}>new users or items</strong> that have 
              little to no interaction history. Traditional collaborative filtering approaches rely heavily on user-item 
              interaction matrices, making them inherently ineffective in cold start scenarios.
            </p>
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-text-muted)' }}>
              Large Language Models, while powerful in understanding semantic relationships, still struggle to provide 
              personalized recommendations without sufficient historical context. The integration of LLMs with 
              systematic feature engineering presents a promising but underexplored direction.
            </p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
              Existing solutions such as content-based filtering, knowledge graphs, and hybrid methods provide partial 
              relief but lack the semantic depth and adaptability required for modern recommendation pipelines serving 
              millions of users with diverse, evolving preferences.
            </p>
          </div>

          {/* Right: problem types */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                type: 'New User',
                icon: '👤',
                desc: 'No prior interaction history available. Cannot build user profile from behavioral signals.',
                severity: 'High',
              },
              {
                type: 'New Item',
                icon: '📦',
                desc: 'Newly added items with zero reviews or ratings cannot be recommended accurately.',
                severity: 'High',
              },
              {
                type: 'System Cold Start',
                icon: '🔄',
                desc: 'Entire system initialization with no historical data — bootstrapping challenge.',
                severity: 'Critical',
              },
              {
                type: 'Data Sparsity',
                icon: '📉',
                desc: 'Even with some data, interaction matrices are >99% sparse in real-world systems.',
                severity: 'Medium',
              },
            ]?.map((item) => (
              <div key={item?.type} className="research-card">
                <div className="text-2xl mb-2">{item?.icon}</div>
                <div className="text-sm font-semibold mb-1" style={{ color: 'var(--color-navy)' }}>
                  {item?.type}
                </div>
                <p className="text-xs leading-relaxed mb-3" style={{ color: 'var(--color-text-muted)' }}>
                  {item?.desc}
                </p>
                <span
                  className="text-xs font-mono px-2 py-0.5 rounded"
                  style={{
                    background: item?.severity === 'Critical' ? '#FEF2F2' : item?.severity === 'High' ? '#FFF7ED' : '#F0FDFA',
                    color: item?.severity === 'Critical' ? '#DC2626' : item?.severity === 'High' ? '#EA580C' : '#0D9488',
                  }}
                >
                  Severity: {item?.severity}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Divider */}
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-px" style={{ background: 'var(--color-border)' }} />
      </div>
      {/* Objectives */}
      <section id="objectives" className="py-12 px-4 sm:px-6 lg:px-8 max-w-8xl mx-auto">
        <div className="section-label mb-3">02 · Objectives</div>
        <h2 className="text-2xl sm:text-3xl font-semibold mb-2" style={{ color: 'var(--color-navy)' }}>
          Research Objectives
        </h2>
        <p className="text-sm mb-8" style={{ color: 'var(--color-text-muted)' }}>
          Six primary objectives guiding the research methodology and experimental design.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {objectives?.map((obj, idx) => (
            <div key={obj?.id} className="research-card flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold shrink-0"
                  style={{ background: 'var(--color-navy)', color: '#fff', fontFamily: 'var(--font-mono)' }}
                >
                  {String(idx + 1)?.padStart(2, '0')}
                </span>
                <span className="text-sm font-semibold" style={{ color: 'var(--color-navy)' }}>
                  {obj?.title}
                </span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                {obj?.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}