'use client';

import { useState } from 'react';
import SiteNav from '../homepage/components/SiteNav';
import Footer from '../../components/Footer';

const domains = [
  { id: 'ecommerce', label: 'E-Commerce', icon: '🛒' },
  { id: 'movies', label: 'Movies / Streaming', icon: '🎬' },
  { id: 'research', label: 'Research Papers', icon: '🔬' },
  { id: 'music', label: 'Music', icon: '🎵' },
  { id: 'jobs', label: 'Job Boards', icon: '💼' },
  { id: 'news', label: 'News', icon: '📰' },
];

interface Recommendation {
  title: string;
  subtitle: string;
  meta: string;
  score: number;
  tag: string;
}

const domainRecommendations: Record<string, Recommendation[]> = {
  ecommerce: [
    { title: 'Wireless Noise-Cancelling Headphones', subtitle: 'Electronics · Sony WH-1000XM5', meta: '$89–$199', score: 94, tag: 'Top Pick' },
    { title: 'Mechanical Keyboard', subtitle: 'Peripherals · Keychron K2', meta: '$65–$120', score: 91, tag: 'Trending' },
    { title: 'Ergonomic Desk Chair', subtitle: 'Furniture · Herman Miller', meta: '$299–$599', score: 88, tag: 'Popular' },
    { title: 'USB-C Hub 7-in-1', subtitle: 'Accessories · Anker', meta: '$35–$55', score: 85, tag: 'Value' },
    { title: '4K Monitor 27"', subtitle: 'Displays · LG UltraFine', meta: '$349–$499', score: 82, tag: 'Upgrade' },
    { title: 'Laptop Stand Adjustable', subtitle: 'Accessories · Rain Design', meta: '$25–$45', score: 79, tag: 'Essentials' },
  ],
  movies: [
    { title: 'Inception', subtitle: 'Sci-Fi / Thriller · Christopher Nolan', meta: '2010 · 8.8/10', score: 96, tag: 'Must Watch' },
    { title: 'Interstellar', subtitle: 'Sci-Fi / Drama · Christopher Nolan', meta: '2014 · 8.6/10', score: 93, tag: 'Top Pick' },
    { title: 'The Matrix', subtitle: 'Action / Sci-Fi · Wachowski', meta: '1999 · 8.7/10', score: 91, tag: 'Classic' },
    { title: 'Ex Machina', subtitle: 'Sci-Fi / Thriller · Alex Garland', meta: '2014 · 7.7/10', score: 87, tag: 'Hidden Gem' },
    { title: 'Arrival', subtitle: 'Sci-Fi / Drama · Denis Villeneuve', meta: '2016 · 7.9/10', score: 84, tag: 'Acclaimed' },
    { title: 'Blade Runner 2049', subtitle: 'Sci-Fi / Neo-Noir · Denis Villeneuve', meta: '2017 · 8.0/10', score: 81, tag: 'Cinematic' },
  ],
  research: [
    { title: 'Attention Is All You Need', subtitle: 'Vaswani et al. · Google Brain', meta: '2017 · 87,000+ citations', score: 97, tag: 'Foundational' },
    { title: 'BERT: Pre-training of Deep Bidirectional Transformers', subtitle: 'Devlin et al. · Google', meta: '2018 · 45,000+ citations', score: 94, tag: 'Core Paper' },
    { title: 'Neural Collaborative Filtering', subtitle: 'He et al. · NUS', meta: '2017 · 8,200+ citations', score: 91, tag: 'Relevant' },
    { title: 'LightGCN: Simplifying Graph Convolution', subtitle: 'He et al. · USTC', meta: '2020 · 3,100+ citations', score: 88, tag: 'Recent' },
    { title: 'A Survey on Cold Start Problem', subtitle: 'Lam et al. · ACM RecSys', meta: '2021 · 1,400+ citations', score: 85, tag: 'Survey' },
    { title: 'Feature Engineering for Cold Start', subtitle: 'Zhang et al. · AAAI', meta: '2022 · 620+ citations', score: 82, tag: 'Direct Match' },
  ],
  music: [
    { title: 'Bohemian Rhapsody — Queen', subtitle: 'Classic Rock · 5:55', meta: '72 BPM · F major', score: 95, tag: 'Iconic' },
    { title: 'Blinding Lights — The Weeknd', subtitle: 'Synth-pop · 3:20', meta: '171 BPM · F minor', score: 92, tag: 'Trending' },
    { title: 'Lose Yourself — Eminem', subtitle: 'Hip-Hop / Rap · 5:26', meta: '171 BPM · D minor', score: 89, tag: 'Energetic' },
    { title: 'Stairway to Heaven — Led Zeppelin', subtitle: 'Rock / Folk · 8:02', meta: '82 BPM · A minor', score: 86, tag: 'Classic' },
    { title: 'Shape of You — Ed Sheeran', subtitle: 'Pop / Dance · 3:53', meta: '96 BPM · C# minor', score: 83, tag: 'Popular' },
    { title: 'Redbone — Childish Gambino', subtitle: 'R&B / Funk · 5:26', meta: '96 BPM · D minor', score: 80, tag: 'Vibe' },
  ],
  jobs: [
    { title: 'Senior ML Engineer', subtitle: 'Google DeepMind · London / Remote', meta: '$180K–$250K/yr', score: 95, tag: 'Best Match' },
    { title: 'AI Research Scientist', subtitle: 'OpenAI · San Francisco', meta: '$200K–$300K/yr', score: 92, tag: 'Top Role' },
    { title: 'NLP Engineer', subtitle: 'Hugging Face · Remote', meta: '$140K–$190K/yr', score: 89, tag: 'Strong Fit' },
    { title: 'Recommendation Systems Lead', subtitle: 'Netflix · Los Gatos', meta: '$220K–$320K/yr', score: 87, tag: 'Specialized' },
    { title: 'Data Scientist — Personalization', subtitle: 'Spotify · Stockholm', meta: '$120K–$170K/yr', score: 84, tag: 'Relevant' },
    { title: 'Applied Scientist II', subtitle: 'Amazon · Seattle', meta: '$160K–$230K/yr', score: 81, tag: 'Growth' },
  ],
  news: [
    { title: 'GPT-5 Achieves Human-Level Reasoning on New Benchmarks', subtitle: 'Technology · OpenAI Research', meta: 'MIT Technology Review · 2h ago', score: 96, tag: 'Breaking' },
    { title: 'EU AI Act Enforcement Begins: What Companies Must Do', subtitle: 'Policy · Regulation', meta: 'The Verge · 4h ago', score: 93, tag: 'Important' },
    { title: 'Meta Releases Open-Source Multimodal LLM', subtitle: 'Technology · Open Source', meta: 'TechCrunch · 6h ago', score: 90, tag: 'Trending' },
    { title: 'Cold Start Problem in RecSys: 2025 State of the Art', subtitle: 'Research · Machine Learning', meta: 'ArXiv Digest · 1d ago', score: 87, tag: 'Relevant' },
    { title: 'Nvidia H200 GPU Benchmarks Revealed', subtitle: 'Hardware · AI Infrastructure', meta: 'AnandTech · 1d ago', score: 84, tag: 'Popular' },
    { title: 'Transformers vs SSMs: The Architecture Battle', subtitle: 'Research · Deep Learning', meta: 'Towards Data Science · 2d ago', score: 81, tag: 'Deep Dive' },
  ],
};

