// The Radha-Krishna card's own page (rk-invite/index.html): this card only, apart from the main card.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RK_CONFIG } from './RadhaKrishnaInvite';
import RkInviteCard from './RkInviteCard';

// Every opening of the link, and every reload, starts at the top: the closed envelope. The browser
// does not put the guest back where they were.
if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';

createRoot(document.getElementById('rk-root')).render(
  <StrictMode>
    <RkInviteCard C={RK_CONFIG} />
  </StrictMode>,
);
