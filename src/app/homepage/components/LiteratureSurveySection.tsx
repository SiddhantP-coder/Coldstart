import React from 'react';

const papers = [
  {
    id: 'P1',
    title: 'Collaborative Filtering for Implicit Feedback Datasets',
    authors: 'Hu, Y., Koren, Y., & Volinsky, C.',
    venue: 'IEEE ICDM 2008',
    year: '2008',
    contribution: 'Foundational work on matrix factorization for implicit feedback; baseline for cold start comparison.',
    tags: ['Collaborative Filtering', 'Matrix Factorization'],
  },
  {
    id: 'P2',
    title: 'Neural Collaborative Filtering',
    authors: 'He, X., Liao, L., Zhang, H., et al.',
    venue: 'WWW 2017',
    year: '2017',
    contribution: 'Replaces dot product in MF with neural networks; improves non-linear feature interaction modeling.',
    tags: ['NCF', 'Deep Learning', 'Recommendation'],
  },
  {
    id: 'P3',
    title: 'BERT4Rec: Sequential Recommendation with BERT',
    authors: 'Sun, F., Liu, J., Wu, J., et al.',
    venue: 'CIKM 2019',
    year: '2019',
    contribution: 'Applies bidirectional transformer to sequential recommendation; key LLM-based approach studied.',
    tags: ['BERT', 'Sequential Rec', 'Transformer'],
  },
  {
    id: 'P4',
    title: 'LLM-based Explainable Recommendation via Logical Reasoning',
    authors: 'Gao, Y., Sheng, T., Xiang, Y., et al.',
    venue: 'arXiv 2023',
    year: '2023',
    contribution: 'Uses chain-of-thought prompting in LLMs for recommendation; addresses explainability gap.',
    tags: ['LLM', 'Explainability', 'Reasoning'],
  },
  {
    id: 'P5',
    title: 'Feature Engineering for Cold Start Recommendations',
    authors: 'Saveski, M., & Mantrach, A.',
    venue: 'RecSys 2014',
    year: '2014',
    contribution: 'Systematic feature extraction for new item cold start using content and social signals.',
    tags: ['Cold Start', 'Feature Engineering'],
  },
  {
    id: 'P6',
    title: 'P5: Pretrain, Personalize, Prompt for Recommendation',
    authors: 'Geng, S., Liu, S., Fu, Z., et al.',
    venue: 'EMNLP 2022',
    year: '2022',
    contribution: 'Unified text-to-text framework for recommendation tasks using T5; strong baseline for LLM-rec.',
    tags: ['T5', 'Prompt Tuning', 'Unified Model'],
  },
];

export default function LiteratureSurveySection() {
  return (
    <section id="literature" className="py-12 px-4 sm:px-6 lg:px-8 max-w-8xl mx-auto">
      <div className="section-label mb-3">03 · Literature Survey</div>
      <h2 className="text-2xl sm:text-3xl font-semibold mb-2" style={{ color: 'var(--color-navy)' }}>
        Related Work
      </h2>
      <p className="text-sm mb-8" style={{ color: 'var(--color-text-muted)' }}>
        Survey of key papers spanning collaborative filtering, deep learning, and LLM-based recommendation systems.
      </p>
      {/* Comparison table */}
      <div className="overflow-x-auto mb-8 rounded-xl border" style={{ borderColor: 'var(--color-border)' }}>
        <table className="results-table w-full">
          <thead>
            <tr>
              <th style={{ width: '60px' }}>#</th>
              <th>Paper / Authors</th>
              <th>Venue</th>
              <th>Key Contribution</th>
              <th>Tags</th>
            </tr>
          </thead>
          <tbody>
            {papers?.map((p) => (
              <tr key={p?.id}>
                <td>
                  <span
                    className="font-mono text-xs font-semibold"
                    style={{ color: 'var(--color-teal)' }}
                  >
                    {p?.id}
                  </span>
                </td>
                <td>
                  <div className="font-medium text-xs mb-0.5" style={{ color: 'var(--color-navy)' }}>
                    {p?.title}
                  </div>
                  <div className="text-xs" style={{ color: 'var(--color-slate)' }}>
                    {p?.authors} ({p?.year})
                  </div>
                </td>
                <td>
                  <span
                    className="font-mono text-xs px-2 py-0.5 rounded"
                    style={{ background: '#F1F5F9', color: 'var(--color-navy)' }}
                  >
                    {p?.venue}
                  </span>
                </td>
                <td className="text-xs" style={{ color: 'var(--color-text-muted)', maxWidth: '280px' }}>
                  {p?.contribution}
                </td>
                <td>
                  <div className="flex flex-wrap gap-1">
                    {p?.tags?.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-1.5 py-0.5 rounded"
                        style={{ background: '#F0FDFA', color: 'var(--color-teal)', border: '1px solid #99F6E4', fontFamily: 'var(--font-mono)', fontSize: '10px' }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Research gap */}
      <div
        className="rounded-xl p-6"
        style={{ background: '#EEF1F8', border: '1px solid #C7D0E8' }}
      >
        <div className="flex items-start gap-3">
          <span className="text-lg mt-0.5">🔍</span>
          <div>
            <div className="text-sm font-semibold mb-2" style={{ color: 'var(--color-navy)' }}>
              Research Gap Identified
            </div>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
              Existing LLM-based recommendation approaches (P3, P4, P6) do not explicitly address cold start scenarios 
              through structured feature engineering. Traditional cold start solutions (P1, P2, P5) lack semantic 
              richness of modern language models. <strong style={{ color: 'var(--color-navy)' }}>This project bridges 
              the gap</strong> by combining systematic feature engineering with LLM embeddings specifically 
              designed for cold start mitigation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}