const coldStartReasonings: Record<string, string[]> = {
  ecommerce: ['No purchase history detected', 'Using demographic signals: age group, location, device type', 'Semantic profile: tech-savvy, productivity-focused', 'Trending items in matched demographic cluster'],
  movies: ['Zero watch history available', 'Inferred genre preference from profile text semantics', 'Demographic cluster: 18–35, tech interest', 'Collaborative signal from similar cold-start users'],
  research: ['No prior reading history', 'Extracted research domain from profile: ML/NLP/RecSys', 'Citation graph traversal from seed topics', 'Semantic similarity to stated research interests'],
  music: ['No listening history', 'Mood inference from profile text: energetic, focused', 'Genre cluster: rock/electronic/hip-hop', 'BPM preference estimated from activity context'],
  jobs: ['No application history', 'Skills extracted from profile: Python, ML, NLP, PyTorch', 'Experience level: senior (5+ years inferred)', 'Location preference: remote-friendly'],
  news: ['No reading history', 'Interest extraction: AI, technology, research', 'Recency bias applied: last 48h articles prioritized', 'Source credibility score applied'],
};

const warmReasonings: Record<string, string[]> = {
  ecommerce: ['Based on 23 previous purchases in Electronics', 'Cart abandonment signals: keyboard, monitor', 'Seasonal trend: home office upgrades', 'Collaborative filter: users like you bought these'],
  movies: ['Watched 47 sci-fi films (top genre)', 'High ratings for Nolan films (avg 9.1)', 'Completion rate: 94% for 2h+ films', 'Recently searched: "mind-bending movies"'],
  research: ['Read 12 papers on transformers', 'Cited BERT in 3 recent papers', 'Co-author network: NLP/RecSys cluster', 'Bookmark history: cold start, feature engineering'],
  music: ['1,240 songs in listening history', 'Top genres: rock (34%), electronic (28%)', 'Skip rate: low for 80–100 BPM tracks', 'Playlist creation: workout, focus sessions'],
  jobs: ['Applied to 8 ML roles in past 3 months', 'Profile views from FAANG recruiters', 'Skills endorsed: PyTorch (47), NLP (38)', 'Salary expectation: $180K+ (inferred)'],
  news: ['Read 340 articles this month', 'Top categories: AI (52%), Policy (23%)', 'Avg read time: 8.3 minutes', 'Shares: 12 AI research articles'],
};

