import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { ToastProvider } from './components/Toast.tsx';
import { FavoritesProvider } from './components/FavoritesContext.tsx';
import { ComparisonProvider } from './components/ComparisonContext.tsx';
import { ServerFleetProvider } from './components/ServerFleetContext.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastProvider>
      <FavoritesProvider>
        <ComparisonProvider>
          <ServerFleetProvider>
            <App />
          </ServerFleetProvider>
        </ComparisonProvider>
      </FavoritesProvider>
    </ToastProvider>
  </StrictMode>,
);
