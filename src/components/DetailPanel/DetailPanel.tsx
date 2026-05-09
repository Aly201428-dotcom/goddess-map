import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../store/useStore';
import {
  EVOLUTION_LABELS,
  DOMAIN_LABELS,
  DYNASTY_LABELS,
  deriveVisualEncoding,
  STATUS_COLORS,
} from '../../types/goddess';
import type { EvolutionType, FunctionDomain } from '../../types/goddess';

type Tab = 'original' | 'evolution' | 'vindication';

export default function DetailPanel() {
  const selectedGoddessId = useStore((s) => s.selectedGoddessId);
  const goddesses = useStore((s) => s.goddesses);
  const closePanel = useStore((s) => s.closePanel);
  const isPanelOpen = useStore((s) => s.isPanelOpen);
  const setSelectedGoddess = useStore((s) => s.setSelectedGoddess);

  const [activeTab, setActiveTab] = useState<Tab>('original');

  const goddess = goddesses.find((g) => g.id === selectedGoddessId);

  return (
    <AnimatePresence>
      {isPanelOpen && goddess && (
        <motion.div
          className="panel-overlay"
          style={{ width: 'min(440px, 100vw)' }}
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        >
          <div className="p-6">
            {/* Close button */}
            <button
              onClick={() => {
                setActiveTab('original');
                closePanel();
              }}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full"
              style={{ background: 'var(--border-color)' }}
              aria-label="关闭"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth={1.5} />
              </svg>
            </button>

            {/* Header */}
            <div className="mb-6">
              <h2 className="font-heading text-2xl font-bold mb-1">{goddess.name}</h2>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                {goddess.nameRomanized} · {goddess.ethnicity.join('、')} · {goddess.primaryRegion}
              </p>
              {goddess.aliases.length > 0 && (
                <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                  又称：{goddess.aliases.join('、')}
                </p>
              )}
              <div className="mt-3">
                <EvolutionBadge type={goddess.evolution.type} />
              </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b mb-5" style={{ borderColor: 'var(--border-color)' }}>
              {(['original', 'evolution', 'vindication'] as Tab[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-2 px-3 text-sm font-medium transition-colors ${
                    activeTab === tab
                      ? 'border-b-2'
                      : 'opacity-50 hover:opacity-80'
                  }`}
                  style={{
                    borderColor: activeTab === tab ? 'var(--text-accent)' : 'transparent',
                    color: activeTab === tab ? 'var(--text-primary)' : 'var(--text-secondary)',
                  }}
                >
                  {tab === 'original' && '原始职能'}
                  {tab === 'evolution' && '流变'}
                  {tab === 'vindication' && '正名'}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="space-y-4">
              {activeTab === 'original' && <OriginalDomainContent goddess={goddess} />}
              {activeTab === 'evolution' && <EvolutionContent goddess={goddess} />}
              {activeTab === 'vindication' && <VindicationContent goddess={goddess} />}
            </div>

            {/* Related goddesses */}
            {goddess.relatedGoddesses.length > 0 && (
              <div className="mt-8 pt-5 border-t" style={{ borderColor: 'var(--border-color)' }}>
                <h4 className="text-xs font-medium mb-3" style={{ color: 'var(--text-secondary)' }}>
                  相关女神
                </h4>
                <div className="flex flex-wrap gap-2">
                  {goddess.relatedGoddesses.map((rid) => {
                    const related = goddesses.find((g) => g.id === rid);
                    if (!related) return null;
                    return (
                      <button
                        key={rid}
                        onClick={() => {
                          setSelectedGoddess(rid);
                          setActiveTab('original');
                        }}
                        className="px-3 py-1.5 text-xs rounded-full transition-colors hover:opacity-80"
                        style={{
                          background: 'var(--border-color)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {related.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function EvolutionBadge({ type }: { type: EvolutionType }) {
  return (
    <span className={`evolution-badge evolution-badge--${type}`}>
      {EVOLUTION_LABELS[type]}
    </span>
  );
}

function OriginalDomainContent({ goddess }: { goddess: import('../../types/goddess').Goddess }) {
  const visual = deriveVisualEncoding(goddess);

  return (
    <>
      <div>
        <h3 className="font-heading text-lg font-semibold mb-2">{goddess.originalDomain.title}</h3>
        <p className="text-sm font-medium" style={{ color: 'var(--text-accent)' }}>
          {goddess.originalDomain.summary}
        </p>
      </div>

      {/* Scope indicator */}
      <div className="flex items-center gap-3 py-3 px-4 rounded-lg" style={{ background: 'var(--border-color)' }}>
        <div className="flex items-center gap-1.5">
          <span
            className="inline-block w-2.5 h-2.5 rounded-full"
            style={{ background: STATUS_COLORS[visual.haloColor] }}
          />
          <span className="text-xs">职能辐射范围</span>
        </div>
        <div className="flex gap-1">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className="w-3 h-1.5 rounded-sm"
              style={{
                background: i < goddess.originalDomain.scopeRating
                  ? STATUS_COLORS[visual.haloColor]
                  : 'var(--border-color)',
              }}
            />
          ))}
        </div>
      </div>

      {/* Function domains */}
      <div className="flex flex-wrap gap-1.5">
        {goddess.originalDomain.functions.map((f: FunctionDomain) => (
          <span
            key={f}
            className="px-2 py-0.5 text-xs rounded-full"
            style={{
              background: `${STATUS_COLORS[visual.haloColor]}22`,
              color: STATUS_COLORS[visual.haloColor],
              border: `1px solid ${STATUS_COLORS[visual.haloColor]}44`,
            }}
          >
            {DOMAIN_LABELS[f]}
          </span>
        ))}
      </div>

      {/* Full description */}
      <div className="text-sm leading-relaxed whitespace-pre-line" style={{ color: 'var(--text-secondary)' }}>
        {goddess.originalDomain.description}
      </div>

      {/* Stories */}
      {goddess.stories.length > 0 && (
        <div>
          <h4 className="text-sm font-semibold mb-2">核心故事</h4>
          <div className="space-y-3">
            {goddess.stories.map((story, i) => (
              <div key={i} className="p-3 rounded-lg" style={{ background: 'var(--border-color)' }}>
                <h5 className="text-sm font-medium mb-1">{story.title}</h5>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {story.summary}
                </p>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    出处：{story.source}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded" style={{ background: 'rgba(255,255,255,0.05)' }}>
                    {DYNASTY_LABELS[story.era]}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

function EvolutionContent({ goddess }: { goddess: import('../../types/goddess').Goddess }) {
  const { evolution } = goddess;

  return (
    <>
      <div>
        <div className="flex items-center gap-2 mb-3">
          <EvolutionBadge type={evolution.type} />
          <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            发生于{DYNASTY_LABELS[evolution.timeOfChange]}
          </span>
        </div>
      </div>

      <div className="text-sm leading-relaxed whitespace-pre-line" style={{ color: 'var(--text-secondary)' }}>
        {evolution.narrative}
      </div>

      {evolution.usurperName && (
        <div
          className="p-4 rounded-lg flex items-center gap-3"
          style={{ background: 'rgba(139, 58, 58, 0.15)' }}
        >
          <span className="text-xs shrink-0">职能流向</span>
          <span className="text-sm font-semibold" style={{ color: 'var(--node-darkred)' }}>
            {goddess.name}
          </span>
          <svg width="24" height="12" viewBox="0 0 24 12">
            <path d="M0 6h18M14 2l4 4-4 4" stroke="var(--node-darkred)" strokeWidth={1.5} fill="none" />
          </svg>
          <span className="text-sm" style={{ color: 'var(--node-darkred)' }}>
            {evolution.usurperName}
          </span>
        </div>
      )}

      {/* Catalysts */}
      <div>
        <h4 className="text-sm font-semibold mb-2">推动因素</h4>
        <ul className="space-y-1.5">
          {evolution.catalysts.map((c, i) => (
            <li key={i} className="text-xs flex items-start gap-2" style={{ color: 'var(--text-secondary)' }}>
              <span className="mt-0.5">·</span>
              {c}
            </li>
          ))}
        </ul>
      </div>

      {/* Evidence level */}
      <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
        流变证据强度：
        {evolution.evidenceLevel === 'high' && (
          <span style={{ color: 'var(--node-darkred)' }}>确凿</span>
        )}
        {evolution.evidenceLevel === 'medium' && (
          <span style={{ color: 'var(--node-amber)' }}>中等</span>
        )}
        {evolution.evidenceLevel === 'low' && (
          <span style={{ color: 'var(--node-grey)' }}>有限</span>
        )}
      </div>
    </>
  );
}

function VindicationContent({ goddess }: { goddess: import('../../types/goddess').Goddess }) {
  const { vindication } = goddess;

  return (
    <>
      {/* Core argument */}
      <div
        className="p-4 rounded-lg text-sm leading-relaxed font-medium"
        style={{
          background: 'rgba(212, 168, 67, 0.1)',
          borderLeft: '3px solid var(--node-gold)',
        }}
      >
        {vindication.argument}
      </div>

      {/* Archaeological evidence */}
      {vindication.archaeologicalEvidence.length > 0 && (
        <div>
          <h4 className="text-sm font-semibold mb-2">考古证据</h4>
          <ul className="space-y-1.5">
            {vindication.archaeologicalEvidence.map((e, i) => (
              <li key={i} className="text-xs flex items-start gap-2" style={{ color: 'var(--text-secondary)' }}>
                <span className="mt-0.5 shrink-0">◆</span>
                {e}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Folk remnants */}
      {vindication.folkRemnants.length > 0 && (
        <div>
          <h4 className="text-sm font-semibold mb-2">民间遗存</h4>
          <ul className="space-y-1.5">
            {vindication.folkRemnants.map((f, i) => (
              <li key={i} className="text-xs flex items-start gap-2" style={{ color: 'var(--text-secondary)' }}>
                <span className="mt-0.5 shrink-0">◇</span>
                {f}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Contemporary significance */}
      <div>
        <h4 className="text-sm font-semibold mb-2">当代意义</h4>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          {vindication.contemporarySignificance}
        </p>
      </div>

      {/* Sources */}
      {vindication.sources.length > 0 && (
        <div>
          <h4 className="text-sm font-semibold mb-2">参考来源</h4>
          <ul className="space-y-2">
            {vindication.sources.map((s, i) => (
              <li key={i} className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                <span className="font-medium">{s.title}</span>
                <span className="mx-1">—</span>
                {s.description}
                {s.author && <span className="ml-1">({s.author})</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
