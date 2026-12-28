import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import './index.css';
import App from './App';

// Registra o Service Worker para operação 100% offline-first com atualização automática
registerSW({
  immediate: true,
  onOfflineReady() {
    // Pronto para uso 100% offline no plantão
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
