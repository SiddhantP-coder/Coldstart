import React from 'react';

const workflowSteps = [
  {
    num: '01',
    title: 'Raw Data Collection',
    desc: 'Ingest user profiles, item metadata, interaction logs, and contextual signals from multiple data sources.',
    outputs: ['user_profile.json', 'item_catalog.csv', 'events.parquet'],
  },
  {
    num: '02',
    title: 'Data Preprocessing',
    desc: 'Handle missing values, normalize numerical features, encode categorical variables, and remove noise.',
    outputs: ['Imputed features', 'Normalized vectors', 'One-hot encodings'],
  },
  {
    num: '03',
    title: 'Statistical Feature Extraction',
    desc: 'Compute mean, variance, frequency counts, co-occurrence statistics, and temporal aggregations.',
    outputs: ['user_stats.npy', 'item_stats.npy', 'temporal_features.npy'],
  },
  {
    num: '04',
    title: 'Semantic Feature Generation',
    desc: 'Apply TF-IDF, Word2Vec, and LLM-based encoders to extract semantic representations from text fields.',
    outputs: ['tfidf_matrix.npz', 'w2v_embeddings.npy', 'llm_embeds.npy'],
  },
  {
    num: '05',
    title: 'Behavioral Feature Engineering',
    desc: 'Derive implicit signals: click-through rate, dwell time, scroll depth, and session-level aggregates.',
    outputs: ['ctr_features.csv', 'session_vectors.npy'],
  },
  {
    num: '06',
    title: 'Feature Selection & Fusion',
    desc: 'Apply mutual information, SHAP-based importance, and PCA to select and fuse the most predictive features.',
    outputs: ['selected_features.pkl', 'fused_vector.npy'],
  },
];

const featureCategories = [
  {
    category: 'User Features',
    color: '#EEF1F8',
    borderColor: '#C7D0E8',
    features: ['Age group', 'Location cluster', 'Device type', 'Registration recency', 'Preference inferred from demographics', 'Social graph degree'],
  },
  {
    category: 'Item Features',
    color: '#F0FDFA',
    borderColor: '#99F6E4',
    features: ['Category embedding', 'Price tier', 'Content TF-IDF', 'Image embedding (CLIP)', 'Popularity percentile', 'Recency score'],
  },
  {
    category: 'Contextual Features',
    color: '#FFF7ED',
    borderColor: '#FED7AA',
    features: ['Time of day', 'Day of week', 'Session length', 'Query intent vector', 'Geographic context', 'Device context'],
  },
];

export default function FeatureEngineeringSection() {
  return (
    <>
      {/* Divider */}
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-px" style={{ background: 'var(--color-border)' }} />
      </div>
      <section id="features" className="py-12 px-4 sm:px-6 lg:px-8 max-w-8xl mx-auto">
        <div className="section-label mb-3">06 · Feature Engineering Module</div>
        <h2 className="text-2xl sm:text-3xl font-semibold mb-2" style={{ color: 'var(--color-navy)' }}>
          Feature Engineering Workflow
        </h2>
        <p className="text-sm mb-8" style={{ color: 'var(--color-text-muted)' }}>
          Six-stage pipeline transforming raw data into rich feature representations for cold start recommendation.
        </p>

        {/* Workflow steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {workflowSteps?.map((step) => (
            <div key={step?.num} className="workflow-step flex-col">
              <div className="flex items-center gap-3 mb-2">
                <div className="workflow-step-num">{step?.num}</div>
                <div className="text-sm font-semibold" style={{ color: 'var(--color-navy)' }}>
                  {step?.title}
                </div>
              </div>
              <p className="text-xs leading-relaxed mb-3" style={{ color: 'var(--color-text-muted)' }}>
                {step?.desc}
              </p>
              <div className="flex flex-wrap gap-1">
                {step?.outputs?.map((out) => (
                  <span
                    key={out}
                    className="text-xs px-2 py-0.5 rounded"
                    style={{ background: '#0F172A', color: '#86EFAC', fontFamily: 'var(--font-mono)', fontSize: '10px' }}
                  >
                    {out}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Feature categories */}
        <div className="text-sm font-semibold mb-4" style={{ color: 'var(--color-navy)' }}>
          Feature Categories
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {featureCategories?.map((cat) => (
            <div
              key={cat?.category}
              className="rounded-xl p-5"
              style={{ background: cat?.color, border: `1px solid ${cat?.borderColor}` }}
            >
              <div className="text-sm font-semibold mb-3" style={{ color: 'var(--color-navy)' }}>
                {cat?.category}
              </div>
              <ul className="space-y-1.5">
                {cat?.features?.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    <span style={{ color: 'var(--color-teal)' }}>▸</span> {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Code example */}
        <div className="text-sm font-semibold mb-3" style={{ color: 'var(--color-navy)' }}>
          Implementation Snippet — Feature Extraction
        </div>
        <div className="code-block">
          <div><span className="code-comment"># Feature Engineering Pipeline — ColdStartAI</span></div>
          <div><span className="code-keyword">import</span> numpy <span className="code-keyword">as</span> np</div>
          <div><span className="code-keyword">from</span> transformers <span className="code-keyword">import</span> BertTokenizer, BertModel</div>
          <div><span className="code-keyword">from</span> sklearn.preprocessing <span className="code-keyword">import</span> StandardScaler</div>
          <div>&nbsp;</div>
          <div><span className="code-keyword">class</span> <span className="code-func">ColdStartFeatureExtractor</span>:</div>
          <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-keyword">def</span> <span className="code-func">__init__</span>(self, llm_model=<span className="code-string">'bert-base-uncased'</span>):</div>
          <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;self.tokenizer = BertTokenizer.from_pretrained(llm_model)</div>
          <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;self.model = BertModel.from_pretrained(llm_model)</div>
          <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;self.scaler = StandardScaler()</div>
          <div>&nbsp;</div>
          <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-keyword">def</span> <span className="code-func">extract_semantic_features</span>(self, text: str) -&gt; np.ndarray:</div>
          <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-comment"># Tokenize and encode with BERT</span></div>
          <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;inputs = self.tokenizer(text, return_tensors=<span className="code-string">'pt'</span>, truncation=<span className="code-keyword">True</span>)</div>
          <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;outputs = self.model(**inputs)</div>
          <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-keyword">return</span> outputs.last_hidden_state[:, 0, :].detach().numpy()</div>
          <div>&nbsp;</div>
          <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-keyword">def</span> <span className="code-func">fuse_features</span>(self, stat_feats, semantic_feats, behavioral_feats):</div>
          <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-comment"># Concatenate and normalize all feature types</span></div>
          <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;combined = np.concatenate([stat_feats, semantic_feats, behavioral_feats], axis=-<span className="code-string">1</span>)</div>
          <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-keyword">return</span> self.scaler.fit_transform(combined)</div>
        </div>
      </section>
    </>
  );
}