import { useStore } from '../../store/useStore';

export default function Header() {
  const theme = useStore((s) => s.theme);
  const toggleTheme = useStore((s) => s.toggleTheme);
  const goddesses = useStore((s) => s.goddesses);
  const showAllFlowLines = useStore((s) => s.showAllFlowLines);
  const toggleFlowLines = useStore((s) => s.toggleFlowLines);
  const compareIds = useStore((s) => s.compareIds);
  const clearCompare = useStore((s) => s.clearCompare);

  const publishedCount = goddesses.filter((g) => g.contentStatus === 'published').length;

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-5 py-3"
      style={{ background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(8px)' }}
    >
      <div className="flex items-center gap-3">
        <h1 className="font-heading text-base font-bold" style={{ color: 'var(--text-primary)' }}>
          中国女神职能流变地图
        </h1>
        <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'var(--border-color)', color: 'var(--text-secondary)' }}>
          {publishedCount} 位女神
        </span>
      </div>

      <div className="flex items-center gap-2">
        {/* Flow lines toggle */}
        <button
          onClick={toggleFlowLines}
          className="text-xs px-3 py-1.5 rounded-full transition-colors"
          style={{
            background: showAllFlowLines ? 'var(--node-darkred)' : 'var(--border-color)',
            color: showAllFlowLines ? '#fff' : 'var(--text-secondary)',
          }}
        >
          流线{showAllFlowLines ? ' ON' : ' OFF'}
        </button>

        {/* Compare mode */}
        {compareIds.length > 0 && (
          <button
            onClick={clearCompare}
            className="text-xs px-3 py-1.5 rounded-full"
            style={{ background: 'var(--node-gold)', color: '#000' }}
          >
            对比 ({compareIds.length}/2)
          </button>
        )}

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="text-xs px-3 py-1.5 rounded-full transition-colors"
          style={{ background: 'var(--border-color)', color: 'var(--text-secondary)' }}
        >
          {theme === 'dunhuang' ? '敦煌' : '星图'}
        </button>
      </div>
    </header>
  );
}
