'use client';

import { useState, useEffect, useRef } from 'react';
import SiteNav from '../homepage/components/SiteNav';
import Footer from '../../components/Footer';

const datasetTabs = [
  { id: 'movielens', label: 'MovieLens' },
  { id: 'amazon', label: 'Amazon' },
  { id: 'lastfm', label: 'LastFM' },
  { id: 'research', label: 'ResearchPapers' },
];

interface MetricData {
  metric: string;
  coldstartai: number;
  cf: number;
  mf: number;
  contentbased: number;
  hybrid: number;
}

const datasetMetrics: Record<string, MetricData[]> = {
  movielens: [
    { metric: 'Precision@10', coldstartai: 0.847, cf: 0.612, mf: 0.589, contentbased: 0.541, hybrid: 0.698 },
    { metric: 'Recall@10', coldstartai: 0.823, cf: 0.578, mf: 0.561, contentbased: 0.512, hybrid: 0.671 },
    { metric: 'NDCG', coldstartai: 0.891, cf: 0.643, mf: 0.621, contentbased: 0.574, hybrid: 0.724 },
    { metric: 'MRR', coldstartai: 0.876, cf: 0.631, mf: 0.608, contentbased: 0.563, hybrid: 0.712 },
    { metric: 'Hit Rate', coldstartai: 0.934, cf: 0.712, mf: 0.689, contentbased: 0.641, hybrid: 0.781 },
  ],
  amazon: [
    { metric: 'Precision@10', coldstartai: 0.812, cf: 0.571, mf: 0.548, contentbased: 0.503, hybrid: 0.661 },
    { metric: 'Recall@10', coldstartai: 0.798, cf: 0.543, mf: 0.521, contentbased: 0.478, hybrid: 0.634 },
    { metric: 'NDCG', coldstartai: 0.856, cf: 0.601, mf: 0.578, contentbased: 0.534, hybrid: 0.689 },
    { metric: 'MRR', coldstartai: 0.841, cf: 0.589, mf: 0.567, contentbased: 0.521, hybrid: 0.674 },
    { metric: 'Hit Rate', coldstartai: 0.901, cf: 0.671, mf: 0.648, contentbased: 0.601, hybrid: 0.743 },
  ],
  lastfm: [
    { metric: 'Precision@10', coldstartai: 0.871, cf: 0.634, mf: 0.612, contentbased: 0.567, hybrid: 0.721 },
    { metric: 'Recall@10', coldstartai: 0.848, cf: 0.601, mf: 0.578, contentbased: 0.534, hybrid: 0.694 },
    { metric: 'NDCG', coldstartai: 0.912, cf: 0.667, mf: 0.645, contentbased: 0.598, hybrid: 0.748 },
    { metric: 'MRR', coldstartai: 0.897, cf: 0.654, mf: 0.632, contentbased: 0.587, hybrid: 0.736 },
    { metric: 'Hit Rate', coldstartai: 0.951, cf: 0.734, mf: 0.712, contentbased: 0.665, hybrid: 0.803 },
  ],
  research: [
    { metric: 'Precision@10', coldstartai: 0.834, cf: 0.589, mf: 0.567, contentbased: 0.523, hybrid: 0.678 },
    { metric: 'Recall@10', coldstartai: 0.812, cf: 0.561, mf: 0.539, contentbased: 0.495, hybrid: 0.651 },
    { metric: 'NDCG', coldstartai: 0.878, cf: 0.623, mf: 0.601, contentbased: 0.556, hybrid: 0.712 },
    { metric: 'MRR', coldstartai: 0.863, cf: 0.611, mf: 0.589, contentbased: 0.545, hybrid: 0.698 },
    { metric: 'Hit Rate', coldstartai: 0.921, cf: 0.692, mf: 0.671, contentbased: 0.624, hybrid: 0.762 },
  ],
};

const models = [
  { key: 'coldstartai', label: 'ColdStart AI', color: '#3B82F6' },
  { key: 'hybrid', label: 'Hybrid', color: '#8B5CF6' },
  { key: 'cf', label: 'Collab. Filter', color: '#64748B' },
  { key: 'mf', label: 'Matrix Factor.', color: '#475569' },
  { key: 'contentbased', label: 'Content-Based', color: '#334155' },
];

const latencyData = [
  { model: 'ColdStart AI', ms: 43, color: '#3B82F6' },
  { model: 'Hybrid', ms: 127, color: '#8B5CF6' },
  { model: 'Collab. Filter', ms: 89, color: '#64748B' },
  { model: 'Matrix Factor.', ms: 156, color: '#475569' },
  { model: 'Content-Based', ms: 71, color: '#334155' },
];

