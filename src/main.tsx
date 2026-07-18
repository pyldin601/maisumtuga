import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App from './App.tsx';
import { observeAppHeight } from './lib/viewport.ts';
import './firebase.ts';
import './styles/index.css';

const root = document.getElementById('root');

if (!root) {
  throw new Error('Root element not found');
}

observeAppHeight();

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>
);
