'use client';

import React, { useState } from 'react';

const metrics = [
  { name: 'NDCG@10', proposed: 0.847, baseline_ncf: 0.712, baseline_cf: 0.634, baseline_mf: 0.589 },
  { name: 'Precision@10', proposed: 0.823, baseline_ncf: 0.698, baseline_cf: 0.612, baseline_mf: 0.551 },
  { name: 'Recall@10', proposed: 0.791, baseline_ncf: 0.673, baseline_cf: 0.587, baseline_mf: 0.521 },
  { name: 'MRR', proposed: 0.869, baseline_ncf: 0.741, baseline_cf: 0.658, baseline_mf: 0.601 },
  { name: 'Hit Rate@10', proposed: 0.912, baseline_ncf: 0.814, baseline_cf: 0.743, baseline_mf: 0.681 },
];

const datasets = ['MovieLens-1M', 'Amazon Reviews', 'Last.fm'];

export default function ImplementationResultsSection() {
  const [activeDataset, setActiveDataset] = useState('MovieLens-1M');

  return (
    <>
      {/* Divider */}
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-px" style={{ background: 'var(--color-border)' }} />
      </div>
      {/* Implementation */}
      <section id="implementation" className="py-12 px-4 sm:px-6 lg:px-8 max-w-8xl mx-auto">
        <div className="section-label mb-3">07 · Implementation</div>
        <h2 className="text-2xl sm:text-3xl font-semibold mb-2" style={{ color: 'var(--color-navy)' }}>
          Implementation Details
        </h2>
        <p className="text-sm mb-8" style={{ color: 'var(--color-text-muted)' }}>
          Technology stack, training configuration, and experimental setup.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Tech stack */}
          <div className="research-card">
            <div className="text-sm font-semibold mb-4" style={{ color: 'var(--color-navy)' }}>
              Technology Stack
            </div>
            <div className="space-y-3">
              {[
                { category: 'Framework', items: ['PyTorch 2.1', 'HuggingFace Transformers 4.36'] },
                { category: 'LLM Models', items: ['BERT-base-uncased', 'GPT-2 (small)', 'Sentence-BERT'] },
                { category: 'Data Processing', items: ['Pandas', 'NumPy', 'Scikit-learn', 'Apache Spark'] },
                { category: 'Infrastructure', items: ['NVIDIA A100 GPU', 'Python 3.11', 'CUDA 12.0'] },
                { category: 'Experiment Tracking', items: ['MLflow', 'Weights & Biases'] },
              ]?.map((row) => (
                <div key={row?.category} className="flex items-start gap-3">
                  <div
                    className="text-xs font-mono font-semibold shrink-0 pt-0.5"
                    style={{ color: 'var(--color-slate)', width: '120px' }}
                  >
                    {row?.category}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {row?.items?.map((item) => (
                      <span
                        key={item}
                        className="text-xs px-2 py-0.5 rounded"
                        style={{ background: '#F1F5F9', color: 'var(--color-navy)', fontFamily: 'var(--font-mono)', fontSize: '11px' }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Training config */}
          <div className="research-card">
            <div className="text-sm font-semibold mb-4" style={{ color: 'var(--color-navy)' }}>
              Training Configuration
            </div>
            <div className="space-y-2">
              {[
                ['Optimizer', 'AdamW (lr=2e-5, weight_decay=0.01)'],
                ['Batch Size', '256 (train) / 512 (eval)'],
                ['Epochs', '50 (early stopping @ patience=5)'],
                ['Train/Val/Test Split', '70% / 15% / 15%'],
                ['Cold Start Ratio', '20% new users, 15% new items'],
                ['Embedding Dim', '768 (BERT) → 256 (projected)'],
                ['Feature Vector Size', '1024 (fused representation)'],
                ['Evaluation K', 'K ∈ {5, 10, 20}'],
              ]?.map(([key, val]) => (
                <div
                  key={key}
                  className="flex justify-between items-center py-2 border-b text-xs"
                  style={{ borderColor: 'var(--color-border)' }}
                >
                  <span className="font-mono font-medium" style={{ color: 'var(--color-slate)' }}>{key}</span>
                  <span style={{ color: 'var(--color-navy)', fontFamily: 'var(--font-mono)' }}>{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* Divider */}
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-px" style={{ background: 'var(--color-border)' }} />
      </div>
      {/* Results */}
      <section id="results" className="py-12 px-4 sm:px-6 lg:px-8 max-w-8xl mx-auto">
        <div className="section-label mb-3">08 · Results</div>
        <h2 className="text-2xl sm:text-3xl font-semibold mb-2" style={{ color: 'var(--color-navy)' }}>
          Experimental Results
        </h2>
        <p className="text-sm mb-6" style={{ color: 'var(--color-text-muted)' }}>
          Performance comparison of ColdStartAI vs. baseline models across evaluation metrics.
        </p>

        {/* Dataset tabs */}
        <div className="flex gap-2 mb-6">
          {datasets?.map((ds) => (
            <button
              key={ds}
              onClick={() => setActiveDataset(ds)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
              style={{
                background: activeDataset === ds ? 'var(--color-navy)' : '#F1F5F9',
                color: activeDataset === ds ? '#fff' : 'var(--color-slate)',
                fontFamily: 'var(--font-mono)',
              }}
            >
              {ds}
            </button>
          ))}
        </div>

        {/* Key metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { value: '+19.0%', label: 'NDCG@10 vs NCF' },
            { value: '+33.6%', label: 'vs MF baseline' },
            { value: '0.912', label: 'Hit Rate@10' },
            { value: '0.869', label: 'MRR Score' },
          ]?.map((m) => (
            <div key={m?.label} className="metric-card">
              <div className="value">{m?.value}</div>
              <div className="label">{m?.label}</div>
            </div>
          ))}
        </div>

        {/* Bar chart placeholder */}
        <div className="research-card mb-6">
          <div className="text-sm font-semibold mb-1" style={{ color: 'var(--color-navy)' }}>
            Performance Comparison — {activeDataset}
          </div>
          <div className="text-xs mb-6" style={{ color: 'var(--color-text-muted)' }}>
            Evaluation metrics across all baseline models (higher is better)
          </div>

          {/* Bar chart */}
          <div className="overflow-x-auto">
            <div style={{ minWidth: '480px' }}>
              {/* Legend */}
              <div className="flex flex-wrap gap-4 mb-4 text-xs" style={{ fontFamily: 'var(--font-mono)' }}>
                {[
                  { label: 'ColdStartAI (Proposed)', color: 'var(--color-navy)' },
                  { label: 'NCF Baseline', color: '#64748B' },
                  { label: 'CF Baseline', color: '#94A3B8' },
                  { label: 'MF Baseline', color: '#CBD5E1' },
                ]?.map((l) => (
                  <div key={l?.label} className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-sm" style={{ background: l?.color }} />
                    <span style={{ color: 'var(--color-slate)' }}>{l?.label}</span>
                  </div>
                ))}
              </div>

              {/* Chart bars */}
              {metrics?.map((metric) => (
                <div key={metric?.name} className="mb-4">
                  <div className="text-xs font-mono mb-1" style={{ color: 'var(--color-slate)' }}>
                    {metric?.name}
                  </div>
                  <div className="space-y-1">
                    {[
                      { label: 'ColdStartAI', value: metric?.proposed, color: 'var(--color-navy)' },
                      { label: 'NCF', value: metric?.baseline_ncf, color: '#64748B' },
                      { label: 'CF', value: metric?.baseline_cf, color: '#94A3B8' },
                      { label: 'MF', value: metric?.baseline_mf, color: '#CBD5E1' },
                    ]?.map((bar) => (
                      <div key={bar?.label} className="flex items-center gap-2">
                        <div
                          className="text-xs font-mono shrink-0"
                          style={{ width: '80px', color: 'var(--color-slate)', textAlign: 'right' }}
                        >
                          {bar?.label}
                        </div>
                        <div className="flex-1 h-5 rounded-sm overflow-hidden" style={{ background: '#F1F5F9' }}>
                          <div
                            className="h-full rounded-sm flex items-center justify-end pr-2 transition-all duration-700"
                            style={{
                              width: `${bar?.value * 100}%`,
                              background: bar?.color,
                            }}
                          >
                            <span className="text-xs font-mono" style={{ color: bar?.color === '#CBD5E1' ? '#64748B' : '#fff', fontSize: '10px' }}>
                              {bar?.value?.toFixed(3)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Results table */}
        <div className="overflow-x-auto rounded-xl border mb-6" style={{ borderColor: 'var(--color-border)' }}>
          <table className="results-table w-full">
            <thead>
              <tr>
                <th>Metric</th>
                <th>ColdStartAI</th>
                <th>NCF</th>
                <th>Collab. Filter</th>
                <th>Matrix Factor.</th>
                <th>Improvement</th>
              </tr>
            </thead>
            <tbody>
              {metrics?.map((m) => (
                <tr key={m?.name}>
                  <td>
                    <span className="font-mono font-semibold text-xs" style={{ color: 'var(--color-navy)' }}>
                      {m?.name}
                    </span>
                  </td>
                  <td>
                    <span className="font-mono font-semibold text-xs" style={{ color: 'var(--color-teal)' }}>
                      {m?.proposed?.toFixed(3)}
                    </span>
                  </td>
                  <td className="font-mono text-xs">{m?.baseline_ncf?.toFixed(3)}</td>
                  <td className="font-mono text-xs">{m?.baseline_cf?.toFixed(3)}</td>
                  <td className="font-mono text-xs">{m?.baseline_mf?.toFixed(3)}</td>
                  <td>
                    <span
                      className="text-xs px-2 py-0.5 rounded font-mono font-semibold"
                      style={{ background: '#F0FDFA', color: 'var(--color-teal)' }}
                    >
                      +{(((m?.proposed - m?.baseline_ncf) / m?.baseline_ncf) * 100)?.toFixed(1)}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Recommendation Output Sample */}
        <div className="research-card">
          <div className="text-sm font-semibold mb-1" style={{ color: 'var(--color-navy)' }}>
            Sample Recommendation Output
          </div>
          <div className="text-xs mb-4" style={{ color: 'var(--color-text-muted)' }}>
            Top-5 recommendations for a new user with minimal profile data (cold start scenario)
          </div>
          <div className="code-block">
            <div><span className="code-comment">// Input: New User (0 interactions, demographic only)</span></div>
            <div><span className="code-keyword">const</span> userProfile = {'{'}</div>
            <div>&nbsp;&nbsp;age_group: <span className="code-string">"25-34"</span>,</div>
            <div>&nbsp;&nbsp;location: <span className="code-string">"urban"</span>,</div>
            <div>&nbsp;&nbsp;device: <span className="code-string">"mobile"</span>,</div>
            <div>&nbsp;&nbsp;interests: [<span className="code-string">"technology"</span>, <span className="code-string">"science fiction"</span>]</div>
            <div>{'}'}</div>
            <div>&nbsp;</div>
            <div><span className="code-comment">// Output: Top-5 Recommendations</span></div>
            <div><span className="code-keyword">const</span> recommendations = [</div>
            <div>&nbsp;&nbsp;{'{'} rank: 1, item: <span className="code-string">"Inception (2010)"</span>, score: <span className="code-func">0.923</span>, confidence: <span className="code-string">"high"</span> {'}'},</div>
            <div>&nbsp;&nbsp;{'{'} rank: 2, item: <span className="code-string">"Ex Machina (2014)"</span>, score: <span className="code-func">0.891</span>, confidence: <span className="code-string">"high"</span> {'}'},</div>
            <div>&nbsp;&nbsp;{'{'} rank: 3, item: <span className="code-string">"The Matrix (1999)"</span>, score: <span className="code-func">0.874</span>, confidence: <span className="code-string">"high"</span> {'}'},</div>
            <div>&nbsp;&nbsp;{'{'} rank: 4, item: <span className="code-string">"Interstellar (2014)"</span>, score: <span className="code-func">0.856</span>, confidence: <span className="code-string">"medium"</span> {'}'},</div>
            <div>&nbsp;&nbsp;{'{'} rank: 5, item: <span className="code-string">"Blade Runner 2049"</span>, score: <span className="code-func">0.841</span>, confidence: <span className="code-string">"medium"</span> {'}'}</div>
            <div>]</div>
          </div>
        </div>
      </section>
    </>
  );
}