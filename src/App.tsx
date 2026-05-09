import { useEffect } from 'react';
import { useStore } from './store/useStore';
import MapContainer from './components/Map/MapContainer';
import DetailPanel from './components/DetailPanel/DetailPanel';
import Header from './components/Layout/Header';
import goddessData from './data/goddesses.json';
import type { Goddess } from './types/goddess';

function App() {
  const setGoddesses = useStore((s) => s.setGoddesses);
  const theme = useStore((s) => s.theme);

  useEffect(() => {
    setGoddesses(goddessData as Goddess[]);
  }, [setGoddesses]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className="w-full h-full relative" style={{ background: 'var(--bg-primary)' }}>
      <Header />
      <MapContainer />
      <DetailPanel />
    </div>
  );
}

export default App;
