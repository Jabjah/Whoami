import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Bundled fonts: nothing is fetched from the network at presentation time.
import '@fontsource/bangers/400.css';
import '@fontsource/barlow-semi-condensed/500.css';
import '@fontsource/barlow-semi-condensed/600.css';
import '@fontsource/barlow-semi-condensed/700.css';
import '@fontsource/barlow-semi-condensed/800.css';
import '@fontsource/barlow/600.css';
import '@fontsource/barlow/700.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/700.css';
// Shared styles first, so component styles (imported through App) win at equal specificity.
import './styles/tokens.css';
import './styles/global.css';
import './styles/comic.css';
import { App } from './App';

const root = document.getElementById('root');
if (!root) throw new Error('Missing #root element');

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