export default function DemoPage() {
  const [selectedDomain, setSelectedDomain] = useState('ecommerce');
  const [profile, setProfile] = useState('Tech enthusiast, 28 years old, software engineer. Interested in productivity tools, AI, and home office setup. Budget-conscious but willing to invest in quality.');
  const [coldStart, setColdStart] = useState(false);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Recommendation[] | null>(null);
  const [showReasoning, setShowReasoning] = useState(false);

  const handleGenerate = () => {
    setLoading(true);
    setResults(null);
    setShowReasoning(false);
    setTimeout(() => {
      setResults(domainRecommendations[selectedDomain] || []);
      setLoading(false);
    }, 1400);
  };

  const currentReasonings = coldStart
    ? coldStartReasonings[selectedDomain] || []
    : warmReasonings[selectedDomain] || [];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)' }}>
      <SiteNav />
      <main className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="mb-12">
          <span className="section-label">Interactive Playground</span>
          <h1
            className="text-3xl sm:text-4xl font-bold mt-3 mb-4"
            style={{ color: '#E2E8F0', letterSpacing: '-0.02em' }}
          >
            Live Demo
          </h1>
          <p className="text-base" style={{ color: '#94A3B8' }}>
            Select a domain, describe a user profile, and watch ColdStart AI generate accurate recommendations in real time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left panel: Controls */}
          <div className="lg:col-span-1 space-y-5">
            {/* Domain selector */}
            <div className="glass-card p-6">
              <h3 className="text-sm font-semibold mb-4" style={{ color: '#E2E8F0', fontFamily: 'var(--font-mono)' }}>SELECT DOMAIN</h3>
              <div className="grid grid-cols-2 gap-2">
                {domains.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => { setSelectedDomain(d.id); setResults(null); }}
                    className="p-3 rounded-xl text-left transition-all"
                    style={{
                      background: selectedDomain === d.id ? 'rgba(59,130,246,0.15)' : 'rgba(255,255,255,0.04)',
                      border: `1px solid ${selectedDomain === d.id ? 'rgba(59,130,246,0.5)' : 'rgba(255,255,255,0.06)'}`,
                      cursor: 'pointer',
                    }}
                  >
                    <div className="text-xl mb-1">{d.icon}</div>
                    <div className="text-xs font-medium" style={{ color: selectedDomain === d.id ? '#60A5FA' : '#94A3B8' }}>{d.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Cold start toggle */}
            <div className="glass-card p-6">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-sm font-semibold" style={{ color: '#E2E8F0' }}>Cold Start Mode</h3>
                  <p className="text-xs mt-1" style={{ color: '#64748B' }}>Simulate a brand new user with zero history</p>
                </div>
                <button
                  onClick={() => { setColdStart(!coldStart); setResults(null); }}
                  className="relative w-12 h-6 rounded-full transition-all"
                  style={{ background: coldStart ? 'linear-gradient(135deg, #3B82F6, #8B5CF6)' : 'rgba(255,255,255,0.1)', border: 'none', cursor: 'pointer' }}
                >
                  <div
                    className="absolute top-1 w-4 h-4 rounded-full bg-white transition-all"
                    style={{ left: coldStart ? '26px' : '4px' }}
                  />
                </button>
              </div>
              {coldStart && (
                <div className="badge badge-purple mt-2">⚡ No prior history — semantic features only</div>
              )}
            </div>

            {/* Profile input */}
            <div className="glass-card p-6">
              <h3 className="text-sm font-semibold mb-3" style={{ color: '#E2E8F0', fontFamily: 'var(--font-mono)' }}>USER PROFILE</h3>
              <textarea
                value={profile}
                onChange={(e) => setProfile(e.target.value)}
                rows={5}
                className="w-full text-sm rounded-xl p-3 resize-none"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#E2E8F0',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12px',
                  outline: 'none',
                }}
                placeholder="Describe the user profile or item context..."
              />
              <button
                onClick={handleGenerate}
                disabled={loading}
                className="btn-primary w-full mt-3 justify-center"
                style={{ opacity: loading ? 0.7 : 1 }}
              >
                {loading ? (
                  <><span className="animate-spin">⟳</span> Generating...</>
                ) : (
                  <>⚡ Generate Recommendations</>
                )}
              </button>
            </div>
          </div>

          {/* Right panel: Results */}
          <div className="lg:col-span-2 space-y-5">
            {/* Loading state */}
            {loading && (
              <div className="glass-card p-12 flex flex-col items-center justify-center">
                <div
                  className="w-12 h-12 rounded-full mb-4"
                  style={{ border: '2px solid rgba(255,255,255,0.1)', borderTop: '2px solid #3B82F6', animation: 'spin 1s linear infinite' }}
                />
                <p className="text-sm" style={{ color: '#94A3B8', fontFamily: 'var(--font-mono)' }}>Running LLM inference...</p>
                <p className="text-xs mt-2" style={{ color: '#475569' }}>Feature engineering → Embedding → Ranking</p>
              </div>
            )}

            {/* Empty state */}
            {!loading && !results && (
              <div className="glass-card p-12 flex flex-col items-center justify-center text-center">
                <div className="text-5xl mb-4">🤖</div>
                <h3 className="text-lg font-semibold mb-2" style={{ color: '#E2E8F0' }}>Ready to Recommend</h3>
                <p className="text-sm" style={{ color: '#94A3B8' }}>Select a domain, configure your profile, and click Generate</p>
              </div>
            )}

            {/* Results */}
            {!loading && results && (
              <>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold" style={{ color: '#E2E8F0' }}>Recommendations</h3>
                    <p className="text-xs mt-0.5" style={{ color: '#64748B' }}>{results.length} results · {coldStart ? 'Cold Start Mode' : 'Personalized Mode'}</p>
                  </div>
                  <button
                    onClick={() => setShowReasoning(!showReasoning)}
                    className="tab-btn"
                    style={{ background: showReasoning ? 'rgba(139,92,246,0.15)' : undefined, borderColor: showReasoning ? 'rgba(139,92,246,0.4)' : undefined, color: showReasoning ? '#A78BFA' : undefined }}
                  >
                    {showReasoning ? '▼' : '▶'} Why these?
                  </button>
                </div>

                {/* Reasoning panel */}
                {showReasoning && (
                  <div
                    className="glass-card p-5"
                    style={{ borderColor: 'rgba(139,92,246,0.3)' }}
                  >
                    <h4 className="text-xs font-semibold mb-3" style={{ color: '#A78BFA', fontFamily: 'var(--font-mono)' }}>REASONING BREAKDOWN</h4>
                    <div className="space-y-2">
                      {currentReasonings.map((reason, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div
                            className="w-5 h-5 rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-0.5"
                            style={{ background: 'rgba(139,92,246,0.2)', color: '#A78BFA', fontFamily: 'var(--font-mono)' }}
                          >
                            {i + 1}
                          </div>
                          <p className="text-sm" style={{ color: '#CBD5E1' }}>{reason}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Recommendation cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {results.map((rec, i) => (
                    <div
                      key={i}
                      className="glass-card p-5"
                      style={{ animationDelay: `${i * 80}ms`, animation: 'fadeInUp 0.5s cubic-bezier(0.16,1,0.3,1) forwards', opacity: 0 }}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <span className="badge badge-blue" style={{ fontSize: '10px' }}>{rec.tag}</span>
                        <span
                          className="text-sm font-bold"
                          style={{ fontFamily: 'var(--font-mono)', color: rec.score >= 90 ? '#34D399' : rec.score >= 80 ? '#60A5FA' : '#94A3B8' }}
                        >
                          {rec.score}%
                        </span>
                      </div>
                      <h4 className="text-sm font-semibold mb-1" style={{ color: '#E2E8F0' }}>{rec.title}</h4>
                      <p className="text-xs mb-1" style={{ color: '#64748B' }}>{rec.subtitle}</p>
                      <p className="text-xs mb-3" style={{ color: '#94A3B8' }}>{rec.meta}</p>
                      <div className="h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
                        <div
                          className="relevance-bar"
                          style={{ width: `${rec.score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </main>
      <Footer />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
