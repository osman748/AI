import './instrument.js';
import React from 'react';
import { createRoot } from 'react-dom/client';
import * as Sentry from '@sentry/react';
import App from './App.jsx';
import './styles.css';

const app = import.meta.env.VITE_SENTRY_DSN
  ? (
    <Sentry.ErrorBoundary
      fallback={(
        <main role="alert" className="panel">
          <h1>Nova encountered an unexpected error</h1>
          <p>Your work may not have been saved. Please refresh the page and try again.</p>
        </main>
      )}
    >
      <App />
    </Sentry.ErrorBoundary>
  )
  : <App />;

createRoot(document.getElementById('root')).render(
  <React.StrictMode>{app}</React.StrictMode>
);
