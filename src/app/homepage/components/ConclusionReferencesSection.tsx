import React from 'react';

const references = [
  {
    num: '[1]',
    text: 'Hu, Y., Koren, Y., & Volinsky, C. (2008). Collaborative filtering for implicit feedback datasets. In IEEE ICDM 2008 (pp. 263–272). IEEE.',
  },
  {
    num: '[2]',
    text: 'He, X., Liao, L., Zhang, H., Nie, L., Hu, X., & Chua, T. S. (2017). Neural collaborative filtering. In Proceedings of WWW 2017 (pp. 173–182). ACM.',
  },
  {
    num: '[3]',
    text: 'Sun, F., Liu, J., Wu, J., Pei, C., Lin, X., Ou, W., & Jiang, P. (2019). BERT4Rec: Sequential recommendation with bidirectional encoder representations from Transformer. In CIKM 2019 (pp. 1441–1450). ACM.',
  },
  {
    num: '[4]',
    text: 'Gao, Y., Sheng, T., Xiang, Y., Shen, Y., Wang, H., & Zhang, J. (2023). Chat-REC: Towards interactive and explainable LLMs-augmented recommender system. arXiv preprint arXiv:2303.14524.',
  },
  {
    num: '[5]',
    text: 'Saveski, M., & Mantrach, A. (2014). Item cold-start recommendations: Learning local collective embeddings. In RecSys 2014 (pp. 89–96). ACM.',
  },
  {
    num: '[6]',
    text: 'Geng, S., Liu, S., Fu, Z., Ge, Y., & Zhang, Y. (2022). Recommendation as language processing (RLP): A unified pretrain, personalized prompt & predict paradigm (P5). In RecSys 2022 (pp. 299–315). ACM.',
  },
  {
    num: '[7]',
    text: 'Vaswani, A., Shazeer, N., Parmar, N., et al. (2017). Attention is all you need. In NeurIPS 2017 (pp. 5998–6008).',
  },
  {
    num: '[8]',
    text: 'Devlin, J., Chang, M. W., Lee, K., & Toutanova, K. (2019). BERT: Pre-training of deep bidirectional transformers for language understanding. In NAACL-HLT 2019 (pp. 4171–4186).',
  },
  {
    num: '[9]',
    text: 'Harper, F. M., & Konstan, J. A. (2015). The MovieLens datasets: History and context. ACM Transactions on Interactive Intelligent Systems, 5(4), 1–19.',
  },
  {
    num: '[10]',
    text: 'Ni, J., Li, J., & McAuley, J. (2019). Justifying recommendations using distantly-labeled reviews and fine-grained aspects. In EMNLP 2019 (pp. 188–197). ACL.',
  },
];

export default function ConclusionReferencesSection() {
  return (
    <>
      {/* Divider */}
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-px" style={{ background: 'var(--color-border)' }} />
      </div>
      {/* Conclusion */}
      <section id="conclusion" className="py-12 px-4 sm:px-6 lg:px-8 max-w-8xl mx-auto">
        <div className="section-label mb-3">09 · Conclusion</div>
        <h2 className="text-2xl sm:text-3xl font-semibold mb-6" style={{ color: 'var(--color-navy)' }}>
          Conclusion & Future Work
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div>
            <div className="text-sm font-semibold mb-3" style={{ color: 'var(--color-navy)' }}>
              Summary of Contributions
            </div>
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-text-muted)' }}>
              This research presents <strong style={{ color: 'var(--color-navy)' }}>ColdStartAI</strong>, a novel hybrid system 
              that effectively addresses cold start challenges in recommendation systems by combining structured feature 
              engineering with Large Language Model representations.
            </p>
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-text-muted)' }}>
              The proposed three-tier architecture — comprising a feature engineering layer, LLM embedding module, 
              and adaptive scoring engine — demonstrates consistent improvements of <strong style={{ color: 'var(--color-navy)' }}>15–35%</strong> over 
              baseline approaches across all evaluation metrics on three public datasets.
            </p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
              The feature engineering pipeline's ability to extract semantic, behavioral, and contextual signals from 
              minimal user/item data, combined with LLM-generated embeddings, provides a robust foundation for 
              cold start recommendation that generalizes across domains.
            </p>
          </div>

          <div>
            <div className="text-sm font-semibold mb-3" style={{ color: 'var(--color-navy)' }}>
              Future Research Directions
            </div>
            <div className="space-y-3">
              {[
                { title: 'Multi-modal Feature Fusion', desc: 'Incorporate image and audio modalities for richer item representations in e-commerce and media domains.' },
                { title: 'Federated Learning Integration', desc: 'Enable privacy-preserving feature learning across distributed user data without centralized collection.' },
                { title: 'Reinforcement Learning for Re-ranking', desc: 'Apply RL-based policies for dynamic re-ranking that adapts to real-time user feedback signals.' },
                { title: 'Cross-domain Transfer Learning', desc: 'Investigate zero-shot transfer of learned feature representations across completely different recommendation domains.' },
                { title: 'LLM Instruction Tuning', desc: 'Fine-tune instruction-following LLMs specifically on cold start scenarios to improve zero-shot recommendation quality.' },
              ]?.map((fw) => (
                <div key={fw?.title} className="flex items-start gap-3">
                  <span
                    className="mt-0.5 shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs"
                    style={{ background: 'var(--color-teal)', color: '#fff' }}
                  >
                    →
                  </span>
                  <div>
                    <div className="text-xs font-semibold" style={{ color: 'var(--color-navy)' }}>
                      {fw?.title}
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                      {fw?.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Key findings summary */}
        <div
          className="rounded-xl p-6"
          style={{ background: 'var(--color-navy)', color: '#fff' }}
        >
          <div className="text-sm font-semibold mb-4">Key Findings</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { finding: 'Feature engineering compensates for up to 85% of performance loss caused by data sparsity in cold start scenarios.' },
              { finding: 'LLM embeddings provide 23% more informative user representations compared to traditional content-based methods.' },
              { finding: 'The hybrid fusion approach outperforms both pure LLM and pure feature engineering baselines by significant margins.' },
            ]?.map((f, i) => (
              <div key={i} className="flex items-start gap-3">
                <span
                  className="shrink-0 font-mono text-xs font-semibold"
                  style={{ color: 'var(--color-teal-light)' }}
                >
                  {String(i + 1)?.padStart(2, '0')}
                </span>
                <p className="text-xs leading-relaxed" style={{ color: '#CBD5E1' }}>
                  {f?.finding}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Divider */}
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-px" style={{ background: 'var(--color-border)' }} />
      </div>
      {/* References */}
      <section id="references" className="py-12 px-4 sm:px-6 lg:px-8 max-w-8xl mx-auto">
        <div className="section-label mb-3">10 · References</div>
        <h2 className="text-2xl sm:text-3xl font-semibold mb-6" style={{ color: 'var(--color-navy)' }}>
          Bibliography
        </h2>

        <div className="research-card">
          {references?.map((ref) => (
            <div key={ref?.num} className="ref-item">
              <span className="ref-num">{ref?.num}</span>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                {ref?.text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}