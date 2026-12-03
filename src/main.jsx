import { lazy, StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/global.css';

const Page = lazy(() => import('./App.jsx'));

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Suspense fallback={<p role="status">Loading Fire Flipper…</p>}>
      <Page />
    </Suspense>
  </StrictMode>,
);
