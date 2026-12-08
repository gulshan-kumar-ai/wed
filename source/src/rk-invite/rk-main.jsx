// The Radha-Krishna card's own page (rk-invite/index.html): this card only, apart from the main card.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RK_CONFIG } from './RadhaKrishnaInvite';
import RkInviteCard from './RkInviteCard';

createRoot(document.getElementById('rk-root')).render(
  <StrictMode>
    <RkInviteCard C={RK_CONFIG} />
  </StrictMode>,
);
