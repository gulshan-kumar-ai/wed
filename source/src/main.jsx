import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

// No service worker any more: on a weak connection the browser's checks for a newer one failed with
// "An unknown error occurred when fetching the script." in the console, and the card is one file that
// loads from the network anyway. A guest who still has the old one loses it here (public/sw.js now
// removes itself too), with the copies of the card's files it kept (pamoora-wedding-v2; nothing reads
// them now). The card can still be added to the home screen (manifest.webmanifest).
try {
  navigator.serviceWorker
    ?.getRegistrations()
    .then((registrations) => registrations.forEach((registration) => registration.unregister()))
    .catch(() => {});
  window.caches
    ?.keys()
    .then((keys) => keys.filter((key) => key.startsWith('pamoora-wedding')).forEach((key) => caches.delete(key)))
    .catch(() => {});
} catch {
  /* service workers unavailable here (a file opened from disk, a private window) */
}
