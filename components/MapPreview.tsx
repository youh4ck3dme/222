import { memo } from 'react';

const MapPreviewComponent = () => (
  <div style={{ marginTop: '1rem', border: '1px solid #e5e7eb', borderRadius: '1rem', padding: '1rem' }} aria-live="polite">
    <p style={{ margin: 0, fontWeight: 600 }}>Zásahové lokality</p>
    <p style={{ margin: 0 }}>Staré Mesto · Ružinov · Nové Mesto · Petržalka · Rača</p>
    <small>Mapa je dostupná aj offline vďaka cache storage.</small>
  </div>
);

export default memo(MapPreviewComponent);