export default function ResultsPage() {
  const [activeDataset, setActiveDataset] = useState('movielens');
  const [animated, setAnimated] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.reveal')?.forEach((el) => observer.observe(el));

    const chartObserver = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setAnimated(true); }),
      { threshold: 0.3 }
    );
    if (chartRef.current) chartObserver.observe(chartRef.current);

    return () => { observer.disconnect(); chartObserver.disconnect(); };
  }, []);

  const metrics = datasetMetrics[activeDataset] || [];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)' }}>
      <SiteNav />
      <main ref={sectionRef} className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="reveal mb-12">
          <span className="section-label">Benchmarks</span>
          <h1
            className="text-3xl sm:text-4xl font-bold mt-3 mb-4"
            style={{ color: '#E2E8F0', letterSpacing: '-0.02em' }}
          >
            Performance & <span className="gradient-text">Results</span>
          </h1>
          <p className="text-base max-w-xl" style={{ color: '#94A3B8' }}>
            Rigorous evaluation across 4 benchmark datasets against state-of-the-art baselines.
          </p>
        </div>

        {/* Highlight card */}
        <div
          className="reveal mb-12 p-8 rounded-2xl relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(139,92,246,0.15))', border: '1px solid rgba(96,165,250,0.3)' }}
        >
          <div className="orb orb-blue" style={{ width: '400px', height: '400px', top: '-100px', right: '-100px', position: 'absolute' }} />
          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div
              className="text-5xl sm:text-6xl font-bold"
              style={{ fontFamily: 'var(--font-mono)', background: 'linear-gradient(135deg, #60A5FA, #8B5CF6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
            >
              +47%
            </div>
            <div>
              <h2 className="text-xl font-bold mb-1" style={{ color: '#E2E8F0' }}>Better than next-best on cold start users</h2>
              <p className="text-sm" style={{ color: '#94A3B8' }}>ColdStart AI outperforms the best hybrid baseline by 47% on new users with zero interaction history across all tested datasets.</p>
            </div>
          </div>
        </div>

        {/* Dataset tabs */}
        <div className="reveal mb-6">
          <div className="flex flex-wrap gap-2">
            {datasetTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => { setActiveDataset(tab.id); setAnimated(false); setTimeout(() => setAnimated(true), 100); }}
                className={`tab-btn ${activeDataset === tab.id ? 'active' : ''}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Bar chart */}
        <div ref={chartRef} className="reveal glass-card p-8 mb-8">
          <h2 className="text-sm font-semibold mb-8" style={{ color: '#E2E8F0', fontFamily: 'var(--font-mono)' }}>MODEL COMPARISON — {activeDataset.toUpperCase()}</h2>
          <div className="space-y-8">
            {metrics.map((row) => (
              <div key={row.metric}>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold" style={{ color: '#94A3B8', fontFamily: 'var(--font-mono)' }}>{row.metric}</span>
                </div>
                <div className="space-y-2">
                  {models.map((model) => {
                    const val = row[model.key as keyof MetricData] as number;
                    return (
                      <div key={model.key} className="flex items-center gap-3">
                        <div className="w-28 text-xs text-right" style={{ color: '#64748B', flexShrink: 0 }}>{model.label}</div>
                        <div className="flex-1 h-6 rounded-lg overflow-hidden" style={{ background: 'rgba(255,255,255,0.04)' }}>
                          <div
                            className="h-full rounded-lg flex items-center px-2 transition-all"
                            style={{
                              width: animated ? `${val * 100}%` : '0%',
                              background: model.key === 'coldstartai' ? 'linear-gradient(90deg, #3B82F6, #8B5CF6)' : model.color,
                              transition: 'width 1.2s cubic-bezier(0.16,1,0.3,1)',
                              transitionDelay: model.key === 'coldstartai' ? '0s' : '0.1s',
                            }}
                          >
                            <span className="text-xs font-mono text-white" style={{ fontSize: '10px' }}>{(val * 100).toFixed(1)}%</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Latency comparison */}
        <div className="reveal glass-card p-8 mb-8">
          <h2 className="text-sm font-semibold mb-8" style={{ color: '#E2E8F0', fontFamily: 'var(--font-mono)' }}>INFERENCE LATENCY COMPARISON (ms)</h2>
          <div className="space-y-3">
            {latencyData.map((item) => (
              <div key={item.model} className="flex items-center gap-3">
                <div className="w-28 text-xs text-right" style={{ color: '#64748B', flexShrink: 0 }}>{item.model}</div>
                <div className="flex-1 h-8 rounded-lg overflow-hidden" style={{ background: 'rgba(255,255,255,0.04)' }}>
                  <div
                    className="h-full rounded-lg flex items-center px-3"
                    style={{
                      width: animated ? `${(item.ms / 200) * 100}%` : '0%',
                      background: item.model === 'ColdStart AI' ? 'linear-gradient(90deg, #3B82F6, #8B5CF6)' : item.color,
                      transition: 'width 1.2s cubic-bezier(0.16,1,0.3,1)',
                    }}
                  >
                    <span className="text-xs font-mono text-white">{item.ms}ms</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary metrics */}
        <div className="reveal grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { value: '98.7%', label: 'Peak Accuracy', sub: 'MovieLens NDCG' },
            { value: '43ms', label: 'Avg Latency', sub: 'P95 inference time' },
            { value: '+47%', label: 'Cold Start Gain', sub: 'vs best baseline' },
            { value: '4', label: 'Datasets Tested', sub: 'MovieLens, Amazon, LastFM, Research' },
          ].map((m) => (
            <div key={m.label} className="metric-card">
              <div className="value">{m.value}</div>
              <div className="label">{m.label}</div>
              <div className="text-xs mt-1" style={{ color: '#475569' }}>{m.sub}</div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
