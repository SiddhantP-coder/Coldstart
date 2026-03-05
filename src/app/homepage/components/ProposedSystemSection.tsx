import React from 'react';

export default function ProposedSystemSection() {
  return (
    <>
      {/* Divider */}
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-px" style={{ background: 'var(--color-border)' }} />
      </div>
      <section id="proposed" className="py-12 px-4 sm:px-6 lg:px-8 max-w-8xl mx-auto">
        <div className="section-label mb-3">04 · Proposed System</div>
        <h2 className="text-2xl sm:text-3xl font-semibold mb-2" style={{ color: 'var(--color-navy)' }}>
          Proposed Methodology
        </h2>
        <p className="text-sm mb-8" style={{ color: 'var(--color-text-muted)' }}>
          A three-tier hybrid system combining feature engineering, LLM embeddings, and adaptive recommendation scoring.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {[
            {
              tier: 'Tier 1',
              title: 'Feature Engineering Layer',
              color: '#EEF1F8',
              borderColor: '#C7D0E8',
              textColor: 'var(--color-navy)',
              points: [
                'User demographic feature extraction',
                'Item content feature vectorization',
                'Contextual signal aggregation',
                'Cross-domain feature transfer',
                'Sparse-to-dense feature mapping',
              ],
            },
            {
              tier: 'Tier 2',
              title: 'LLM Embedding Module',
              color: 'var(--color-navy)',
              borderColor: 'var(--color-navy)',
              textColor: '#fff',
              points: [
                'Pre-trained LLM encoder (BERT/GPT)',
                'Semantic item description encoding',
                'User intent representation',
                'Zero-shot profile generation',
                'Embedding fine-tuning on domain data',
              ],
            },
            {
              tier: 'Tier 3',
              title: 'Adaptive Scoring Engine',
              color: '#F0FDFA',
              borderColor: '#0D9488',
              textColor: 'var(--color-teal)',
              points: [
                'Hybrid score fusion mechanism',
                'Cold start confidence weighting',
                'Diversity-aware re-ranking',
                'Real-time score computation',
                'Feedback loop integration',
              ],
            },
          ]?.map((tier) => (
            <div
              key={tier?.tier}
              className="rounded-xl p-6"
              style={{ background: tier?.color, border: `1.5px solid ${tier?.borderColor}` }}
            >
              <div
                className="text-xs font-mono font-semibold mb-1"
                style={{ color: tier?.textColor, opacity: 0.7 }}
              >
                {tier?.tier}
              </div>
              <div
                className="text-base font-semibold mb-4"
                style={{ color: tier?.textColor }}
              >
                {tier?.title}
              </div>
              <ul className="space-y-2">
                {tier?.points?.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-xs leading-relaxed"
                    style={{ color: tier?.textColor, opacity: tier?.color === 'var(--color-navy)' ? 0.85 : 1 }}
                  >
                    <span className="mt-0.5 shrink-0">▸</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Advantages */}
        <div className="research-card">
          <div className="text-sm font-semibold mb-4" style={{ color: 'var(--color-navy)' }}>
            Advantages Over Existing Approaches
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Semantic Richness', desc: 'LLM embeddings capture nuanced semantic relationships beyond keyword matching.' },
              { label: 'Cold Start Resilience', desc: 'Feature engineering compensates for missing interaction data effectively.' },
              { label: 'Domain Generalization', desc: 'Cross-domain feature transfer enables quick adaptation to new domains.' },
              { label: 'Interpretability', desc: 'Engineered features provide explainable basis for recommendation decisions.' },
            ]?.map((adv) => (
              <div key={adv?.label}>
                <div className="text-xs font-semibold mb-1" style={{ color: 'var(--color-teal)' }}>
                  ✓ {adv?.label}
                </div>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                  {adv?.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}