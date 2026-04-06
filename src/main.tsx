import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import ErrorBoundary from "./components/ErrorBoundary";

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary title="Form Builder (학습용)">
      <App />
    </ErrorBoundary>
  </React.StrictMode>,
);
